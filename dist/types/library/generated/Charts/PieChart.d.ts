import { z } from "zod/v4";
export declare const PieChartSchema: z.ZodObject<{
    labels: z.ZodArray<z.ZodString>;
    values: z.ZodArray<z.ZodNumber>;
    variant: z.ZodOptional<z.ZodEnum<{
        donut: "donut";
        pie: "pie";
    }>>;
    appearance: z.ZodOptional<z.ZodEnum<{
        circular: "circular";
        semiCircular: "semiCircular";
    }>>;
}, z.core.$strip>;
export declare const PieChart: import("@openuidev/lang-core").DefinedComponent<z.ZodObject<{
    labels: z.ZodArray<z.ZodString>;
    values: z.ZodArray<z.ZodNumber>;
    variant: z.ZodOptional<z.ZodEnum<{
        donut: "donut";
        pie: "pie";
    }>>;
    appearance: z.ZodOptional<z.ZodEnum<{
        circular: "circular";
        semiCircular: "semiCircular";
    }>>;
}, z.core.$strip>, null>;
