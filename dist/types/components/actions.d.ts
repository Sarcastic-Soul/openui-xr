/**
 * Whether a primary button in a form validates before it fires, as react-ui's Button decides:
 * an ActionPlan validates when it sends to the assistant, runs a mutation or a custom action;
 * a legacy action, or none, always validates.
 */
export declare function needsValidation(action: unknown): boolean;
