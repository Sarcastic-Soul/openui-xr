import { z } from "zod/v4";
export declare const SnippetCardItemSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    lhs: z.ZodUnion<readonly [z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        icon: import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            category?: string | undefined;
        }>;
        iconVariant: "danger" | "filled" | "info" | "inverted" | "neutral" | "soft" | "success" | "warning";
        iconSize: "l" | "lg" | "m" | "md" | "s" | "sm" | "xl" | "xs";
        title: string;
        subtitle?: string | undefined;
        bold: boolean;
        layout: "horizontal" | "vertical";
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        icon: import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            category?: string | undefined;
        }>;
        iconVariant: "danger" | "filled" | "info" | "inverted" | "neutral" | "soft" | "success" | "warning";
        iconSize: "l" | "lg" | "m" | "md" | "s" | "sm" | "xl" | "xs";
        title: string;
        subtitle?: string | undefined;
        bold: boolean;
        layout: "horizontal" | "vertical";
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        src: string;
        alt?: string | undefined;
        title: string;
        subtitle?: string | undefined;
        bold: boolean;
        layout: "horizontal" | "vertical";
        imageSize?: number | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        src: string;
        alt?: string | undefined;
        title: string;
        subtitle?: string | undefined;
        bold: boolean;
        layout: "horizontal" | "vertical";
        imageSize?: number | undefined;
    }>, unknown>>]>;
    rhs: z.ZodOptional<z.ZodUnion<readonly [z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown>>]>>;
}, z.core.$strip>;
export declare const SnippetCardItem: import("@openuidev/lang-core").DefinedComponent<z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    lhs: z.ZodUnion<readonly [z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        icon: import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            category?: string | undefined;
        }>;
        iconVariant: "danger" | "filled" | "info" | "inverted" | "neutral" | "soft" | "success" | "warning";
        iconSize: "l" | "lg" | "m" | "md" | "s" | "sm" | "xl" | "xs";
        title: string;
        subtitle?: string | undefined;
        bold: boolean;
        layout: "horizontal" | "vertical";
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        icon: import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            category?: string | undefined;
        }>;
        iconVariant: "danger" | "filled" | "info" | "inverted" | "neutral" | "soft" | "success" | "warning";
        iconSize: "l" | "lg" | "m" | "md" | "s" | "sm" | "xl" | "xs";
        title: string;
        subtitle?: string | undefined;
        bold: boolean;
        layout: "horizontal" | "vertical";
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        src: string;
        alt?: string | undefined;
        title: string;
        subtitle?: string | undefined;
        bold: boolean;
        layout: "horizontal" | "vertical";
        imageSize?: number | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        src: string;
        alt?: string | undefined;
        title: string;
        subtitle?: string | undefined;
        bold: boolean;
        layout: "horizontal" | "vertical";
        imageSize?: number | undefined;
    }>, unknown>>]>;
    rhs: z.ZodOptional<z.ZodUnion<readonly [z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown>>]>>;
}, z.core.$strip>, null>;
export declare const SnippetCardBlockSchema: z.ZodObject<{
    items: z.ZodArray<z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        id?: string | undefined;
        lhs: import("@openuidev/lang-core").SubComponentOf<{
            icon: import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                category?: string | undefined;
            }>;
            iconVariant: "danger" | "filled" | "info" | "inverted" | "neutral" | "soft" | "success" | "warning";
            iconSize: "l" | "lg" | "m" | "md" | "s" | "sm" | "xl" | "xs";
            title: string;
            subtitle?: string | undefined;
            bold: boolean;
            layout: "horizontal" | "vertical";
        }> | import("@openuidev/lang-core").SubComponentOf<{
            src: string;
            alt?: string | undefined;
            title: string;
            subtitle?: string | undefined;
            bold: boolean;
            layout: "horizontal" | "vertical";
            imageSize?: number | undefined;
        }>;
        rhs?: import("@openuidev/lang-core").SubComponentOf<{
            variant: "number" | "text";
            value: string;
            subtext?: string | undefined;
            subtextVariant: "metric" | "number" | "text";
            size: "lg" | "md" | "sm" | "xs";
        }> | import("@openuidev/lang-core").SubComponentOf<{
            variant: "number" | "text";
            value: string;
            subtext?: string | undefined;
            subtextVariant: "metric" | "number" | "text";
            size: "lg" | "md" | "sm" | "xs";
        }> | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        id?: string | undefined;
        lhs: import("@openuidev/lang-core").SubComponentOf<{
            icon: import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                category?: string | undefined;
            }>;
            iconVariant: "danger" | "filled" | "info" | "inverted" | "neutral" | "soft" | "success" | "warning";
            iconSize: "l" | "lg" | "m" | "md" | "s" | "sm" | "xl" | "xs";
            title: string;
            subtitle?: string | undefined;
            bold: boolean;
            layout: "horizontal" | "vertical";
        }> | import("@openuidev/lang-core").SubComponentOf<{
            src: string;
            alt?: string | undefined;
            title: string;
            subtitle?: string | undefined;
            bold: boolean;
            layout: "horizontal" | "vertical";
            imageSize?: number | undefined;
        }>;
        rhs?: import("@openuidev/lang-core").SubComponentOf<{
            variant: "number" | "text";
            value: string;
            subtext?: string | undefined;
            subtextVariant: "metric" | "number" | "text";
            size: "lg" | "md" | "sm" | "xs";
        }> | import("@openuidev/lang-core").SubComponentOf<{
            variant: "number" | "text";
            value: string;
            subtext?: string | undefined;
            subtextVariant: "metric" | "number" | "text";
            size: "lg" | "md" | "sm" | "xs";
        }> | undefined;
    }>, unknown>>>;
    layout: z.ZodDefault<z.ZodEnum<{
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
export type SnippetCardItemProps = z.infer<typeof SnippetCardItemSchema>;
export type SnippetCardBlockProps = z.infer<typeof SnippetCardBlockSchema>;
export type SnippetCardItemNode = SnippetCardBlockProps["items"][number];
