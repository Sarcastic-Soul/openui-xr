// Built on the demo server only: the same system prompt react-ui's openuiLibrary produces.
import { generateSystemPrompt } from "@openuidev/lang-core";
import { xrPromptOptions, xrSchemaLibrary } from "../../src/library";

export const systemPrompt = () =>
  generateSystemPrompt({ library: xrSchemaLibrary.toSpec(), promptOptions: xrPromptOptions });
