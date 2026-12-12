import { z } from "zod/v4";
export declare const TagSchema: z.ZodObject<{
    text: z.ZodString;
    icon: z.ZodOptional<z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        name: string;
        category?: string | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        name: string;
        category?: string | undefined;
    }>, unknown>>>;
    size: z.ZodOptional<z.ZodEnum<{
        lg: "lg";
        md: "md";
        sm: "sm";
    }>>;
    variant: z.ZodOptional<z.ZodEnum<{
        danger: "danger";
        info: "info";
        neutral: "neutral";
        success: "success";
        warning: "warning";
    }>>;
}, z.core.$strip>;
