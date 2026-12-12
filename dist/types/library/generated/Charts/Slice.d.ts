import { z } from "zod/v4";
export declare const SliceSchema: z.ZodObject<{
    category: z.ZodString;
    value: z.ZodNumber;
}, z.core.$strip>;
export declare const Slice: import("@openuidev/lang-core").DefinedComponent<z.ZodObject<{
    category: z.ZodString;
    value: z.ZodNumber;
}, z.core.$strip>, null>;
