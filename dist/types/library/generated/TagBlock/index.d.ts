export * from "./schema";
export declare const TagBlock: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    tags: import("zod").ZodArray<import("zod").ZodString>;
    size: import("zod").ZodOptional<import("zod").ZodEnum<{
        lg: "lg";
        md: "md";
        sm: "sm";
    }>>;
}, import("zod/v4/core").$strip>, null>;
