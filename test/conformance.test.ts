// The interaction cases of the OpenUI spec (spec/fixtures/1.0, level 2), run through
// createXRRenderer. Same steps and checks as lang-core's conformance.interactions.test.ts and
// react-lang's version: the program is drawn as uikit objects, and clicks and typing go to the
// objects the renderer built (found by statement id).
//
// It runs twice: with react-lang's test Form/Input/Button ("stub"), and with this package's
// standard Form, Input and Button ("real"). The real Input, like react-ui's (useStateField),
// stores a form field without the componentType "input" that the spec's test Input sets, so the
// real run ignores componentType in formState.
import fs from "node:fs";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { describe, expect, it } from "vitest";
import type { ActionEvent } from "@openuidev/lang-core";
import { Component } from "@pmndrs/uikit";
import type { Object3D } from "three";
import { createXRRenderer } from "../src";
import { dirs, FIXTURES, read, specLibrary, type StubHandle } from "./spec-library";

type Dict = Record<string, unknown>;
type Variant = "stub" | "real";

function byStatement(root: Object3D, id: string): Object3D | undefined {
  let found: Object3D | undefined;
  root.traverse((o) => {
    if (!found && o.userData.statementId === id) found = o;
  });
  return found;
}

function handlerOf(variant: Variant, root: Object3D, id: string, kind: "click" | "type"): ((text: string) => void) | undefined {
  const object = byStatement(root, id);
  if (!object) return undefined;
  if (variant === "stub") return (object.userData.stub as StubHandle | undefined)?.[kind];
  if (kind === "type") {
    const box = object.userData.textBox as { type(text: string): void } | undefined;
    return box && ((text) => box.type(text));
  }
  // The real Button: the click handler uikit would call for a pointer.
  for (let o: Object3D | null = object; o; o = o.parent) {
    const onClick = o instanceof Component ? o.handlers.peek().onClick : undefined;
    if (onClick) return () => onClick({ stopPropagation() {} } as never);
  }
  return undefined;
}

const json = (v: unknown) => (v === undefined ? null : JSON.parse(JSON.stringify(v)));
const same = (a: unknown, b: unknown) => isDeepStrictEqual(json(a), json(b));
const str = JSON.stringify;

/** formState without componentType (see the note at the top). */
function withoutComponentType(v: unknown): unknown {
  if (!v || typeof v !== "object" || Array.isArray(v)) return v;
  return Object.fromEntries(
    Object.entries(v as Dict).map(([k, field]) => {
      if (field && typeof field === "object" && "value" in (field as Dict)) {
        const { componentType: _drop, ...rest } = field as Dict;
        return [k, rest];
      }
      return [k, withoutComponentType(field)];
    }),
  );
}

async function runInteractions(variant: Variant, program: string, { interactions: steps, expected }: { interactions: Dict[]; expected: Dict }) {
  const events: Dict[] = [];
  const toolCalls: Dict[] = [];
  const tools: Record<string, (args: Dict) => Promise<unknown>> = {};
  const setTool = (name: string, result: unknown) => {
    tools[name] = async (args) => (toolCalls.push({ tool: name, args: json(args) }), json(result));
  };
  // Tool steps before the first user step apply before the program mounts.
  let i = 0;
  for (; i < steps.length && "tool" in steps[i]; i++) setTool(steps[i].tool as string, steps[i].result);

  const errors: string[] = [];
  const renderer = createXRRenderer({
    library: specLibrary(variant),
    toolProvider: tools,
    onAction: (e: ActionEvent) => events.push(e as unknown as Dict),
    onError: (list) => errors.push(...list.filter((e) => e.code === "render-error").map((e) => e.message)),
  });
  // A few macrotask turns, each followed by the re-render it scheduled (a microtask here).
  const settle = async () => {
    for (let k = 0; k < 5; k++) await new Promise((r) => setTimeout(r, 0));
  };
  const diffs: string[] = [];
  try {
    renderer.update(program, false);
    await settle();
    for (; i < steps.length; i++) {
      const s = steps[i];
      if ("tool" in s) {
        setTool(s.tool as string, s.result);
        continue;
      }
      const [id, text] = "type" in s ? (s.type as [string, string]) : [s.click as string, ""];
      const handler = handlerOf(variant, renderer.object, id, "type" in s ? "type" : "click");
      if (!handler) {
        diffs.push(`step ${i}: nothing rendered for ${id}`);
        break;
      }
      handler(text);
      await settle();
    }

    // Each expected event is compared on the keys it lists; null means absent or null.
    const want = (expected.events as Dict[]) ?? [];
    const norm = (key: string, v: unknown) => (variant === "real" && key === "formState" ? withoutComponentType(v) : v);
    const eventsOk =
      want.length === events.length &&
      want.every((w, k) => Object.entries(w).every(([key, v]) => same(norm(key, v), norm(key, events[k][key]))));
    if (!eventsOk) diffs.push(`events: expected ${str(want)}, got ${str(json(events))}`);
    for (const [key, v] of Object.entries((expected.state as Dict) ?? {})) {
      const got = renderer.view().store.get(key);
      if (!same(v, got)) diffs.push(`state ${key}: expected ${str(v)}, got ${str(got)}`);
    }
    // Consecutive identical calls count once.
    const calls = toolCalls.filter((c, k) => k === 0 || !same(c, toolCalls[k - 1]));
    if (expected.toolCalls && !same(expected.toolCalls, calls))
      diffs.push(`toolCalls: expected ${str(expected.toolCalls)}, got ${str(calls)}`);
    if (errors.length) diffs.push(`render errors: ${errors.join("; ")}`);
  } finally {
    renderer.dispose();
  }
  return diffs;
}

const cases = dirs().flatMap((area) =>
  dirs(area)
    .filter((name) => fs.existsSync(path.join(FIXTURES, area, name, "interactions.json")))
    .map((name) => [area, name] as const),
);

for (const variant of ["stub", "real"] as const) {
  describe(`OpenUI conformance, interactions, XR renderer (${variant} Form/Input/Button)`, () => {
    it("finds the interaction cases", () => {
      expect(cases.length).toBe(12);
    });

    for (const [area, name] of cases) {
      const id = `${area}/${name}#interactions`;
      it(id, async () => {
        const diffs = await runInteractions(variant, read(area, name, "input.oui"), JSON.parse(read(area, name, "interactions.json")));
        if (diffs.length) expect.fail(`${id}\n  ${diffs.join("\n  ")}`);
      });
    }
  });
}
