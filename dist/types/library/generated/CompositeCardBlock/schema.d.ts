import { z } from "zod/v4";
export declare const CompositeCardBodyItemSchema: z.ZodUnion<readonly [z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    value: string;
    subtext?: string | undefined;
    trend?: {
        direction: "down" | "up";
        value: number;
    } | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    value: string;
    subtext?: string | undefined;
    trend?: {
        direction: "down" | "up";
        value: number;
    } | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    alt: string;
    src?: string | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    alt: string;
    src?: string | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    labels: string[];
    series: {
        category: string;
        values: (number | null)[];
    }[];
    variant?: "linear" | "natural" | "step" | undefined;
    xLabel?: string | undefined;
    yLabel?: string | undefined;
    height?: number | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    labels: string[];
    series: {
        category: string;
        values: (number | null)[];
    }[];
    variant?: "linear" | "natural" | "step" | undefined;
    xLabel?: string | undefined;
    yLabel?: string | undefined;
    height?: number | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    labels: string[];
    series: {
        category: string;
        values: (number | null)[];
    }[];
    variant?: "grouped" | "stacked" | undefined;
    xLabel?: string | undefined;
    yLabel?: string | undefined;
    height?: number | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    labels: string[];
    series: {
        category: string;
        values: (number | null)[];
    }[];
    variant?: "grouped" | "stacked" | undefined;
    xLabel?: string | undefined;
    yLabel?: string | undefined;
    height?: number | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    labels: string[];
    series: {
        category: string;
        values: (number | null)[];
    }[];
    variant?: "linear" | "natural" | "step" | undefined;
    xLabel?: string | undefined;
    yLabel?: string | undefined;
    height?: number | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    labels: string[];
    series: {
        category: string;
        values: (number | null)[];
    }[];
    variant?: "linear" | "natural" | "step" | undefined;
    xLabel?: string | undefined;
    yLabel?: string | undefined;
    height?: number | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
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
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    tags: string[];
    size?: "lg" | "md" | "sm" | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    tags: string[];
    size?: "lg" | "md" | "sm" | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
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
}>, unknown>>]>;
export declare const CompositeCardFooterSchema: z.ZodObject<{
    price: z.ZodOptional<z.ZodUnion<readonly [z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
        value: string;
        subtext?: string | undefined;
        previousValue?: string | undefined;
        trend?: {
            direction: "down" | "up";
            value: number;
        } | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        value: string;
        subtext?: string | undefined;
        previousValue?: string | undefined;
        trend?: {
            direction: "down" | "up";
            value: number;
        } | undefined;
    }>, unknown>>]>>;
    button: z.ZodOptional<z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
}, z.core.$strip>;
export declare const CompositeCardItemSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    header: z.ZodOptional<z.ZodUnion<readonly [z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        src: string;
        alt?: string | undefined;
        title: string;
        subtitle?: string | undefined;
        bold: boolean;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        src: string;
        alt?: string | undefined;
        title: string;
        subtitle?: string | undefined;
        bold: boolean;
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
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        alt: string;
        src?: string | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        alt: string;
        src?: string | undefined;
    }>, unknown>>]>>;
    body: z.ZodDefault<z.ZodArray<z.ZodUnion<readonly [z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        value: string;
        subtext?: string | undefined;
        trend?: {
            direction: "down" | "up";
            value: number;
        } | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        value: string;
        subtext?: string | undefined;
        trend?: {
            direction: "down" | "up";
            value: number;
        } | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
        alt: string;
        src?: string | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        alt: string;
        src?: string | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        series: {
            category: string;
            values: (number | null)[];
        }[];
        variant?: "linear" | "natural" | "step" | undefined;
        xLabel?: string | undefined;
        yLabel?: string | undefined;
        height?: number | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        series: {
            category: string;
            values: (number | null)[];
        }[];
        variant?: "linear" | "natural" | "step" | undefined;
        xLabel?: string | undefined;
        yLabel?: string | undefined;
        height?: number | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        series: {
            category: string;
            values: (number | null)[];
        }[];
        variant?: "grouped" | "stacked" | undefined;
        xLabel?: string | undefined;
        yLabel?: string | undefined;
        height?: number | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        series: {
            category: string;
            values: (number | null)[];
        }[];
        variant?: "grouped" | "stacked" | undefined;
        xLabel?: string | undefined;
        yLabel?: string | undefined;
        height?: number | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        series: {
            category: string;
            values: (number | null)[];
        }[];
        variant?: "linear" | "natural" | "step" | undefined;
        xLabel?: string | undefined;
        yLabel?: string | undefined;
        height?: number | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        series: {
            category: string;
            values: (number | null)[];
        }[];
        variant?: "linear" | "natural" | "step" | undefined;
        xLabel?: string | undefined;
        yLabel?: string | undefined;
        height?: number | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        tags: string[];
        size?: "lg" | "md" | "sm" | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        tags: string[];
        size?: "lg" | "md" | "sm" | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown>>]>>>;
    footer: z.ZodOptional<z.ZodObject<{
        price: z.ZodOptional<z.ZodUnion<readonly [z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
            value: string;
            subtext?: string | undefined;
            previousValue?: string | undefined;
            trend?: {
                direction: "down" | "up";
                value: number;
            } | undefined;
        }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
            value: string;
            subtext?: string | undefined;
            previousValue?: string | undefined;
            trend?: {
                direction: "down" | "up";
                value: number;
            } | undefined;
        }>, unknown>>]>>;
        button: z.ZodOptional<z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }, z.core.$strip>>;
}, z.core.$strip>;
export type CompositeCardItemProps = z.infer<typeof CompositeCardItemSchema>;
export declare const CompositeCardItem: import("@openuidev/lang-core").DefinedComponent<z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    header: z.ZodOptional<z.ZodUnion<readonly [z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        src: string;
        alt?: string | undefined;
        title: string;
        subtitle?: string | undefined;
        bold: boolean;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        src: string;
        alt?: string | undefined;
        title: string;
        subtitle?: string | undefined;
        bold: boolean;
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
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        alt: string;
        src?: string | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        alt: string;
        src?: string | undefined;
    }>, unknown>>]>>;
    body: z.ZodDefault<z.ZodArray<z.ZodUnion<readonly [z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        value: string;
        subtext?: string | undefined;
        trend?: {
            direction: "down" | "up";
            value: number;
        } | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        value: string;
        subtext?: string | undefined;
        trend?: {
            direction: "down" | "up";
            value: number;
        } | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
        alt: string;
        src?: string | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        alt: string;
        src?: string | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        series: {
            category: string;
            values: (number | null)[];
        }[];
        variant?: "linear" | "natural" | "step" | undefined;
        xLabel?: string | undefined;
        yLabel?: string | undefined;
        height?: number | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        series: {
            category: string;
            values: (number | null)[];
        }[];
        variant?: "linear" | "natural" | "step" | undefined;
        xLabel?: string | undefined;
        yLabel?: string | undefined;
        height?: number | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        series: {
            category: string;
            values: (number | null)[];
        }[];
        variant?: "grouped" | "stacked" | undefined;
        xLabel?: string | undefined;
        yLabel?: string | undefined;
        height?: number | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        series: {
            category: string;
            values: (number | null)[];
        }[];
        variant?: "grouped" | "stacked" | undefined;
        xLabel?: string | undefined;
        yLabel?: string | undefined;
        height?: number | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        series: {
            category: string;
            values: (number | null)[];
        }[];
        variant?: "linear" | "natural" | "step" | undefined;
        xLabel?: string | undefined;
        yLabel?: string | undefined;
        height?: number | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        series: {
            category: string;
            values: (number | null)[];
        }[];
        variant?: "linear" | "natural" | "step" | undefined;
        xLabel?: string | undefined;
        yLabel?: string | undefined;
        height?: number | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        tags: string[];
        size?: "lg" | "md" | "sm" | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        tags: string[];
        size?: "lg" | "md" | "sm" | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown>>]>>>;
    footer: z.ZodOptional<z.ZodObject<{
        price: z.ZodOptional<z.ZodUnion<readonly [z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
            value: string;
            subtext?: string | undefined;
            previousValue?: string | undefined;
            trend?: {
                direction: "down" | "up";
                value: number;
            } | undefined;
        }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
            value: string;
            subtext?: string | undefined;
            previousValue?: string | undefined;
            trend?: {
                direction: "down" | "up";
                value: number;
            } | undefined;
        }>, unknown>>]>>;
        button: z.ZodOptional<z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }, z.core.$strip>>;
}, z.core.$strip>, null>;
export declare const CompositeCardBlockSchema: z.ZodObject<{
    items: z.ZodArray<z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        id?: string | undefined;
        header?: import("@openuidev/lang-core").SubComponentOf<{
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
        }> | import("@openuidev/lang-core").SubComponentOf<{
            alt: string;
            src?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            src: string;
            alt?: string | undefined;
            title: string;
            subtitle?: string | undefined;
            bold: boolean;
            layout: "horizontal" | "vertical";
            imageSize?: number | undefined;
        }> | undefined;
        body: (import("@openuidev/lang-core").SubComponentOf<{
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
            variant: "number" | "text";
            value: string;
            subtext?: string | undefined;
            subtextVariant: "metric" | "number" | "text";
            size: "lg" | "md" | "sm" | "xs";
        }> | import("@openuidev/lang-core").SubComponentOf<{
            alt: string;
            src?: string | undefined;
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
            tags: string[];
            size?: "lg" | "md" | "sm" | undefined;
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
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        id?: string | undefined;
        header?: import("@openuidev/lang-core").SubComponentOf<{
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
        }> | import("@openuidev/lang-core").SubComponentOf<{
            alt: string;
            src?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            src: string;
            alt?: string | undefined;
            title: string;
            subtitle?: string | undefined;
            bold: boolean;
            layout: "horizontal" | "vertical";
            imageSize?: number | undefined;
        }> | undefined;
        body: (import("@openuidev/lang-core").SubComponentOf<{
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
            variant: "number" | "text";
            value: string;
            subtext?: string | undefined;
            subtextVariant: "metric" | "number" | "text";
            size: "lg" | "md" | "sm" | "xs";
        }> | import("@openuidev/lang-core").SubComponentOf<{
            alt: string;
            src?: string | undefined;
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
            tags: string[];
            size?: "lg" | "md" | "sm" | undefined;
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
export type CompositeCardBlockProps = z.infer<typeof CompositeCardBlockSchema>;
