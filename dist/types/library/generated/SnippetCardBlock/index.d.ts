export * from "./schema";
export declare const SnippetCardBlock: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    items: import("zod").ZodArray<import("zod/v4/core").$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        id?: string | undefined;
        lhs: import("@openuidev/lang-core").SubComponentOf<{
            src: string;
            alt?: string | undefined;
            title: string;
            subtitle?: string | undefined;
            bold: boolean;
            layout: "horizontal" | "vertical";
            imageSize?: number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown, import("zod/v4/core").$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        id?: string | undefined;
        lhs: import("@openuidev/lang-core").SubComponentOf<{
            src: string;
            alt?: string | undefined;
            title: string;
            subtitle?: string | undefined;
            bold: boolean;
            layout: "horizontal" | "vertical";
            imageSize?: number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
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
    layout: import("zod").ZodDefault<import("zod").ZodEnum<{
        grid: "grid";
    }>>;
    responsive: import("zod").ZodDefault<import("zod").ZodBoolean>;
    action: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodObject<{
        type: import("zod").ZodLiteral<"open_url">;
        url: import("zod").ZodString;
    }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
        type: import("zod").ZodLiteral<"continue_conversation">;
        context: import("zod").ZodOptional<import("zod").ZodString>;
    }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
        type: import("zod").ZodString;
        params: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodAny>>;
    }, import("zod/v4/core").$strip>]>>;
    gap: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>>;
}, import("zod/v4/core").$strip>, null>;
