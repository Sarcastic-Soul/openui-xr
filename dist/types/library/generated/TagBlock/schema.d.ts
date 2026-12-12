import { z } from "zod/v4";
export declare const TagBlockSchema: z.ZodObject<{
    tags: z.ZodArray<z.ZodString>;
    size: z.ZodOptional<z.ZodEnum<{
        lg: "lg";
        md: "md";
        sm: "sm";
    }>>;
}, z.core.$strip>;
