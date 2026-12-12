import { describe, expect, it } from "vitest";
import * as reactUi from "@openuidev/react-ui/genui-lib";
import { generateSystemPrompt } from "@openuidev/lang-core";
import { xrSchemaLibrary, xrPromptOptions } from "../src/library";

// The XR library is copied from react-ui's source without React (scripts/vendor-library.ts).
// If these hold, a backend that builds its prompt from openuiLibrary works unchanged with XR.
describe("library spec", () => {
  it("matches openuiLibrary.toSpec() from @openuidev/react-ui", () => {
    expect(xrSchemaLibrary.toSpec()).toEqual(reactUi.openuiLibrary.toSpec());
  });

  it("has the same 82 components and root", () => {
    expect(Object.keys(xrSchemaLibrary.components).sort()).toEqual(Object.keys(reactUi.openuiLibrary.components).sort());
    expect(Object.keys(xrSchemaLibrary.components)).toHaveLength(82);
    expect(xrSchemaLibrary.root).toBe("Stack");
  });

  it("builds the identical system prompt", () => {
    const ours = generateSystemPrompt({ library: xrSchemaLibrary.toSpec(), promptOptions: xrPromptOptions });
    const theirs = generateSystemPrompt({ library: reactUi.openuiLibrary.toSpec(), promptOptions: reactUi.openuiPromptOptions });
    expect(ours).toBe(theirs);
  });
});

describe("createXRLibrary", () => {
  it("keeps the spec identical once 3D components are attached", async () => {
    const { createXRLibrary } = await import("../src/library/create");
    expect(createXRLibrary().toSpec()).toEqual(reactUi.openuiLibrary.toSpec());
  });
});
