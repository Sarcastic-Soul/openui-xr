import { z } from "zod/v4";
export declare const SeriesSchema: z.ZodObject<{
    category: z.ZodString;
    values: z.ZodArray<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>;
export declare const Series: import("@openuidev/lang-core").DefinedComponent<z.ZodObject<{
    category: z.ZodString;
    values: z.ZodArray<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>, null>;
