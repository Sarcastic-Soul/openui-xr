import { z } from "zod/v4";
export declare const TextCalloutSchema: z.ZodObject<{
    variant: z.ZodOptional<z.ZodEnum<{
        danger: "danger";
        info: "info";
        neutral: "neutral";
        success: "success";
        warning: "warning";
    }>>;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
