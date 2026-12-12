export { MarkDownRendererSchema } from "./schema";
export declare const MarkDownRenderer: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    textMarkdown: import("zod").ZodString;
    variant: import("zod").ZodOptional<import("zod").ZodEnum<{
        card: "card";
        clear: "clear";
        sunk: "sunk";
    }>>;
}, import("zod/v4/core").$strip>, null>;
