export { ButtonSchema } from "./schema";
export declare const Button: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    label: import("zod").ZodString;
    action: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodObject<{
        type: import("zod").ZodLiteral<"open_url">;
        url: import("zod").ZodString;
    }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
        type: import("zod").ZodLiteral<"continue_conversation">;
        context: import("zod").ZodOptional<import("zod").ZodString>;
    }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
        type: import("zod").ZodString;
        params: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodAny>>;
    }, import("zod/v4/core").$strip>]>>;
    variant: import("zod").ZodOptional<import("zod").ZodEnum<{
        primary: "primary";
        secondary: "secondary";
        tertiary: "tertiary";
    }>>;
    type: import("zod").ZodOptional<import("zod").ZodEnum<{
        destructive: "destructive";
        normal: "normal";
    }>>;
    size: import("zod").ZodOptional<import("zod").ZodEnum<{
        "extra-small": "extra-small";
        large: "large";
        medium: "medium";
        small: "small";
    }>>;
}, import("zod/v4/core").$strip>, null>;
