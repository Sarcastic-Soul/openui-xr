export * from "./schema";
export declare function getMetricSubtextTone(subtextVariant: "text" | "number" | "metric", subtext?: string): "positive" | "negative" | undefined;
export declare const Text: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    variant: import("zod").ZodDefault<import("zod").ZodEnum<{
        number: "number";
        text: "text";
    }>>;
    value: import("zod").ZodString;
    subtext: import("zod").ZodOptional<import("zod").ZodString>;
    subtextVariant: import("zod").ZodDefault<import("zod").ZodEnum<{
        metric: "metric";
        number: "number";
        text: "text";
    }>>;
    size: import("zod").ZodDefault<import("zod").ZodEnum<{
        lg: "lg";
        md: "md";
        sm: "sm";
        xs: "xs";
    }>>;
}, import("zod/v4/core").$strip>, null>;
