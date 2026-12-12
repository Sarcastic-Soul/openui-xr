// The program cases of the OpenUI spec (spec/fixtures/1.0, level 1: grammar, entry, streaming,
// evaluation, errors, editing, state), run through createXRRenderer instead of a bare parser:
// streaming cases are fed chunk by chunk, editing cases go through renderer.edit(), and the tree
// the renderer drew is summarized and compared with expected.json under the rules of
// spec/fixtures/1.0/README.md (as lang-core's own conformance.test.ts does).
import fs from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { describe, expect, it } from "vitest";
import { evaluate, parseStructuredRules, validate, type OpenUIError, type ParseResult } from "@openuidev/lang-core";
import { createXRRenderer, type XRRenderer } from "../src";
import { dirs, FIXTURES, read, spec, specLibrary } from "./spec-library";

type Dict = Record<string, unknown>;
type Ev = (ast: unknown) => unknown;

const json = <T>(v: T): T => (v === undefined ? v : JSON.parse(JSON.stringify(v)));
const same = (a: unknown, b: unknown) => isDeepStrictEqual(json(a), json(b));
const settle = async () => {
  for (let k = 0; k < 5; k++) await new Promise((r) => setTimeout(r, 0));
};

const actionParams = Object.fromEntries(Object.entries(spec.schema.actions ?? {}).map(([name, a]) => [name, Object.keys(a.params.properties ?? {})]));

// ─── Summary (README, "How the tree is summarized") ───

function summarizeAction(s: Dict, ev: Ev): Dict {
  switch (s.type) {
    case "continue_conversation":
      return { action: "ToAssistant", args: s.context == null ? [s.message] : [s.message, s.context] };
    case "open_url":
      return { action: "OpenUrl", args: [s.url] };
    case "set":
      return { action: "Set", args: [s.target, ev(s.valueAST) ?? null] };
    case "reset":
      return { action: "Reset", args: s.targets };
    case "run":
      return { action: "Run", args: [s.statementId] };
    default: {
      const params = (s.params as Dict) ?? {};
      const keys = actionParams[s.name as string] ?? Object.keys(params);
      return { action: s.name, args: keys.map((k) => summarize(params[k], ev)) };
    }
  }
}

function summarize(v: unknown, ev: Ev): unknown {
  if (v == null || typeof v !== "object") return v ?? null;
  if (Array.isArray(v)) return v.map((x) => summarize(x, ev));
  const o = v as Dict;
  if (o.type === "element") {
    const props = Object.entries(o.props as Dict)
      .map(([k, pv]) => [k, summarize(pv, ev)])
      .filter(([, s]) => s !== null);
    return { type: o.typeName, props: Object.fromEntries(props) };
  }
  if (Array.isArray(o.steps)) return { actions: (o.steps as Dict[]).map((s) => summarizeAction(s, ev)) };
  if (o.__reactive === "assign") return { $binding: o.target };
  return Object.fromEntries(Object.entries(o).map(([k, pv]) => [k, summarize(pv, ev)]));
}

// ─── Comparison (README, "Comparison") ───

function claims(expected: Dict[], actual: object[]): boolean {
  const pool = [...actual] as Dict[];
  return [...expected]
    .sort((a, b) => Object.keys(b).length - Object.keys(a).length)
    .every((e) => {
      const i = pool.findIndex((a) => Object.entries(e).every(([k, v]) => same(v, a[k] ?? null)));
      return i !== -1 && pool.splice(i, 1).length === 1;
    });
}
const asSet = (xs: unknown) => (Array.isArray(xs) ? [...new Set(xs)].sort() : xs);
const COMPARE: Record<string, (want: unknown, got: unknown) => boolean> = {
  root: same,
  errors: (w, g) => (w as Dict[]).length === (g as Dict[]).length && claims(w as Dict[], g as Dict[]),
  unresolved: (w, g) => same(asSet(w), asSet(g)),
  orphans: (w, g) => same(asSet(w), asSet(g)),
  incomplete: same,
  state: same,
  statements: same,
  errorObjects: (w, g) => claims(w as Dict[], g as Dict[]),
};
const OPTIONAL = ["state", "statements", "errorObjects"];

// ─── Driving the renderer ───

interface Run {
  renderer: XRRenderer;
  result: () => ParseResult | null;
  errors: () => OpenUIError[];
}

