import { z } from "zod/v4";
export declare const FlexPropsSchema: z.ZodObject<{
    direction: z.ZodOptional<z.ZodEnum<{
        column: "column";
        row: "row";
    }>>;
    gap: z.ZodOptional<z.ZodEnum<{
        "2xl": "2xl";
        l: "l";
        m: "m";
        none: "none";
        s: "s";
        xl: "xl";
        xs: "xs";
    }>>;
    align: z.ZodOptional<z.ZodEnum<{
        baseline: "baseline";
        center: "center";
        end: "end";
        start: "start";
        stretch: "stretch";
    }>>;
    justify: z.ZodOptional<z.ZodEnum<{
        around: "around";
        between: "between";
        center: "center";
        end: "end";
        evenly: "evenly";
        start: "start";
    }>>;
    wrap: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const StackSchema: z.ZodObject<{
    direction: z.ZodOptional<z.ZodEnum<{
        column: "column";
        row: "row";
    }>>;
    gap: z.ZodOptional<z.ZodEnum<{
        "2xl": "2xl";
        l: "l";
        m: "m";
        none: "none";
        s: "s";
        xl: "xl";
        xs: "xs";
    }>>;
    align: z.ZodOptional<z.ZodEnum<{
        baseline: "baseline";
        center: "center";
        end: "end";
        start: "start";
        stretch: "stretch";
    }>>;
    justify: z.ZodOptional<z.ZodEnum<{
        around: "around";
        between: "between";
        center: "center";
        end: "end";
        evenly: "evenly";
        start: "start";
    }>>;
    wrap: z.ZodOptional<z.ZodBoolean>;
    children: z.ZodArray<z.ZodAny>;
}, z.core.$strip>;
