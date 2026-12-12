export { ButtonsSchema } from "./schema";
export declare const Buttons: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    buttons: import("zod").ZodArray<import("zod/v4/core").$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        label: string;
        action?: {
            type: "open_url";
            url: string;
        } | {
            type: "continue_conversation";
            context?: string | undefined;
        } | {
            type: string;
            params?: Record<string, any> | undefined;
        } | undefined;
        variant?: "primary" | "secondary" | "tertiary" | undefined;
        type?: "destructive" | "normal" | undefined;
        size?: "extra-small" | "large" | "medium" | "small" | undefined;
    }>, unknown, import("zod/v4/core").$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        label: string;
        action?: {
            type: "open_url";
            url: string;
        } | {
            type: "continue_conversation";
            context?: string | undefined;
        } | {
            type: string;
            params?: Record<string, any> | undefined;
        } | undefined;
        variant?: "primary" | "secondary" | "tertiary" | undefined;
        type?: "destructive" | "normal" | undefined;
        size?: "extra-small" | "large" | "medium" | "small" | undefined;
    }>, unknown>>>;
    direction: import("zod").ZodOptional<import("zod").ZodEnum<{
        column: "column";
        row: "row";
    }>>;
}, import("zod/v4/core").$strip>, null>;
