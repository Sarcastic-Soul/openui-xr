import { z } from "zod/v4";
export declare const MarkDownRendererSchema: z.ZodObject<{
    textMarkdown: z.ZodString;
    variant: z.ZodOptional<z.ZodEnum<{
        card: "card";
        clear: "clear";
        sunk: "sunk";
    }>>;
}, z.core.$strip>;
