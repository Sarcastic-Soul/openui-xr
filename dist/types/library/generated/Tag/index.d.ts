export * from "./schema";
export declare const Tag: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    text: import("zod").ZodString;
    icon: import("zod").ZodOptional<import("zod/v4/core").$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        name: string;
        category?: string | undefined;
    }>, unknown, import("zod/v4/core").$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        name: string;
        category?: string | undefined;
    }>, unknown>>>;
    size: import("zod").ZodOptional<import("zod").ZodEnum<{
        lg: "lg";
        md: "md";
        sm: "sm";
    }>>;
    variant: import("zod").ZodOptional<import("zod").ZodEnum<{
        danger: "danger";
        info: "info";
        neutral: "neutral";
        success: "success";
        warning: "warning";
    }>>;
}, import("zod/v4/core").$strip>, null>;
