import { z } from "zod/v4";
export declare const HorizontalBarChartSchema: z.ZodObject<{
    labels: z.ZodArray<z.ZodString>;
    series: z.ZodArray<z.ZodObject<{
        category: z.ZodString;
        values: z.ZodArray<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>;
    variant: z.ZodOptional<z.ZodEnum<{
        grouped: "grouped";
        stacked: "stacked";
    }>>;
    xLabel: z.ZodOptional<z.ZodString>;
    yLabel: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const HorizontalBarChart: import("@openuidev/lang-core").DefinedComponent<z.ZodObject<{
    labels: z.ZodArray<z.ZodString>;
    series: z.ZodArray<z.ZodObject<{
        category: z.ZodString;
        values: z.ZodArray<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>;
    variant: z.ZodOptional<z.ZodEnum<{
        grouped: "grouped";
        stacked: "stacked";
    }>>;
    xLabel: z.ZodOptional<z.ZodString>;
    yLabel: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, null>;
