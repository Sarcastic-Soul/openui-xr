import { z } from "zod/v4";
export declare const RadarChartSchema: z.ZodObject<{
    labels: z.ZodArray<z.ZodString>;
    series: z.ZodArray<z.ZodObject<{
        category: z.ZodString;
        values: z.ZodArray<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const RadarChart: import("@openuidev/lang-core").DefinedComponent<z.ZodObject<{
    labels: z.ZodArray<z.ZodString>;
    series: z.ZodArray<z.ZodObject<{
        category: z.ZodString;
        values: z.ZodArray<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>;
}, z.core.$strip>, null>;
