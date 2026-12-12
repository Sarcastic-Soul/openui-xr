import { z } from "zod/v4";
export declare const VisualCardItemSchema: z.ZodObject<{
    body: z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        variant: "number" | "text";
        value: string;
        subtext?: string | undefined;
        subtextVariant: "metric" | "number" | "text";
        size: "lg" | "md" | "sm" | "xs";
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        variant: "number" | "text";
        value: string;
        subtext?: string | undefined;
        subtextVariant: "metric" | "number" | "text";
        size: "lg" | "md" | "sm" | "xs";
    }>, unknown>>;
    id: z.ZodOptional<z.ZodString>;
    bgImageSrc: z.ZodOptional<z.ZodString>;
    tag: z.ZodOptional<z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        text: string;
        icon?: import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            category?: string | undefined;
        }> | undefined;
        size?: "lg" | "md" | "sm" | undefined;
        variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        text: string;
        icon?: import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            category?: string | undefined;
        }> | undefined;
        size?: "lg" | "md" | "sm" | undefined;
        variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
    }>, unknown>>>;
    bgImageAlt: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type VisualCardItemProps = z.infer<typeof VisualCardItemSchema>;
export declare const VisualCardItem: import("@openuidev/lang-core").DefinedComponent<z.ZodObject<{
    body: z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        variant: "number" | "text";
        value: string;
        subtext?: string | undefined;
        subtextVariant: "metric" | "number" | "text";
        size: "lg" | "md" | "sm" | "xs";
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        variant: "number" | "text";
        value: string;
        subtext?: string | undefined;
        subtextVariant: "metric" | "number" | "text";
        size: "lg" | "md" | "sm" | "xs";
    }>, unknown>>;
    id: z.ZodOptional<z.ZodString>;
    bgImageSrc: z.ZodOptional<z.ZodString>;
    tag: z.ZodOptional<z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        text: string;
        icon?: import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            category?: string | undefined;
        }> | undefined;
        size?: "lg" | "md" | "sm" | undefined;
        variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        text: string;
        icon?: import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            category?: string | undefined;
        }> | undefined;
        size?: "lg" | "md" | "sm" | undefined;
        variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
    }>, unknown>>>;
    bgImageAlt: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, null>;
export declare const VisualCardBlockSchema: z.ZodObject<{
    items: z.ZodArray<z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        body: import("@openuidev/lang-core").SubComponentOf<{
            variant: "number" | "text";
            value: string;
            subtext?: string | undefined;
            subtextVariant: "metric" | "number" | "text";
            size: "lg" | "md" | "sm" | "xs";
        }>;
        id?: string | undefined;
        bgImageSrc?: string | undefined;
        tag?: import("@openuidev/lang-core").SubComponentOf<{
            text: string;
            icon?: import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                category?: string | undefined;
            }> | undefined;
            size?: "lg" | "md" | "sm" | undefined;
            variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
        }> | undefined;
        bgImageAlt?: string | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        body: import("@openuidev/lang-core").SubComponentOf<{
            variant: "number" | "text";
            value: string;
            subtext?: string | undefined;
            subtextVariant: "metric" | "number" | "text";
            size: "lg" | "md" | "sm" | "xs";
        }>;
        id?: string | undefined;
        bgImageSrc?: string | undefined;
        tag?: import("@openuidev/lang-core").SubComponentOf<{
            text: string;
            icon?: import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                category?: string | undefined;
            }> | undefined;
            size?: "lg" | "md" | "sm" | undefined;
            variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
        }> | undefined;
        bgImageAlt?: string | undefined;
    }>, unknown>>>;
    layout: z.ZodDefault<z.ZodEnum<{
        carousel: "carousel";
        grid: "grid";
    }>>;
    responsive: z.ZodDefault<z.ZodBoolean>;
    action: z.ZodOptional<z.ZodUnion<readonly [z.ZodObject<{
        type: z.ZodLiteral<"open_url">;
        url: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"continue_conversation">;
        context: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodString;
        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    }, z.core.$strip>]>>;
    gap: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
}, z.core.$strip>;
export type VisualCardBlockProps = z.infer<typeof VisualCardBlockSchema>;
