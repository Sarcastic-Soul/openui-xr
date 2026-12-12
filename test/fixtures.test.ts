// Streams every fixture program into the XR renderer headlessly, chunk by chunk, and checks:
// no parse/validation/runtime errors, no component throws, and all 82 components are covered.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { isElementNode, type OpenUIError } from "@openuidev/lang-core";
import { createRendererRuntime } from "@openuidev/lang-core/runtime";
import { describe, expect, it } from "vitest";
import { createXRLibrary, createXRRenderer, xrSchemaLibrary } from "../src";
import { parentDrawn } from "../src/components";

const dir = join(__dirname, "../fixtures");
const fixtures = readdirSync(dir)
  .filter((f) => f.endsWith(".oui"))
  .map((f) => ({ name: f, program: readFileSync(join(dir, f), "utf8") }));

function typeNames(program: string): Set<string> {
  const runtime = createRendererRuntime({ library: xrSchemaLibrary });
  const { tree } = runtime.render(program, false);
  const out = new Set<string>();
  const walk = (v: unknown) => {
    if (Array.isArray(v)) return v.forEach(walk);
    if (isElementNode(v)) {
      out.add(v.typeName);
      Object.values(v.props).forEach(walk);
    } else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  walk(tree.root);
  return out;
}

describe("fixtures", () => {
  const library = createXRLibrary();
  for (const { name, program } of fixtures) {
    it(`${name} streams and renders with no errors`, async () => {
      const errors: OpenUIError[] = [];
      const thrown = new Set<string>();
      const r = createXRRenderer({
        library,
        onError: (e) => {
          errors.splice(0, errors.length, ...e);
          for (const x of e) if (x.code === "render-error") thrown.add(x.message);
        },
      });
      for (let i = 1; i < program.length; i += 37) r.update(program.slice(0, i), true);
      r.update(program, false);
      await new Promise((res) => setTimeout(res, 20));
      for (let f = 0; f < 5; f++) r.tick(16);
      expect(errors.map((e) => `${e.code}: ${e.message}`)).toEqual([]);
      // Also while streaming: no component may throw on a partial program.
      expect([...thrown]).toEqual([]);
      r.dispose();
    });
  }

  it("applies the saved dashboard edit while it streams", async () => {
    const errors: OpenUIError[] = [];
    const r = createXRRenderer({ library, onError: (e) => errors.splice(0, errors.length, ...e) });
    r.update(readFileSync(join(dir, "dashboard.oui"), "utf8"), false);
    const patch = readFileSync(join(dir, "edits/dashboard.oui"), "utf8");
    for (let i = 1; i < patch.length; i += 23) r.edit(patch.slice(0, i), true);
    const merged = r.edit(patch, false);
    await new Promise((res) => setTimeout(res, 20));
    expect(errors.map((e) => `${e.code}: ${e.message}`)).toEqual([]);
    expect(merged).toContain('"stacked"');
    expect(merged.split("\n")[0]).toBe("root = Stack([title, note, kpis, salesCard, row, trendCard, shareCard, scatterCard])");
    expect(merged).toContain("k1m = MetricIndicatorInline"); // untouched statements stay
    expect(typeNames(merged).has("Callout")).toBe(true);
    // A second edit applies to the merged program.
    expect(r.edit('note = null\nroot = Stack([title, kpis, salesCard, row, trendCard, shareCard, scatterCard])', false)).not.toContain("note =");
    r.dispose();
  });

  it("cover every component of the standard library", () => {
    const used = new Set(fixtures.flatMap((f) => [...typeNames(f.program)]));
    const all = Object.keys(xrSchemaLibrary.components);
    // Slice is a data-only type that no standard prop accepts; it is drawn by nothing in react-ui either.
    const missing = all.filter((n) => !used.has(n) && n !== "Slice");
    expect(missing).toEqual([]);
    expect(all.length).toBe(82);
    expect(parentDrawn.has("Slice")).toBe(true);
  });
});
