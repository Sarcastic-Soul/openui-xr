export { StackSchema } from "./schema";
export declare const Stack: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    direction: import("zod").ZodOptional<import("zod").ZodEnum<{
        column: "column";
        row: "row";
    }>>;
    gap: import("zod").ZodOptional<import("zod").ZodEnum<{
        "2xl": "2xl";
        l: "l";
        m: "m";
        none: "none";
        s: "s";
        xl: "xl";
        xs: "xs";
    }>>;
    align: import("zod").ZodOptional<import("zod").ZodEnum<{
        baseline: "baseline";
        center: "center";
        end: "end";
        start: "start";
        stretch: "stretch";
    }>>;
    justify: import("zod").ZodOptional<import("zod").ZodEnum<{
        around: "around";
        between: "between";
        center: "center";
        end: "end";
        evenly: "evenly";
        start: "start";
    }>>;
    wrap: import("zod").ZodOptional<import("zod").ZodBoolean>;
    children: import("zod").ZodArray<import("zod").ZodAny>;
}, import("zod/v4/core").$strip>, null>;
