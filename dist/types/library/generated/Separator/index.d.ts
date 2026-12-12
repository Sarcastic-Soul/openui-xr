export * from "./schema";
export declare const Separator: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    orientation: import("zod").ZodOptional<import("zod").ZodEnum<{
        horizontal: "horizontal";
        vertical: "vertical";
    }>>;
    decorative: import("zod").ZodOptional<import("zod").ZodBoolean>;
}, import("zod/v4/core").$strip>, null>;
