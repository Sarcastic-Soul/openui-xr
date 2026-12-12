import { z } from "zod/v4";
export declare const TextSchema: z.ZodObject<{
    variant: z.ZodDefault<z.ZodEnum<{
        number: "number";
        text: "text";
    }>>;
    value: z.ZodString;
    subtext: z.ZodOptional<z.ZodString>;
    subtextVariant: z.ZodDefault<z.ZodEnum<{
        metric: "metric";
        number: "number";
        text: "text";
    }>>;
    size: z.ZodDefault<z.ZodEnum<{
        lg: "lg";
        md: "md";
        sm: "sm";
        xs: "xs";
    }>>;
}, z.core.$strip>;
export type TextProps = z.infer<typeof TextSchema>;
