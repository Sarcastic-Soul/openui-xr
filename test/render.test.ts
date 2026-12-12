import { describe, expect, it } from "vitest";
import { Text } from "@pmndrs/uikit";
import { createXRLibrary, createXRRenderer } from "../src";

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
