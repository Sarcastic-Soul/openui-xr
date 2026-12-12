/** Shared action prop schema: react-lang's `action()`, tagged `ActionExpression`. */
export declare const actionPropSchema: import("zod").ZodUnion<readonly [import("zod").ZodObject<{
    type: import("zod").ZodLiteral<"open_url">;
    url: import("zod").ZodString;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    type: import("zod").ZodLiteral<"continue_conversation">;
    context: import("zod").ZodOptional<import("zod").ZodString>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    type: import("zod").ZodString;
    params: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodAny>>;
}, import("zod/v4/core").$strip>]>;
