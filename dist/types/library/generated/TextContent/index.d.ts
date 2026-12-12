export { TextContentSchema } from "./schema";
export declare const TextContent: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    text: import("zod").ZodString;
    size: import("zod").ZodOptional<import("zod").ZodEnum<{
        default: "default";
        large: "large";
        "large-heavy": "large-heavy";
        small: "small";
        "small-heavy": "small-heavy";
    }>>;
}, import("zod/v4/core").$strip>, null>;
