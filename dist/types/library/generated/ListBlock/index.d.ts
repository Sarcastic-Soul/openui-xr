import { z } from "zod/v4";
export declare const ListBlock: import("@openuidev/lang-core").DefinedComponent<z.ZodObject<{
    items: z.ZodArray<z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        title: string;
        subtitle?: string | undefined;
        image?: {
            src: string;
            alt: string;
        } | undefined;
        actionLabel?: string | undefined;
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
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        title: string;
        subtitle?: string | undefined;
        image?: {
            src: string;
            alt: string;
        } | undefined;
        actionLabel?: string | undefined;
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
    }>, unknown>>>;
    variant: z.ZodOptional<z.ZodEnum<{
        image: "image";
        number: "number";
    }>>;
    size: z.ZodOptional<z.ZodEnum<{
        default: "default";
        small: "small";
    }>>;
}, z.core.$strip>, null>;
