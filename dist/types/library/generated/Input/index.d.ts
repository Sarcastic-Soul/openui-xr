export { InputSchema } from "./schema";
export declare const Input: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    name: import("zod").ZodString;
    placeholder: import("zod").ZodOptional<import("zod").ZodString>;
    type: import("zod").ZodOptional<import("zod").ZodEnum<{
        email: "email";
        number: "number";
        password: "password";
        text: "text";
        url: "url";
    }>>;
    rules: import("zod").ZodOptional<import("zod").ZodObject<{
        required: import("zod").ZodOptional<import("zod").ZodBoolean>;
        email: import("zod").ZodOptional<import("zod").ZodBoolean>;
        url: import("zod").ZodOptional<import("zod").ZodBoolean>;
        numeric: import("zod").ZodOptional<import("zod").ZodBoolean>;
        min: import("zod").ZodOptional<import("zod").ZodNumber>;
        max: import("zod").ZodOptional<import("zod").ZodNumber>;
        minLength: import("zod").ZodOptional<import("zod").ZodNumber>;
        maxLength: import("zod").ZodOptional<import("zod").ZodNumber>;
        pattern: import("zod").ZodOptional<import("zod").ZodString>;
    }, import("zod/v4/core").$strip>>;
    value: import("zod").ZodType<import("@openuidev/lang-core").StateField<string | undefined>, unknown, import("zod/v4/core").$ZodTypeInternals<import("@openuidev/lang-core").StateField<string | undefined>, unknown>>;
}, import("zod/v4/core").$strip>, null>;
