import { z } from "zod/v4";
export declare const SingleStackedBarChartSchema: z.ZodObject<{
    labels: z.ZodArray<z.ZodString>;
    values: z.ZodArray<z.ZodNumber>;
}, z.core.$strip>;
export declare const SingleStackedBarChart: import("@openuidev/lang-core").DefinedComponent<z.ZodObject<{
    labels: z.ZodArray<z.ZodString>;
    values: z.ZodArray<z.ZodNumber>;
}, z.core.$strip>, null>;
