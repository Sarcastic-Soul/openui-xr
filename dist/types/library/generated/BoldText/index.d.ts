export * from "./schema";
export declare const BoldText: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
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
