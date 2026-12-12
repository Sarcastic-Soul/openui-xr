export * from "./schema";
export declare const ImageTextLarge: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    src: import("zod").ZodString;
    alt: import("zod").ZodOptional<import("zod").ZodString>;
    title: import("zod").ZodString;
    subtitle: import("zod").ZodOptional<import("zod").ZodString>;
    bold: import("zod").ZodDefault<import("zod").ZodBoolean>;
}, import("zod/v4/core").$strip>, null>;
