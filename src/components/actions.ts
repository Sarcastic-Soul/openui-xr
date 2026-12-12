import { ACTION_STEPS, type ActionPlan } from "@openuidev/lang-core";

/**
 * Whether a primary button in a form validates before it fires, as react-ui's Button decides:
 * an ActionPlan validates when it sends to the assistant, runs a mutation or a custom action;
 * a legacy action, or none, always validates.
 */
export function needsValidation(action: unknown): boolean {
  const plan = action as ActionPlan | undefined;
  if (!plan?.steps) return true;
  return plan.steps.some(
    (s) =>
      s.type === ACTION_STEPS.ToAssistant ||
      (s.type as string) === "custom_action" ||
      (s.type === ACTION_STEPS.Run && (s as { refType?: string }).refType === "mutation"),
  );
}
