export * from "./schema";
export declare const IconText: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    icon: import("zod/v4/core").$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        name: string;
        category?: string | undefined;
    }>, unknown, import("zod/v4/core").$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        name: string;
        category?: string | undefined;
    }>, unknown>>;
    iconVariant: import("zod").ZodDefault<import("zod").ZodEnum<{
        danger: "danger";
        filled: "filled";
        info: "info";
        inverted: "inverted";
        neutral: "neutral";
        soft: "soft";
        success: "success";
        warning: "warning";
    }>>;
    iconSize: import("zod").ZodDefault<import("zod").ZodEnum<{
        l: "l";
        lg: "lg";
        m: "m";
        md: "md";
        s: "s";
        sm: "sm";
        xl: "xl";
        xs: "xs";
    }>>;
    title: import("zod").ZodString;
    subtitle: import("zod").ZodOptional<import("zod").ZodString>;
    bold: import("zod").ZodDefault<import("zod").ZodBoolean>;
    layout: import("zod").ZodDefault<import("zod").ZodEnum<{
        horizontal: "horizontal";
        vertical: "vertical";
    }>>;
}, import("zod/v4/core").$strip>, null>;
