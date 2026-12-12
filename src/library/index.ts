// The OpenUI standard library (same components, props and prompt as @openuidev/react-ui's
// openuiLibrary), without renderers. createXRLibrary() attaches the 3D components to it.
export {
  openuiLibrary as xrSchemaLibrary,
  openuiComponentGroups,
} from "./generated/openuiLibrary";
export {
  openuiPromptOptions as xrPromptOptions,
  openuiExamples,
  openuiAdditionalRules,
} from "./generated/prompt-options";
