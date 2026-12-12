import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { Text } from "@pmndrs/uikit";
import { createXRLibrary, createXRRenderer } from "../src";
import { ElementHost } from "../src/reconcile";

const texts = (root: import("three").Object3D) => {
  const out: string[] = [];
  root.traverse((o) => {
    if (o instanceof Text) out.push(String(o.properties.peek().text ?? ""));
  });
  return out;
};

describe("render", () => {
  it("draws a program and keeps objects across chunks", () => {
    const r = createXRRenderer({ library: createXRLibrary() });
    const program = `root = Stack([card])
card = Card([header, body, btns])
header = CardHeader("Hello", "From OpenUI XR")
body = TextContent("Streams into 3D.")
btns = Buttons([Button("Go", null, "primary")])`;
    r.update(program.slice(0, 60), true);
    const first = texts(r.object);
    r.update(program, false);
    expect(texts(r.object)).toEqual(expect.arrayContaining(["Hello", "From OpenUI XR", "Streams into 3D.", "Go"]));
    expect(first.length).toBeLessThan(texts(r.object).length);
    r.dispose();
  });
});

describe("chart axes", () => {
  it("cuts value axes into four round steps", async () => {
    const { fourSteps } = await import("../src/components/charts");
    expect(fourSteps(0, 130)).toEqual({ min: 0, max: 160 });
    expect(fourSteps(0, 2000)).toEqual({ min: 0, max: 2000 });
    expect(fourSteps(0, 1200)).toEqual({ min: 0, max: 1200 });
    expect(fourSteps(-30, 90)).toEqual({ min: -30, max: 90 });
    expect(fourSteps(3.5, 4.9, false)).toEqual({ min: 3.5, max: 5.5 });
  });
});

describe("object identity across edits", () => {
  const program = `root = Stack([a, b, c])
a = Card([CardHeader("A", "first"), TextContent("Alpha")])
b = Card([CardHeader("B", "second"), TextContent("Beta")])
c = BarChart(["x", "y"], [Series("n", [1, 2])])`;
  const uuids = (root: import("three").Object3D) => {
    const out = new Set<string>();
    root.traverse((o) => out.add(o.uuid));
    return out;
  };
  const objectOf = (root: import("three").Object3D, id: string) => {
    let found: import("three").Object3D | undefined;
    root.traverse((o) => {
      if (!found && o.userData.statementId === id) found = o;
    });
    return found!;
  };
  const setup = () => {
    const r = createXRRenderer({ library: createXRLibrary() });
    r.update(program, false);
    return r;
  };

  for (const [where, root] of [
    ["at the start", "root = Stack([x, a, b, c])"],
    ["in the middle", "root = Stack([a, x, b, c])"],
  ] as const) {
    it(`keeps every object when a sibling is inserted ${where}`, () => {
      const r = setup();
      const before = uuids(r.object);
      const [a, b, c] = ["a", "b", "c"].map((id) => objectOf(r.object, id));
      r.edit(`x = TextContent("New")\n${root}`, false);
      const after = uuids(r.object);
      expect([...before].filter((u) => !after.has(u))).toEqual([]);
      expect(["a", "b", "c"].map((id) => objectOf(r.object, id))).toEqual([a, b, c]);
      expect(texts(r.object)).toContain("New");
      r.dispose();
    });
  }

  it("keeps the other objects when a sibling is deleted", () => {
    const r = setup();
    const gone = uuids(objectOf(r.object, "b"));
    const before = uuids(r.object);
    const [a, c] = ["a", "c"].map((id) => objectOf(r.object, id));
    r.edit("root = Stack([a, c])", false);
    const after = uuids(r.object);
    expect([...before].filter((u) => !after.has(u) && !gone.has(u))).toEqual([]);
    expect([...gone].some((u) => after.has(u))).toBe(false);
    expect(objectOf(r.object, "a")).toBe(a);
    expect(objectOf(r.object, "c")).toBe(c);
    expect(texts(r.object)).not.toContain("Beta");
    r.dispose();
  });

  it("keeps objects when siblings swap places", () => {
    const r = setup();
    const before = uuids(r.object);
    r.edit("root = Stack([c, b, a])", false);
    const after = uuids(r.object);
    expect([...before].filter((u) => !after.has(u))).toEqual([]);
    const order = objectOf(r.object, "root").children.map((o) => o.userData.statementId).filter(Boolean);
    expect(order).toEqual(["c", "b", "a"]);
    r.dispose();
  });
});

it("the saved dashboard edit re-runs only the statements it changed", () => {
  const r = createXRRenderer({ library: createXRLibrary() });
  r.update(readFileSync("fixtures/dashboard.oui", "utf8"), false);
  const ran: string[] = [];
  const run = ElementHost.prototype.run;
  ElementHost.prototype.run = function (this: ElementHost, node: Parameters<typeof run>[0]) {
    ran.push(node.statementId ?? node.componentId ?? node.typeName);
    return run.call(this, node);
  };
  try {
    r.edit(readFileSync("fixtures/edits/dashboard.oui", "utf8"), false);
  } finally {
    ElementHost.prototype.run = run;
  }
  // root (new child list), the three edited statements, and the card around the chart.
  expect(ran.sort()).toEqual(["note", "root", "sales", "salesCard", "title"]);
  r.dispose();
});
