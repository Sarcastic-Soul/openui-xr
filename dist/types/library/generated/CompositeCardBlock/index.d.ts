export * from "./schema";
export declare const CompositeCardBlock: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    items: import("zod").ZodArray<import("zod/v4/core").$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        id?: string | undefined;
        header?: import("@openuidev/lang-core").SubComponentOf<{
            src: string;
            alt?: string | undefined;
            title: string;
            subtitle?: string | undefined;
            bold: boolean;
            layout: "horizontal" | "vertical";
            imageSize?: number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            alt: string;
            src?: string | undefined;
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
        }> | import("@openuidev/lang-core").SubComponentOf<{
            src: string;
            alt?: string | undefined;
            title: string;
            subtitle?: string | undefined;
            bold: boolean;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            variant: "number" | "text";
            value: string;
            subtext?: string | undefined;
            subtextVariant: "metric" | "number" | "text";
            size: "lg" | "md" | "sm" | "xs";
        }> | undefined;
        body: (import("@openuidev/lang-core").SubComponentOf<{
            variant: "number" | "text";
            value: string;
            subtext?: string | undefined;
            subtextVariant: "metric" | "number" | "text";
            size: "lg" | "md" | "sm" | "xs";
        }> | import("@openuidev/lang-core").SubComponentOf<{
            value: string;
            subtext?: string | undefined;
            trend?: {
                direction: "down" | "up";
                value: number;
            } | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            alt: string;
            src?: string | undefined;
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
        }> | import("@openuidev/lang-core").SubComponentOf<{
            variant: "number" | "text";
            value: string;
            subtext?: string | undefined;
            subtextVariant: "metric" | "number" | "text";
            size: "lg" | "md" | "sm" | "xs";
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            series: {
                category: string;
                values: (number | null)[];
            }[];
            variant?: "linear" | "natural" | "step" | undefined;
            xLabel?: string | undefined;
            yLabel?: string | undefined;
            height?: number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            series: {
                category: string;
                values: (number | null)[];
            }[];
            variant?: "grouped" | "stacked" | undefined;
            xLabel?: string | undefined;
            yLabel?: string | undefined;
            height?: number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            series: {
                category: string;
                values: (number | null)[];
            }[];
            variant?: "linear" | "natural" | "step" | undefined;
            xLabel?: string | undefined;
            yLabel?: string | undefined;
            height?: number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            items: import("@openuidev/lang-core").SubComponentOf<{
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
            }>[];
            variant?: "image" | "number" | undefined;
            size?: "default" | "small" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            tags: string[];
            size?: "lg" | "md" | "sm" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            rows: {
                left: string;
                right: string;
                rightVariant: "number" | "text";
            }[];
            size: "default" | "small";
            header?: {
                left: string;
                right: string;
                rightVariant: "number" | "text";
            } | undefined;
            footer?: {
                left: string;
                right: string;
                rightVariant: "number" | "text";
            } | undefined;
        }>)[];
        footer?: {
            price?: import("@openuidev/lang-core").SubComponentOf<{
                variant: "number" | "text";
                value: string;
                subtext?: string | undefined;
                subtextVariant: "metric" | "number" | "text";
                size: "lg" | "md" | "sm" | "xs";
            }> | import("@openuidev/lang-core").SubComponentOf<{
                value: string;
                subtext?: string | undefined;
                previousValue?: string | undefined;
                trend?: {
                    direction: "down" | "up";
                    value: number;
                } | undefined;
            }> | undefined;
            button?: import("@openuidev/lang-core").SubComponentOf<{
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
            }> | undefined;
        } | undefined;
    }>, unknown, import("zod/v4/core").$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        id?: string | undefined;
        header?: import("@openuidev/lang-core").SubComponentOf<{
            src: string;
            alt?: string | undefined;
            title: string;
            subtitle?: string | undefined;
            bold: boolean;
            layout: "horizontal" | "vertical";
            imageSize?: number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            alt: string;
            src?: string | undefined;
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
        }> | import("@openuidev/lang-core").SubComponentOf<{
            src: string;
            alt?: string | undefined;
            title: string;
            subtitle?: string | undefined;
            bold: boolean;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            variant: "number" | "text";
            value: string;
            subtext?: string | undefined;
            subtextVariant: "metric" | "number" | "text";
            size: "lg" | "md" | "sm" | "xs";
        }> | undefined;
        body: (import("@openuidev/lang-core").SubComponentOf<{
            variant: "number" | "text";
            value: string;
            subtext?: string | undefined;
            subtextVariant: "metric" | "number" | "text";
            size: "lg" | "md" | "sm" | "xs";
        }> | import("@openuidev/lang-core").SubComponentOf<{
            value: string;
            subtext?: string | undefined;
            trend?: {
                direction: "down" | "up";
                value: number;
            } | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            alt: string;
            src?: string | undefined;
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
        }> | import("@openuidev/lang-core").SubComponentOf<{
            variant: "number" | "text";
            value: string;
            subtext?: string | undefined;
            subtextVariant: "metric" | "number" | "text";
            size: "lg" | "md" | "sm" | "xs";
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            series: {
                category: string;
                values: (number | null)[];
            }[];
            variant?: "linear" | "natural" | "step" | undefined;
            xLabel?: string | undefined;
            yLabel?: string | undefined;
            height?: number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            series: {
                category: string;
                values: (number | null)[];
            }[];
            variant?: "grouped" | "stacked" | undefined;
            xLabel?: string | undefined;
            yLabel?: string | undefined;
            height?: number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            series: {
                category: string;
                values: (number | null)[];
            }[];
            variant?: "linear" | "natural" | "step" | undefined;
            xLabel?: string | undefined;
            yLabel?: string | undefined;
            height?: number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            items: import("@openuidev/lang-core").SubComponentOf<{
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
            }>[];
            variant?: "image" | "number" | undefined;
            size?: "default" | "small" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            tags: string[];
            size?: "lg" | "md" | "sm" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            rows: {
                left: string;
                right: string;
                rightVariant: "number" | "text";
            }[];
            size: "default" | "small";
            header?: {
                left: string;
                right: string;
                rightVariant: "number" | "text";
            } | undefined;
            footer?: {
                left: string;
                right: string;
                rightVariant: "number" | "text";
            } | undefined;
        }>)[];
        footer?: {
            price?: import("@openuidev/lang-core").SubComponentOf<{
                variant: "number" | "text";
                value: string;
                subtext?: string | undefined;
                subtextVariant: "metric" | "number" | "text";
                size: "lg" | "md" | "sm" | "xs";
            }> | import("@openuidev/lang-core").SubComponentOf<{
                value: string;
                subtext?: string | undefined;
                previousValue?: string | undefined;
                trend?: {
                    direction: "down" | "up";
                    value: number;
                } | undefined;
            }> | undefined;
            button?: import("@openuidev/lang-core").SubComponentOf<{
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
            }> | undefined;
        } | undefined;
    }>, unknown>>>;
    layout: import("zod").ZodDefault<import("zod").ZodEnum<{
        carousel: "carousel";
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
