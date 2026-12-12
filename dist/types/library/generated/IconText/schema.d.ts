import { z } from "zod/v4";
export declare const IconTextSchema: z.ZodObject<{
    icon: z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        name: string;
        category?: string | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        name: string;
        category?: string | undefined;
    }>, unknown>>;
    iconVariant: z.ZodDefault<z.ZodEnum<{
        danger: "danger";
        filled: "filled";
        info: "info";
        inverted: "inverted";
        neutral: "neutral";
        soft: "soft";
        success: "success";
        warning: "warning";
    }>>;
    iconSize: z.ZodDefault<z.ZodEnum<{
        l: "l";
        lg: "lg";
        m: "m";
        md: "md";
        s: "s";
        sm: "sm";
        xl: "xl";
        xs: "xs";
    }>>;
    title: z.ZodString;
    subtitle: z.ZodOptional<z.ZodString>;
    bold: z.ZodDefault<z.ZodBoolean>;
    layout: z.ZodDefault<z.ZodEnum<{
        horizontal: "horizontal";
        vertical: "vertical";
    }>>;
}, z.core.$strip>;
export type IconTextProps = z.infer<typeof IconTextSchema>;
