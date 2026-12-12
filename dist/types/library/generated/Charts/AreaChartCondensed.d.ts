import { z } from "zod/v4";
export declare const AreaChartCondensedSchema: z.ZodObject<{
    labels: z.ZodArray<z.ZodString>;
    series: z.ZodArray<z.ZodObject<{
        category: z.ZodString;
        values: z.ZodArray<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>;
    variant: z.ZodOptional<z.ZodEnum<{
        linear: "linear";
        natural: "natural";
        step: "step";
    }>>;
    xLabel: z.ZodOptional<z.ZodString>;
    yLabel: z.ZodOptional<z.ZodString>;
    height: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export declare const AreaChartCondensed: import("@openuidev/lang-core").DefinedComponent<z.ZodObject<{
    labels: z.ZodArray<z.ZodString>;
    series: z.ZodArray<z.ZodObject<{
        category: z.ZodString;
        values: z.ZodArray<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>;
    variant: z.ZodOptional<z.ZodEnum<{
        linear: "linear";
        natural: "natural";
        step: "step";
    }>>;
    xLabel: z.ZodOptional<z.ZodString>;
    yLabel: z.ZodOptional<z.ZodString>;
    height: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>, null>;
