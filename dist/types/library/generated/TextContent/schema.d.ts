import { z } from "zod/v4";
export declare const TextContentSchema: z.ZodObject<{
    text: z.ZodString;
    size: z.ZodOptional<z.ZodEnum<{
        default: "default";
        large: "large";
        "large-heavy": "large-heavy";
        small: "small";
        "small-heavy": "small-heavy";
    }>>;
}, z.core.$strip>;
