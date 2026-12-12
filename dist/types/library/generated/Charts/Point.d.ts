import { z } from "zod/v4";
export declare const PointSchema: z.ZodObject<{
    x: z.ZodNumber;
    y: z.ZodNumber;
    z: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export declare const Point: import("@openuidev/lang-core").DefinedComponent<z.ZodObject<{
    x: z.ZodNumber;
    y: z.ZodNumber;
    z: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>, null>;
