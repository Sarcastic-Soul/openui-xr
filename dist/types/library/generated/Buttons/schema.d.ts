import { z } from "zod/v4";
export declare const ButtonsSchema: z.ZodObject<{
    buttons: z.ZodArray<z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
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
    direction: z.ZodOptional<z.ZodEnum<{
        column: "column";
        row: "row";
    }>>;
}, z.core.$strip>;
