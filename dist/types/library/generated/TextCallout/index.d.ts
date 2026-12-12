export { TextCalloutSchema } from "./schema";
export declare const TextCallout: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    variant: import("zod").ZodOptional<import("zod").ZodEnum<{
        danger: "danger";
        info: "info";
        neutral: "neutral";
        success: "success";
        warning: "warning";
    }>>;
    title: import("zod").ZodOptional<import("zod").ZodString>;
    description: import("zod").ZodOptional<import("zod").ZodString>;
}, import("zod/v4/core").$strip>, null>;
