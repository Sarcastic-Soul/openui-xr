// Built on the demo server only: the same system prompt react-ui's openuiLibrary produces.
import { generateSystemPrompt } from "@openuidev/lang-core";
import { xrPromptOptions, xrSchemaLibrary } from "../../src/library";

// `edit`: add lang-core's edit-mode section (answer with changed statements only).
export const systemPrompt = (edit = false) =>
  generateSystemPrompt({ library: xrSchemaLibrary.toSpec(), promptOptions: { ...xrPromptOptions, editMode: edit } });