function start(): Run {
  let result: ParseResult | null = null;
  let errors: OpenUIError[] = [];
  const renderer = createXRRenderer({
    library: specLibrary("real"),
    onParseResult: (r) => (result = r),
    onError: (list) => (errors = list),
  });
  return { renderer, result: () => result, errors: () => errors };
}

/** The canonical result of what the renderer drew (README, "Testing your implementation"). */
function actualOf(run: Run, statements?: string[]): Dict {
  const result = run.result();
  const view = run.renderer.view();
  const ev: Ev = (ast) => evaluate(ast as never, view.evaluationContext);
  const errorObjects = run.errors().map((e) => ({ ...e, path: e.path || undefined }));
  return {
    root: summarize(run.renderer.tree()?.root ?? null, ev),
    errors: errorObjects.map(({ code, statementId }) => ({ code, statementId })),
    errorObjects,
    unresolved: result?.meta.unresolved ?? [],
    orphans: result?.meta.orphaned ?? [],
    incomplete: result?.meta.incomplete ?? false,
    state: json(result?.stateDeclarations ?? {}),
    statements,
  };
}

function diff(expected: Dict, actual: Dict): string[] {
  return Object.entries(COMPARE)
    .filter(([k, ok]) => (k in expected || !OPTIONAL.includes(k)) && !ok(expected[k], actual[k]))
    .map(([k]) => `${k}: expected ${JSON.stringify(expected[k])}, got ${JSON.stringify(actual[k])}`);
}

/** Split text into n pieces, to stream a patch or a program. */
const pieces = (text: string, n: number) => Array.from({ length: n }, (_, i) => text.slice(Math.floor((i * text.length) / n), Math.floor(((i + 1) * text.length) / n)));

async function runProgram(files: Record<string, string>): Promise<string[]> {
  const expected = JSON.parse(files["expected.json"]) as Dict;
  const out: string[] = [];

  if (files["chunks.json"]) {
    const chunks = JSON.parse(files["chunks.json"]) as string[];
    const streamed = start();
    let text = "";
    for (const chunk of chunks) {
      text += chunk;
      streamed.renderer.update(text, true);
      await settle();
    }
    streamed.renderer.update(text, false);
    await settle();
    out.push(...diff(expected, actualOf(streamed)).map((d) => `streamed ${d}`));
    streamed.renderer.dispose();

    const batch = start();
    batch.renderer.update(chunks.join(""), false);
    await settle();
    out.push(...diff(expected, actualOf(batch)).map((d) => `batch ${d}`));
    batch.renderer.dispose();
    return out;
  }

  const run = start();
  run.renderer.update(files["input.oui"], false);
  await settle();
  const patch = files["patch.oui"];
  let statements: string[] | undefined;
  if (patch !== undefined) {
    // Stream the edit reply in three pieces, as a model would send it.
    let sent = "";
    let merged = "";
    for (const [i, piece] of pieces(patch, 3).entries()) {
      sent += piece;
      merged = run.renderer.edit(sent, i < 2);
      await settle();
    }
    statements = merged.split("\n").flatMap((l) => /^(\$?\w+)\s*=(?!=)/.exec(l)?.[1] ?? []);
  }
  out.push(...diff(expected, actualOf(run, statements)));
  run.renderer.dispose();
  return out;
}

function runValidation(files: Record<string, string>): string[] {
  const { cases } = JSON.parse(files["validation.json"]) as { cases: { rules: unknown; value: unknown; valid: boolean }[] };
  return cases.flatMap(({ rules, value, valid }, i) => {
    const error = validate(value, parseStructuredRules(rules));
    return (error === undefined) === valid ? [] : [`case ${i} ${JSON.stringify(rules)} ${JSON.stringify(value)}: got ${JSON.stringify(error)}`];
  });
}

// ─── Registration ───

const cases = dirs().flatMap((area) => dirs(area).map((name) => `${area}/${name}`));

describe("OpenUI conformance, program cases, XR renderer", () => {
  it("finds every case", () => {
    expect(cases.length).toBe(59);
  });

  for (const id of cases) {
    it(id, async () => {
      const files = Object.fromEntries(fs.readdirSync(`${FIXTURES}/${id}`).map((f) => [f, read(id, f)]));
      const diffs = files["validation.json"] ? runValidation(files) : await runProgram(files);
      if (diffs.length) expect.fail(`${id}\n  ${diffs.join("\n  ")}`);
    });
  }
});
