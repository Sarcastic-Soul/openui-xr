import { z } from "zod/v4";
export declare const CardChildUnion: z.ZodUnion<readonly [z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    text: string;
    size?: "default" | "large" | "large-heavy" | "small" | "small-heavy" | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    text: string;
    size?: "default" | "large" | "large-heavy" | "small" | "small-heavy" | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    textMarkdown: string;
    variant?: "card" | "clear" | "sunk" | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    textMarkdown: string;
    variant?: "card" | "clear" | "sunk" | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    title?: string | undefined;
    subtitle?: string | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    title?: string | undefined;
    subtitle?: string | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    variant: "error" | "info" | "neutral" | "success" | "warning";
    title: string;
    description: string;
    visible: import("@openuidev/lang-core").StateField<boolean | undefined>;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    variant: "error" | "info" | "neutral" | "success" | "warning";
    title: string;
    description: string;
    visible: import("@openuidev/lang-core").StateField<boolean | undefined>;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
    title?: string | undefined;
    description?: string | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
    title?: string | undefined;
    description?: string | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    language: string;
    codeString: string;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    language: string;
    codeString: string;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    alt: string;
    src?: string | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    alt: string;
    src?: string | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    src: string;
    alt?: string | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    src: string;
    alt?: string | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    images: {
        src: string;
        alt?: string | undefined;
        details?: string | undefined;
    }[];
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    images: {
        src: string;
        alt?: string | undefined;
        details?: string | undefined;
    }[];
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    orientation?: "horizontal" | "vertical" | undefined;
    decorative?: boolean | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    orientation?: "horizontal" | "vertical" | undefined;
    decorative?: boolean | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    labels: string[];
    series: {
        category: string;
        values: (number | null)[];
    }[];
    variant?: "grouped" | "stacked" | undefined;
    xLabel?: string | undefined;
    yLabel?: string | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    labels: string[];
    series: {
        category: string;
        values: (number | null)[];
    }[];
    variant?: "grouped" | "stacked" | undefined;
    xLabel?: string | undefined;
    yLabel?: string | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    labels: string[];
    series: {
        category: string;
        values: (number | null)[];
    }[];
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    labels: string[];
    series: {
        category: string;
        values: (number | null)[];
    }[];
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    labels: string[];
    values: number[];
    variant?: "donut" | "pie" | undefined;
    appearance?: "circular" | "semiCircular" | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    labels: string[];
    values: number[];
    variant?: "donut" | "pie" | undefined;
    appearance?: "circular" | "semiCircular" | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    labels: string[];
    values: number[];
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    labels: string[];
    values: number[];
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    labels: string[];
    values: number[];
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    labels: string[];
    values: number[];
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    datasets: {
        name: string;
        points: {
            x: number;
            y: number;
            z?: number | undefined;
        }[];
    }[];
    xLabel?: string | undefined;
    yLabel?: string | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    datasets: {
        name: string;
        points: {
            x: number;
            y: number;
            z?: number | undefined;
        }[];
    }[];
    xLabel?: string | undefined;
    yLabel?: string | undefined;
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
    columns: import("@openuidev/lang-core").SubComponentOf<{
        label: string;
        data: any;
        type?: "action" | "number" | "string" | undefined;
    }>[];
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    columns: import("@openuidev/lang-core").SubComponentOf<{
        label: string;
        data: any;
        type?: "action" | "number" | "string" | undefined;
    }>[];
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    tags: string[];
    size?: "lg" | "md" | "sm" | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    tags: string[];
    size?: "lg" | "md" | "sm" | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    name: string;
    buttons: import("@openuidev/lang-core").SubComponentOf<{
        buttons: import("@openuidev/lang-core").SubComponentOf<{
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
        }>[];
        direction?: "column" | "row" | undefined;
    }>;
    fields: import("@openuidev/lang-core").SubComponentOf<{
        label: string;
        input: import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            mode?: "range" | "single" | undefined;
            rules?: {
                required?: boolean | undefined;
                email?: boolean | undefined;
                url?: boolean | undefined;
                numeric?: boolean | undefined;
                min?: number | undefined;
                max?: number | undefined;
                minLength?: number | undefined;
                maxLength?: number | undefined;
                pattern?: string | undefined;
            } | undefined;
            value: import("@openuidev/lang-core").StateField<unknown>;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            items: import("@openuidev/lang-core").SubComponentOf<{
                label: string;
                description: string;
                value: string;
            }>[];
            defaultValue?: string | undefined;
            rules?: {
                required?: boolean | undefined;
                email?: boolean | undefined;
                url?: boolean | undefined;
                numeric?: boolean | undefined;
                min?: number | undefined;
                max?: number | undefined;
                minLength?: number | undefined;
                maxLength?: number | undefined;
                pattern?: string | undefined;
            } | undefined;
            value: import("@openuidev/lang-core").StateField<string | undefined>;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            variant: "continuous" | "discrete";
            min: number;
            max: number;
            step?: number | undefined;
            defaultValue?: number[] | undefined;
            label?: string | undefined;
            rules?: {
                required?: boolean | undefined;
                email?: boolean | undefined;
                url?: boolean | undefined;
                numeric?: boolean | undefined;
                min?: number | undefined;
                max?: number | undefined;
                minLength?: number | undefined;
                maxLength?: number | undefined;
                pattern?: string | undefined;
            } | undefined;
            value: import("@openuidev/lang-core").StateField<number[] | undefined>;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            placeholder?: string | undefined;
            type?: "email" | "number" | "password" | "text" | "url" | undefined;
            rules?: {
                required?: boolean | undefined;
                email?: boolean | undefined;
                url?: boolean | undefined;
                numeric?: boolean | undefined;
                min?: number | undefined;
                max?: number | undefined;
                minLength?: number | undefined;
                maxLength?: number | undefined;
                pattern?: string | undefined;
            } | undefined;
            value: import("@openuidev/lang-core").StateField<string | undefined>;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            placeholder?: string | undefined;
            rows?: number | undefined;
            rules?: {
                required?: boolean | undefined;
                email?: boolean | undefined;
                url?: boolean | undefined;
                numeric?: boolean | undefined;
                min?: number | undefined;
                max?: number | undefined;
                minLength?: number | undefined;
                maxLength?: number | undefined;
                pattern?: string | undefined;
            } | undefined;
            value: import("@openuidev/lang-core").StateField<string | undefined>;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            items: any[];
            placeholder?: string | undefined;
            rules?: {
                required?: boolean | undefined;
                email?: boolean | undefined;
                url?: boolean | undefined;
                numeric?: boolean | undefined;
                min?: number | undefined;
                max?: number | undefined;
                minLength?: number | undefined;
                maxLength?: number | undefined;
                pattern?: string | undefined;
            } | undefined;
            value: import("@openuidev/lang-core").StateField<string | undefined>;
            size?: "large" | "medium" | "small" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            items: any[];
            rules?: {
                required?: boolean | undefined;
                email?: boolean | undefined;
                url?: boolean | undefined;
                numeric?: boolean | undefined;
                min?: number | undefined;
                max?: number | undefined;
                minLength?: number | undefined;
                maxLength?: number | undefined;
                pattern?: string | undefined;
            } | undefined;
            value: import("@openuidev/lang-core").StateField<Record<string, boolean> | undefined>;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            type: "multiple" | "single";
            items: import("@openuidev/lang-core").SubComponentOf<{
                value: string;
                label: string;
                icon?: import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    category?: string | undefined;
                }> | undefined;
                disabled?: boolean | undefined;
            }>[];
            rules?: {
                required?: boolean | undefined;
                email?: boolean | undefined;
                url?: boolean | undefined;
                numeric?: boolean | undefined;
                min?: number | undefined;
                max?: number | undefined;
                minLength?: number | undefined;
                maxLength?: number | undefined;
                pattern?: string | undefined;
            } | undefined;
            defaultValue?: string | string[] | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            type: "multiple" | "single";
            items: import("@openuidev/lang-core").SubComponentOf<{
                value: string;
                title: string;
                subtitle?: string | undefined;
                topContent?: import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    category?: string | undefined;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    alt: string;
                    src?: string | undefined;
                }> | undefined;
                disabled?: boolean | undefined;
            }>[];
            rules?: {
                required?: boolean | undefined;
                email?: boolean | undefined;
                url?: boolean | undefined;
                numeric?: boolean | undefined;
                min?: number | undefined;
                max?: number | undefined;
                minLength?: number | undefined;
                maxLength?: number | undefined;
                pattern?: string | undefined;
            } | undefined;
            defaultValue?: string | string[] | undefined;
        }>;
        hint?: string | undefined;
    }>[];
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    name: string;
    buttons: import("@openuidev/lang-core").SubComponentOf<{
        buttons: import("@openuidev/lang-core").SubComponentOf<{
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
        }>[];
        direction?: "column" | "row" | undefined;
    }>;
    fields: import("@openuidev/lang-core").SubComponentOf<{
        label: string;
        input: import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            mode?: "range" | "single" | undefined;
            rules?: {
                required?: boolean | undefined;
                email?: boolean | undefined;
                url?: boolean | undefined;
                numeric?: boolean | undefined;
                min?: number | undefined;
                max?: number | undefined;
                minLength?: number | undefined;
                maxLength?: number | undefined;
                pattern?: string | undefined;
            } | undefined;
            value: import("@openuidev/lang-core").StateField<unknown>;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            items: import("@openuidev/lang-core").SubComponentOf<{
                label: string;
                description: string;
                value: string;
            }>[];
            defaultValue?: string | undefined;
            rules?: {
                required?: boolean | undefined;
                email?: boolean | undefined;
                url?: boolean | undefined;
                numeric?: boolean | undefined;
                min?: number | undefined;
                max?: number | undefined;
                minLength?: number | undefined;
                maxLength?: number | undefined;
                pattern?: string | undefined;
            } | undefined;
            value: import("@openuidev/lang-core").StateField<string | undefined>;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            variant: "continuous" | "discrete";
            min: number;
            max: number;
            step?: number | undefined;
            defaultValue?: number[] | undefined;
            label?: string | undefined;
            rules?: {
                required?: boolean | undefined;
                email?: boolean | undefined;
                url?: boolean | undefined;
                numeric?: boolean | undefined;
                min?: number | undefined;
                max?: number | undefined;
                minLength?: number | undefined;
                maxLength?: number | undefined;
                pattern?: string | undefined;
            } | undefined;
            value: import("@openuidev/lang-core").StateField<number[] | undefined>;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            placeholder?: string | undefined;
            type?: "email" | "number" | "password" | "text" | "url" | undefined;
            rules?: {
                required?: boolean | undefined;
                email?: boolean | undefined;
                url?: boolean | undefined;
                numeric?: boolean | undefined;
                min?: number | undefined;
                max?: number | undefined;
                minLength?: number | undefined;
                maxLength?: number | undefined;
                pattern?: string | undefined;
            } | undefined;
            value: import("@openuidev/lang-core").StateField<string | undefined>;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            placeholder?: string | undefined;
            rows?: number | undefined;
            rules?: {
                required?: boolean | undefined;
                email?: boolean | undefined;
                url?: boolean | undefined;
                numeric?: boolean | undefined;
                min?: number | undefined;
                max?: number | undefined;
                minLength?: number | undefined;
                maxLength?: number | undefined;
                pattern?: string | undefined;
            } | undefined;
            value: import("@openuidev/lang-core").StateField<string | undefined>;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            items: any[];
            placeholder?: string | undefined;
            rules?: {
                required?: boolean | undefined;
                email?: boolean | undefined;
                url?: boolean | undefined;
                numeric?: boolean | undefined;
                min?: number | undefined;
                max?: number | undefined;
                minLength?: number | undefined;
                maxLength?: number | undefined;
                pattern?: string | undefined;
            } | undefined;
            value: import("@openuidev/lang-core").StateField<string | undefined>;
            size?: "large" | "medium" | "small" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            items: any[];
            rules?: {
                required?: boolean | undefined;
                email?: boolean | undefined;
                url?: boolean | undefined;
                numeric?: boolean | undefined;
                min?: number | undefined;
                max?: number | undefined;
                minLength?: number | undefined;
                maxLength?: number | undefined;
                pattern?: string | undefined;
            } | undefined;
            value: import("@openuidev/lang-core").StateField<Record<string, boolean> | undefined>;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            type: "multiple" | "single";
            items: import("@openuidev/lang-core").SubComponentOf<{
                value: string;
                label: string;
                icon?: import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    category?: string | undefined;
                }> | undefined;
                disabled?: boolean | undefined;
            }>[];
            rules?: {
                required?: boolean | undefined;
                email?: boolean | undefined;
                url?: boolean | undefined;
                numeric?: boolean | undefined;
                min?: number | undefined;
                max?: number | undefined;
                minLength?: number | undefined;
                maxLength?: number | undefined;
                pattern?: string | undefined;
            } | undefined;
            defaultValue?: string | string[] | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            type: "multiple" | "single";
            items: import("@openuidev/lang-core").SubComponentOf<{
                value: string;
                title: string;
                subtitle?: string | undefined;
                topContent?: import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    category?: string | undefined;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    alt: string;
                    src?: string | undefined;
                }> | undefined;
                disabled?: boolean | undefined;
            }>[];
            rules?: {
                required?: boolean | undefined;
                email?: boolean | undefined;
                url?: boolean | undefined;
                numeric?: boolean | undefined;
                min?: number | undefined;
                max?: number | undefined;
                minLength?: number | undefined;
                maxLength?: number | undefined;
                pattern?: string | undefined;
            } | undefined;
            defaultValue?: string | string[] | undefined;
        }>;
        hint?: string | undefined;
    }>[];
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    buttons: import("@openuidev/lang-core").SubComponentOf<{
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
    }>[];
    direction?: "column" | "row" | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    buttons: import("@openuidev/lang-core").SubComponentOf<{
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
    }>[];
    direction?: "column" | "row" | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    name: string;
    icon: import("@openuidev/lang-core").SubComponentOf<{
        name: string;
        category?: string | undefined;
    }>;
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
    size?: "extra-small" | "large" | "medium" | "small" | undefined;
    shape?: "circle" | "square" | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    name: string;
    icon: import("@openuidev/lang-core").SubComponentOf<{
        name: string;
        category?: string | undefined;
    }>;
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
    size?: "extra-small" | "large" | "medium" | "small" | undefined;
    shape?: "circle" | "square" | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    items: import("@openuidev/lang-core").SubComponentOf<{
        title: string;
        details: string;
    }>[];
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    items: import("@openuidev/lang-core").SubComponentOf<{
        title: string;
        details: string;
    }>[];
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    heading: string;
    description?: string | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    heading: string;
    description?: string | undefined;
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
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    name: string;
    columns: {
        type: "date-single" | "number" | "select" | "text" | "url";
        key: string;
        header: string;
        width?: number | undefined;
        options?: {
            value: string;
            label: string;
        }[] | undefined;
    }[];
    data: {
        id: string;
        values: (string | number)[];
    }[];
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    name: string;
    columns: {
        type: "date-single" | "number" | "select" | "text" | "url";
        key: string;
        header: string;
        width?: number | undefined;
        options?: {
            value: string;
            label: string;
        }[] | undefined;
    }[];
    data: {
        id: string;
        values: (string | number)[];
    }[];
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    items: import("@openuidev/lang-core").SubComponentOf<{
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
    }>[];
    layout: "grid";
    responsive: boolean;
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
    gap?: string | number | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    items: import("@openuidev/lang-core").SubComponentOf<{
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
    }>[];
    layout: "grid";
    responsive: boolean;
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
    gap?: string | number | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    items: import("@openuidev/lang-core").SubComponentOf<{
        id?: string | undefined;
        top: import("@openuidev/lang-core").SubComponentOf<{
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
        }> | import("@openuidev/lang-core").SubComponentOf<{
            variant: "number" | "text";
            value: string;
            subtext?: string | undefined;
            subtextVariant: "metric" | "number" | "text";
            size: "lg" | "md" | "sm" | "xs";
        }>;
        bottom?: import("@openuidev/lang-core").SubComponentOf<{
            value: string;
            subtext?: string | undefined;
            trend?: {
                direction: "down" | "up";
                value: number;
            } | undefined;
        }> | undefined;
    }>[];
    layout: "carousel" | "grid";
    responsive: boolean;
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
    gap?: string | number | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    items: import("@openuidev/lang-core").SubComponentOf<{
        id?: string | undefined;
        top: import("@openuidev/lang-core").SubComponentOf<{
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
        }> | import("@openuidev/lang-core").SubComponentOf<{
            variant: "number" | "text";
            value: string;
            subtext?: string | undefined;
            subtextVariant: "metric" | "number" | "text";
            size: "lg" | "md" | "sm" | "xs";
        }>;
        bottom?: import("@openuidev/lang-core").SubComponentOf<{
            value: string;
            subtext?: string | undefined;
            trend?: {
                direction: "down" | "up";
                value: number;
            } | undefined;
        }> | undefined;
    }>[];
    layout: "carousel" | "grid";
    responsive: boolean;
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
    gap?: string | number | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    items: import("@openuidev/lang-core").SubComponentOf<{
        id?: string | undefined;
        title: string | import("@openuidev/lang-core").SubComponentOf<{
            text: string;
            icon?: import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                category?: string | undefined;
            }> | undefined;
            size?: "lg" | "md" | "sm" | undefined;
            variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
        }>;
        body?: string | undefined;
        bgColor?: "gray" | undefined;
        bgImageSrc?: string | undefined;
        bgImageAlt?: string | undefined;
    }>[];
    layout: "carousel" | "grid";
    responsive: boolean;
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
    gap?: string | number | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    items: import("@openuidev/lang-core").SubComponentOf<{
        id?: string | undefined;
        title: string | import("@openuidev/lang-core").SubComponentOf<{
            text: string;
            icon?: import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                category?: string | undefined;
            }> | undefined;
            size?: "lg" | "md" | "sm" | undefined;
            variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
        }>;
        body?: string | undefined;
        bgColor?: "gray" | undefined;
        bgImageSrc?: string | undefined;
        bgImageAlt?: string | undefined;
    }>[];
    layout: "carousel" | "grid";
    responsive: boolean;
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
    gap?: string | number | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    items: import("@openuidev/lang-core").SubComponentOf<{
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
            alt: string;
            src?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            src: string;
            alt?: string | undefined;
            title: string;
            subtitle?: string | undefined;
            bold: boolean;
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
            alt: string;
            src?: string | undefined;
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
            tags: string[];
            size?: "lg" | "md" | "sm" | undefined;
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
    }>[];
    layout: "carousel" | "grid";
    responsive: boolean;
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
    gap?: string | number | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    items: import("@openuidev/lang-core").SubComponentOf<{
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
            alt: string;
            src?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            src: string;
            alt?: string | undefined;
            title: string;
            subtitle?: string | undefined;
            bold: boolean;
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
            alt: string;
            src?: string | undefined;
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
            tags: string[];
            size?: "lg" | "md" | "sm" | undefined;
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
    }>[];
    layout: "carousel" | "grid";
    responsive: boolean;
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
    gap?: string | number | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    items: import("@openuidev/lang-core").SubComponentOf<{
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
    }>[];
    layout: "carousel" | "grid";
    responsive: boolean;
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
    gap?: string | number | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    items: import("@openuidev/lang-core").SubComponentOf<{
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
    }>[];
    layout: "carousel" | "grid";
    responsive: boolean;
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
    gap?: string | number | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    items: import("@openuidev/lang-core").SubComponentOf<{
        value: string;
        trigger: string;
        content: (import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            icon: import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                category?: string | undefined;
            }>;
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
            size?: "extra-small" | "large" | "medium" | "small" | undefined;
            shape?: "circle" | "square" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            heading: string;
            description?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            columns: {
                type: "date-single" | "number" | "select" | "text" | "url";
                key: string;
                header: string;
                width?: number | undefined;
                options?: {
                    value: string;
                    label: string;
                }[] | undefined;
            }[];
            data: {
                id: string;
                values: (string | number)[];
            }[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            values: number[];
            variant?: "donut" | "pie" | undefined;
            appearance?: "circular" | "semiCircular" | undefined;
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
                id?: string | undefined;
                top: import("@openuidev/lang-core").SubComponentOf<{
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
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    variant: "number" | "text";
                    value: string;
                    subtext?: string | undefined;
                    subtextVariant: "metric" | "number" | "text";
                    size: "lg" | "md" | "sm" | "xs";
                }>;
                bottom?: import("@openuidev/lang-core").SubComponentOf<{
                    value: string;
                    subtext?: string | undefined;
                    trend?: {
                        direction: "down" | "up";
                        value: number;
                    } | undefined;
                }> | undefined;
            }>[];
            layout: "carousel" | "grid";
            responsive: boolean;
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
            gap?: string | number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            items: import("@openuidev/lang-core").SubComponentOf<{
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
            }>[];
            layout: "carousel" | "grid";
            responsive: boolean;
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
            gap?: string | number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            variant: "error" | "info" | "neutral" | "success" | "warning";
            title: string;
            description: string;
            visible: import("@openuidev/lang-core").StateField<boolean | undefined>;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            language: string;
            codeString: string;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            images: {
                src: string;
                alt?: string | undefined;
                details?: string | undefined;
            }[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            orientation?: "horizontal" | "vertical" | undefined;
            decorative?: boolean | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            text: string;
            size?: "default" | "large" | "large-heavy" | "small" | "small-heavy" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            buttons: import("@openuidev/lang-core").SubComponentOf<{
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
            }>[];
            direction?: "column" | "row" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            alt: string;
            src?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            items: import("@openuidev/lang-core").SubComponentOf<{
                title: string;
                details: string;
            }>[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            textMarkdown: string;
            variant?: "card" | "clear" | "sunk" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            title?: string | undefined;
            subtitle?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
            title?: string | undefined;
            description?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            src: string;
            alt?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            series: {
                category: string;
                values: (number | null)[];
            }[];
            variant?: "grouped" | "stacked" | undefined;
            xLabel?: string | undefined;
            yLabel?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            series: {
                category: string;
                values: (number | null)[];
            }[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            values: number[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            values: number[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            datasets: {
                name: string;
                points: {
                    x: number;
                    y: number;
                    z?: number | undefined;
                }[];
            }[];
            xLabel?: string | undefined;
            yLabel?: string | undefined;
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
            columns: import("@openuidev/lang-core").SubComponentOf<{
                label: string;
                data: any;
                type?: "action" | "number" | "string" | undefined;
            }>[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            tags: string[];
            size?: "lg" | "md" | "sm" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            buttons: import("@openuidev/lang-core").SubComponentOf<{
                buttons: import("@openuidev/lang-core").SubComponentOf<{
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
                }>[];
                direction?: "column" | "row" | undefined;
            }>;
            fields: import("@openuidev/lang-core").SubComponentOf<{
                label: string;
                input: import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    mode?: "range" | "single" | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<unknown>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    items: import("@openuidev/lang-core").SubComponentOf<{
                        label: string;
                        description: string;
                        value: string;
                    }>[];
                    defaultValue?: string | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<string | undefined>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    variant: "continuous" | "discrete";
                    min: number;
                    max: number;
                    step?: number | undefined;
                    defaultValue?: number[] | undefined;
                    label?: string | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<number[] | undefined>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    placeholder?: string | undefined;
                    type?: "email" | "number" | "password" | "text" | "url" | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<string | undefined>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    placeholder?: string | undefined;
                    rows?: number | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<string | undefined>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    items: any[];
                    placeholder?: string | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<string | undefined>;
                    size?: "large" | "medium" | "small" | undefined;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    items: any[];
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<Record<string, boolean> | undefined>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    type: "multiple" | "single";
                    items: import("@openuidev/lang-core").SubComponentOf<{
                        value: string;
                        label: string;
                        icon?: import("@openuidev/lang-core").SubComponentOf<{
                            name: string;
                            category?: string | undefined;
                        }> | undefined;
                        disabled?: boolean | undefined;
                    }>[];
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    defaultValue?: string | string[] | undefined;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    type: "multiple" | "single";
                    items: import("@openuidev/lang-core").SubComponentOf<{
                        value: string;
                        title: string;
                        subtitle?: string | undefined;
                        topContent?: import("@openuidev/lang-core").SubComponentOf<{
                            name: string;
                            category?: string | undefined;
                        }> | import("@openuidev/lang-core").SubComponentOf<{
                            alt: string;
                            src?: string | undefined;
                        }> | undefined;
                        disabled?: boolean | undefined;
                    }>[];
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    defaultValue?: string | string[] | undefined;
                }>;
                hint?: string | undefined;
            }>[];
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
        }> | import("@openuidev/lang-core").SubComponentOf<{
            items: import("@openuidev/lang-core").SubComponentOf<{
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
            }>[];
            layout: "grid";
            responsive: boolean;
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
            gap?: string | number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            items: import("@openuidev/lang-core").SubComponentOf<{
                id?: string | undefined;
                title: string | import("@openuidev/lang-core").SubComponentOf<{
                    text: string;
                    icon?: import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        category?: string | undefined;
                    }> | undefined;
                    size?: "lg" | "md" | "sm" | undefined;
                    variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
                }>;
                body?: string | undefined;
                bgColor?: "gray" | undefined;
                bgImageSrc?: string | undefined;
                bgImageAlt?: string | undefined;
            }>[];
            layout: "carousel" | "grid";
            responsive: boolean;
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
            gap?: string | number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            items: import("@openuidev/lang-core").SubComponentOf<{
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
                    alt: string;
                    src?: string | undefined;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    src: string;
                    alt?: string | undefined;
                    title: string;
                    subtitle?: string | undefined;
                    bold: boolean;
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
                    alt: string;
                    src?: string | undefined;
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
                    tags: string[];
                    size?: "lg" | "md" | "sm" | undefined;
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
            }>[];
            layout: "carousel" | "grid";
            responsive: boolean;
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
            gap?: string | number | undefined;
        }>)[];
    }>[];
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    items: import("@openuidev/lang-core").SubComponentOf<{
        value: string;
        trigger: string;
        content: (import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            icon: import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                category?: string | undefined;
            }>;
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
            size?: "extra-small" | "large" | "medium" | "small" | undefined;
            shape?: "circle" | "square" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            heading: string;
            description?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            columns: {
                type: "date-single" | "number" | "select" | "text" | "url";
                key: string;
                header: string;
                width?: number | undefined;
                options?: {
                    value: string;
                    label: string;
                }[] | undefined;
            }[];
            data: {
                id: string;
                values: (string | number)[];
            }[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            values: number[];
            variant?: "donut" | "pie" | undefined;
            appearance?: "circular" | "semiCircular" | undefined;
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
                id?: string | undefined;
                top: import("@openuidev/lang-core").SubComponentOf<{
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
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    variant: "number" | "text";
                    value: string;
                    subtext?: string | undefined;
                    subtextVariant: "metric" | "number" | "text";
                    size: "lg" | "md" | "sm" | "xs";
                }>;
                bottom?: import("@openuidev/lang-core").SubComponentOf<{
                    value: string;
                    subtext?: string | undefined;
                    trend?: {
                        direction: "down" | "up";
                        value: number;
                    } | undefined;
                }> | undefined;
            }>[];
            layout: "carousel" | "grid";
            responsive: boolean;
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
            gap?: string | number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            items: import("@openuidev/lang-core").SubComponentOf<{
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
            }>[];
            layout: "carousel" | "grid";
            responsive: boolean;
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
            gap?: string | number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            variant: "error" | "info" | "neutral" | "success" | "warning";
            title: string;
            description: string;
            visible: import("@openuidev/lang-core").StateField<boolean | undefined>;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            language: string;
            codeString: string;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            images: {
                src: string;
                alt?: string | undefined;
                details?: string | undefined;
            }[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            orientation?: "horizontal" | "vertical" | undefined;
            decorative?: boolean | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            text: string;
            size?: "default" | "large" | "large-heavy" | "small" | "small-heavy" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            buttons: import("@openuidev/lang-core").SubComponentOf<{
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
            }>[];
            direction?: "column" | "row" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            alt: string;
            src?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            items: import("@openuidev/lang-core").SubComponentOf<{
                title: string;
                details: string;
            }>[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            textMarkdown: string;
            variant?: "card" | "clear" | "sunk" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            title?: string | undefined;
            subtitle?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
            title?: string | undefined;
            description?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            src: string;
            alt?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            series: {
                category: string;
                values: (number | null)[];
            }[];
            variant?: "grouped" | "stacked" | undefined;
            xLabel?: string | undefined;
            yLabel?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            series: {
                category: string;
                values: (number | null)[];
            }[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            values: number[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            values: number[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            datasets: {
                name: string;
                points: {
                    x: number;
                    y: number;
                    z?: number | undefined;
                }[];
            }[];
            xLabel?: string | undefined;
            yLabel?: string | undefined;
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
            columns: import("@openuidev/lang-core").SubComponentOf<{
                label: string;
                data: any;
                type?: "action" | "number" | "string" | undefined;
            }>[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            tags: string[];
            size?: "lg" | "md" | "sm" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            buttons: import("@openuidev/lang-core").SubComponentOf<{
                buttons: import("@openuidev/lang-core").SubComponentOf<{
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
                }>[];
                direction?: "column" | "row" | undefined;
            }>;
            fields: import("@openuidev/lang-core").SubComponentOf<{
                label: string;
                input: import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    mode?: "range" | "single" | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<unknown>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    items: import("@openuidev/lang-core").SubComponentOf<{
                        label: string;
                        description: string;
                        value: string;
                    }>[];
                    defaultValue?: string | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<string | undefined>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    variant: "continuous" | "discrete";
                    min: number;
                    max: number;
                    step?: number | undefined;
                    defaultValue?: number[] | undefined;
                    label?: string | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<number[] | undefined>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    placeholder?: string | undefined;
                    type?: "email" | "number" | "password" | "text" | "url" | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<string | undefined>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    placeholder?: string | undefined;
                    rows?: number | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<string | undefined>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    items: any[];
                    placeholder?: string | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<string | undefined>;
                    size?: "large" | "medium" | "small" | undefined;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    items: any[];
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<Record<string, boolean> | undefined>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    type: "multiple" | "single";
                    items: import("@openuidev/lang-core").SubComponentOf<{
                        value: string;
                        label: string;
                        icon?: import("@openuidev/lang-core").SubComponentOf<{
                            name: string;
                            category?: string | undefined;
                        }> | undefined;
                        disabled?: boolean | undefined;
                    }>[];
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    defaultValue?: string | string[] | undefined;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    type: "multiple" | "single";
                    items: import("@openuidev/lang-core").SubComponentOf<{
                        value: string;
                        title: string;
                        subtitle?: string | undefined;
                        topContent?: import("@openuidev/lang-core").SubComponentOf<{
                            name: string;
                            category?: string | undefined;
                        }> | import("@openuidev/lang-core").SubComponentOf<{
                            alt: string;
                            src?: string | undefined;
                        }> | undefined;
                        disabled?: boolean | undefined;
                    }>[];
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    defaultValue?: string | string[] | undefined;
                }>;
                hint?: string | undefined;
            }>[];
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
        }> | import("@openuidev/lang-core").SubComponentOf<{
            items: import("@openuidev/lang-core").SubComponentOf<{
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
            }>[];
            layout: "grid";
            responsive: boolean;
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
            gap?: string | number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            items: import("@openuidev/lang-core").SubComponentOf<{
                id?: string | undefined;
                title: string | import("@openuidev/lang-core").SubComponentOf<{
                    text: string;
                    icon?: import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        category?: string | undefined;
                    }> | undefined;
                    size?: "lg" | "md" | "sm" | undefined;
                    variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
                }>;
                body?: string | undefined;
                bgColor?: "gray" | undefined;
                bgImageSrc?: string | undefined;
                bgImageAlt?: string | undefined;
            }>[];
            layout: "carousel" | "grid";
            responsive: boolean;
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
            gap?: string | number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            items: import("@openuidev/lang-core").SubComponentOf<{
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
                    alt: string;
                    src?: string | undefined;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    src: string;
                    alt?: string | undefined;
                    title: string;
                    subtitle?: string | undefined;
                    bold: boolean;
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
                    alt: string;
                    src?: string | undefined;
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
                    tags: string[];
                    size?: "lg" | "md" | "sm" | undefined;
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
            }>[];
            layout: "carousel" | "grid";
            responsive: boolean;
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
            gap?: string | number | undefined;
        }>)[];
    }>[];
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    children: (import("@openuidev/lang-core").SubComponentOf<{
        name: string;
        icon: import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            category?: string | undefined;
        }>;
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
        size?: "extra-small" | "large" | "medium" | "small" | undefined;
        shape?: "circle" | "square" | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        heading: string;
        description?: string | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        name: string;
        columns: {
            type: "date-single" | "number" | "select" | "text" | "url";
            key: string;
            header: string;
            width?: number | undefined;
            options?: {
                value: string;
                label: string;
            }[] | undefined;
        }[];
        data: {
            id: string;
            values: (string | number)[];
        }[];
    }> | import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        values: number[];
        variant?: "donut" | "pie" | undefined;
        appearance?: "circular" | "semiCircular" | undefined;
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
            id?: string | undefined;
            top: import("@openuidev/lang-core").SubComponentOf<{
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
            }> | import("@openuidev/lang-core").SubComponentOf<{
                variant: "number" | "text";
                value: string;
                subtext?: string | undefined;
                subtextVariant: "metric" | "number" | "text";
                size: "lg" | "md" | "sm" | "xs";
            }>;
            bottom?: import("@openuidev/lang-core").SubComponentOf<{
                value: string;
                subtext?: string | undefined;
                trend?: {
                    direction: "down" | "up";
                    value: number;
                } | undefined;
            }> | undefined;
        }>[];
        layout: "carousel" | "grid";
        responsive: boolean;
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
        gap?: string | number | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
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
        }>[];
        layout: "carousel" | "grid";
        responsive: boolean;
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
        gap?: string | number | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        variant: "error" | "info" | "neutral" | "success" | "warning";
        title: string;
        description: string;
        visible: import("@openuidev/lang-core").StateField<boolean | undefined>;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        language: string;
        codeString: string;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        images: {
            src: string;
            alt?: string | undefined;
            details?: string | undefined;
        }[];
    }> | import("@openuidev/lang-core").SubComponentOf<{
        orientation?: "horizontal" | "vertical" | undefined;
        decorative?: boolean | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        text: string;
        size?: "default" | "large" | "large-heavy" | "small" | "small-heavy" | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        buttons: import("@openuidev/lang-core").SubComponentOf<{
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
        }>[];
        direction?: "column" | "row" | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        alt: string;
        src?: string | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
            title: string;
            details: string;
        }>[];
    }> | import("@openuidev/lang-core").SubComponentOf<{
        textMarkdown: string;
        variant?: "card" | "clear" | "sunk" | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        title?: string | undefined;
        subtitle?: string | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
        title?: string | undefined;
        description?: string | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        src: string;
        alt?: string | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        series: {
            category: string;
            values: (number | null)[];
        }[];
        variant?: "grouped" | "stacked" | undefined;
        xLabel?: string | undefined;
        yLabel?: string | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        series: {
            category: string;
            values: (number | null)[];
        }[];
    }> | import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        values: number[];
    }> | import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        values: number[];
    }> | import("@openuidev/lang-core").SubComponentOf<{
        datasets: {
            name: string;
            points: {
                x: number;
                y: number;
                z?: number | undefined;
            }[];
        }[];
        xLabel?: string | undefined;
        yLabel?: string | undefined;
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
        columns: import("@openuidev/lang-core").SubComponentOf<{
            label: string;
            data: any;
            type?: "action" | "number" | "string" | undefined;
        }>[];
    }> | import("@openuidev/lang-core").SubComponentOf<{
        tags: string[];
        size?: "lg" | "md" | "sm" | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        name: string;
        buttons: import("@openuidev/lang-core").SubComponentOf<{
            buttons: import("@openuidev/lang-core").SubComponentOf<{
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
            }>[];
            direction?: "column" | "row" | undefined;
        }>;
        fields: import("@openuidev/lang-core").SubComponentOf<{
            label: string;
            input: import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                mode?: "range" | "single" | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<unknown>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                items: import("@openuidev/lang-core").SubComponentOf<{
                    label: string;
                    description: string;
                    value: string;
                }>[];
                defaultValue?: string | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<string | undefined>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                variant: "continuous" | "discrete";
                min: number;
                max: number;
                step?: number | undefined;
                defaultValue?: number[] | undefined;
                label?: string | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<number[] | undefined>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                placeholder?: string | undefined;
                type?: "email" | "number" | "password" | "text" | "url" | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<string | undefined>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                placeholder?: string | undefined;
                rows?: number | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<string | undefined>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                items: any[];
                placeholder?: string | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<string | undefined>;
                size?: "large" | "medium" | "small" | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                items: any[];
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<Record<string, boolean> | undefined>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                type: "multiple" | "single";
                items: import("@openuidev/lang-core").SubComponentOf<{
                    value: string;
                    label: string;
                    icon?: import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        category?: string | undefined;
                    }> | undefined;
                    disabled?: boolean | undefined;
                }>[];
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                defaultValue?: string | string[] | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                type: "multiple" | "single";
                items: import("@openuidev/lang-core").SubComponentOf<{
                    value: string;
                    title: string;
                    subtitle?: string | undefined;
                    topContent?: import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        category?: string | undefined;
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        alt: string;
                        src?: string | undefined;
                    }> | undefined;
                    disabled?: boolean | undefined;
                }>[];
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                defaultValue?: string | string[] | undefined;
            }>;
            hint?: string | undefined;
        }>[];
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
    }> | import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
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
        }>[];
        layout: "grid";
        responsive: boolean;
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
        gap?: string | number | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
            id?: string | undefined;
            title: string | import("@openuidev/lang-core").SubComponentOf<{
                text: string;
                icon?: import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    category?: string | undefined;
                }> | undefined;
                size?: "lg" | "md" | "sm" | undefined;
                variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
            }>;
            body?: string | undefined;
            bgColor?: "gray" | undefined;
            bgImageSrc?: string | undefined;
            bgImageAlt?: string | undefined;
        }>[];
        layout: "carousel" | "grid";
        responsive: boolean;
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
        gap?: string | number | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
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
                alt: string;
                src?: string | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                src: string;
                alt?: string | undefined;
                title: string;
                subtitle?: string | undefined;
                bold: boolean;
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
                alt: string;
                src?: string | undefined;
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
                tags: string[];
                size?: "lg" | "md" | "sm" | undefined;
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
        }>[];
        layout: "carousel" | "grid";
        responsive: boolean;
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
        gap?: string | number | undefined;
    }>)[][];
    variant?: "card" | "sunk" | undefined;
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    children: (import("@openuidev/lang-core").SubComponentOf<{
        name: string;
        icon: import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            category?: string | undefined;
        }>;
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
        size?: "extra-small" | "large" | "medium" | "small" | undefined;
        shape?: "circle" | "square" | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        heading: string;
        description?: string | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        name: string;
        columns: {
            type: "date-single" | "number" | "select" | "text" | "url";
            key: string;
            header: string;
            width?: number | undefined;
            options?: {
                value: string;
                label: string;
            }[] | undefined;
        }[];
        data: {
            id: string;
            values: (string | number)[];
        }[];
    }> | import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        values: number[];
        variant?: "donut" | "pie" | undefined;
        appearance?: "circular" | "semiCircular" | undefined;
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
            id?: string | undefined;
            top: import("@openuidev/lang-core").SubComponentOf<{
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
            }> | import("@openuidev/lang-core").SubComponentOf<{
                variant: "number" | "text";
                value: string;
                subtext?: string | undefined;
                subtextVariant: "metric" | "number" | "text";
                size: "lg" | "md" | "sm" | "xs";
            }>;
            bottom?: import("@openuidev/lang-core").SubComponentOf<{
                value: string;
                subtext?: string | undefined;
                trend?: {
                    direction: "down" | "up";
                    value: number;
                } | undefined;
            }> | undefined;
        }>[];
        layout: "carousel" | "grid";
        responsive: boolean;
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
        gap?: string | number | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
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
        }>[];
        layout: "carousel" | "grid";
        responsive: boolean;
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
        gap?: string | number | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        variant: "error" | "info" | "neutral" | "success" | "warning";
        title: string;
        description: string;
        visible: import("@openuidev/lang-core").StateField<boolean | undefined>;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        language: string;
        codeString: string;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        images: {
            src: string;
            alt?: string | undefined;
            details?: string | undefined;
        }[];
    }> | import("@openuidev/lang-core").SubComponentOf<{
        orientation?: "horizontal" | "vertical" | undefined;
        decorative?: boolean | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        text: string;
        size?: "default" | "large" | "large-heavy" | "small" | "small-heavy" | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        buttons: import("@openuidev/lang-core").SubComponentOf<{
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
        }>[];
        direction?: "column" | "row" | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        alt: string;
        src?: string | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
            title: string;
            details: string;
        }>[];
    }> | import("@openuidev/lang-core").SubComponentOf<{
        textMarkdown: string;
        variant?: "card" | "clear" | "sunk" | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        title?: string | undefined;
        subtitle?: string | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
        title?: string | undefined;
        description?: string | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        src: string;
        alt?: string | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        series: {
            category: string;
            values: (number | null)[];
        }[];
        variant?: "grouped" | "stacked" | undefined;
        xLabel?: string | undefined;
        yLabel?: string | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        series: {
            category: string;
            values: (number | null)[];
        }[];
    }> | import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        values: number[];
    }> | import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        values: number[];
    }> | import("@openuidev/lang-core").SubComponentOf<{
        datasets: {
            name: string;
            points: {
                x: number;
                y: number;
                z?: number | undefined;
            }[];
        }[];
        xLabel?: string | undefined;
        yLabel?: string | undefined;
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
        columns: import("@openuidev/lang-core").SubComponentOf<{
            label: string;
            data: any;
            type?: "action" | "number" | "string" | undefined;
        }>[];
    }> | import("@openuidev/lang-core").SubComponentOf<{
        tags: string[];
        size?: "lg" | "md" | "sm" | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        name: string;
        buttons: import("@openuidev/lang-core").SubComponentOf<{
            buttons: import("@openuidev/lang-core").SubComponentOf<{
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
            }>[];
            direction?: "column" | "row" | undefined;
        }>;
        fields: import("@openuidev/lang-core").SubComponentOf<{
            label: string;
            input: import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                mode?: "range" | "single" | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<unknown>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                items: import("@openuidev/lang-core").SubComponentOf<{
                    label: string;
                    description: string;
                    value: string;
                }>[];
                defaultValue?: string | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<string | undefined>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                variant: "continuous" | "discrete";
                min: number;
                max: number;
                step?: number | undefined;
                defaultValue?: number[] | undefined;
                label?: string | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<number[] | undefined>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                placeholder?: string | undefined;
                type?: "email" | "number" | "password" | "text" | "url" | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<string | undefined>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                placeholder?: string | undefined;
                rows?: number | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<string | undefined>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                items: any[];
                placeholder?: string | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<string | undefined>;
                size?: "large" | "medium" | "small" | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                items: any[];
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<Record<string, boolean> | undefined>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                type: "multiple" | "single";
                items: import("@openuidev/lang-core").SubComponentOf<{
                    value: string;
                    label: string;
                    icon?: import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        category?: string | undefined;
                    }> | undefined;
                    disabled?: boolean | undefined;
                }>[];
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                defaultValue?: string | string[] | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                type: "multiple" | "single";
                items: import("@openuidev/lang-core").SubComponentOf<{
                    value: string;
                    title: string;
                    subtitle?: string | undefined;
                    topContent?: import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        category?: string | undefined;
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        alt: string;
                        src?: string | undefined;
                    }> | undefined;
                    disabled?: boolean | undefined;
                }>[];
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                defaultValue?: string | string[] | undefined;
            }>;
            hint?: string | undefined;
        }>[];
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
    }> | import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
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
        }>[];
        layout: "grid";
        responsive: boolean;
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
        gap?: string | number | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
            id?: string | undefined;
            title: string | import("@openuidev/lang-core").SubComponentOf<{
                text: string;
                icon?: import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    category?: string | undefined;
                }> | undefined;
                size?: "lg" | "md" | "sm" | undefined;
                variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
            }>;
            body?: string | undefined;
            bgColor?: "gray" | undefined;
            bgImageSrc?: string | undefined;
            bgImageAlt?: string | undefined;
        }>[];
        layout: "carousel" | "grid";
        responsive: boolean;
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
        gap?: string | number | undefined;
    }> | import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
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
                alt: string;
                src?: string | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                src: string;
                alt?: string | undefined;
                title: string;
                subtitle?: string | undefined;
                bold: boolean;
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
                alt: string;
                src?: string | undefined;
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
                tags: string[];
                size?: "lg" | "md" | "sm" | undefined;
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
        }>[];
        layout: "carousel" | "grid";
        responsive: boolean;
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
        gap?: string | number | undefined;
    }>)[][];
    variant?: "card" | "sunk" | undefined;
}>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
    direction?: "column" | "row" | undefined;
    gap?: "2xl" | "l" | "m" | "none" | "s" | "xl" | "xs" | undefined;
    align?: "baseline" | "center" | "end" | "start" | "stretch" | undefined;
    justify?: "around" | "between" | "center" | "end" | "evenly" | "start" | undefined;
    wrap?: boolean | undefined;
    children: any[];
}>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
    direction?: "column" | "row" | undefined;
    gap?: "2xl" | "l" | "m" | "none" | "s" | "xl" | "xs" | undefined;
    align?: "baseline" | "center" | "end" | "start" | "stretch" | undefined;
    justify?: "around" | "between" | "center" | "end" | "evenly" | "start" | undefined;
    wrap?: boolean | undefined;
    children: any[];
}>, unknown>>]>;
export declare const CardSchema: z.ZodObject<{
    direction: z.ZodOptional<z.ZodEnum<{
        column: "column";
        row: "row";
    }>>;
    gap: z.ZodOptional<z.ZodEnum<{
        "2xl": "2xl";
        l: "l";
        m: "m";
        none: "none";
        s: "s";
        xl: "xl";
        xs: "xs";
    }>>;
    align: z.ZodOptional<z.ZodEnum<{
        baseline: "baseline";
        center: "center";
        end: "end";
        start: "start";
        stretch: "stretch";
    }>>;
    justify: z.ZodOptional<z.ZodEnum<{
        around: "around";
        between: "between";
        center: "center";
        end: "end";
        evenly: "evenly";
        start: "start";
    }>>;
    wrap: z.ZodOptional<z.ZodBoolean>;
    children: z.ZodArray<z.ZodUnion<readonly [z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        text: string;
        size?: "default" | "large" | "large-heavy" | "small" | "small-heavy" | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        text: string;
        size?: "default" | "large" | "large-heavy" | "small" | "small-heavy" | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        textMarkdown: string;
        variant?: "card" | "clear" | "sunk" | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        textMarkdown: string;
        variant?: "card" | "clear" | "sunk" | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        title?: string | undefined;
        subtitle?: string | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        title?: string | undefined;
        subtitle?: string | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        variant: "error" | "info" | "neutral" | "success" | "warning";
        title: string;
        description: string;
        visible: import("@openuidev/lang-core").StateField<boolean | undefined>;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        variant: "error" | "info" | "neutral" | "success" | "warning";
        title: string;
        description: string;
        visible: import("@openuidev/lang-core").StateField<boolean | undefined>;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
        title?: string | undefined;
        description?: string | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
        title?: string | undefined;
        description?: string | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        language: string;
        codeString: string;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        language: string;
        codeString: string;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        alt: string;
        src?: string | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        alt: string;
        src?: string | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        src: string;
        alt?: string | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        src: string;
        alt?: string | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        images: {
            src: string;
            alt?: string | undefined;
            details?: string | undefined;
        }[];
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        images: {
            src: string;
            alt?: string | undefined;
            details?: string | undefined;
        }[];
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        orientation?: "horizontal" | "vertical" | undefined;
        decorative?: boolean | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        orientation?: "horizontal" | "vertical" | undefined;
        decorative?: boolean | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        series: {
            category: string;
            values: (number | null)[];
        }[];
        variant?: "grouped" | "stacked" | undefined;
        xLabel?: string | undefined;
        yLabel?: string | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        series: {
            category: string;
            values: (number | null)[];
        }[];
        variant?: "grouped" | "stacked" | undefined;
        xLabel?: string | undefined;
        yLabel?: string | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        series: {
            category: string;
            values: (number | null)[];
        }[];
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        series: {
            category: string;
            values: (number | null)[];
        }[];
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        values: number[];
        variant?: "donut" | "pie" | undefined;
        appearance?: "circular" | "semiCircular" | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        values: number[];
        variant?: "donut" | "pie" | undefined;
        appearance?: "circular" | "semiCircular" | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        values: number[];
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        values: number[];
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        values: number[];
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        labels: string[];
        values: number[];
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        datasets: {
            name: string;
            points: {
                x: number;
                y: number;
                z?: number | undefined;
            }[];
        }[];
        xLabel?: string | undefined;
        yLabel?: string | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        datasets: {
            name: string;
            points: {
                x: number;
                y: number;
                z?: number | undefined;
            }[];
        }[];
        xLabel?: string | undefined;
        yLabel?: string | undefined;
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
        columns: import("@openuidev/lang-core").SubComponentOf<{
            label: string;
            data: any;
            type?: "action" | "number" | "string" | undefined;
        }>[];
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        columns: import("@openuidev/lang-core").SubComponentOf<{
            label: string;
            data: any;
            type?: "action" | "number" | "string" | undefined;
        }>[];
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        tags: string[];
        size?: "lg" | "md" | "sm" | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        tags: string[];
        size?: "lg" | "md" | "sm" | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        name: string;
        buttons: import("@openuidev/lang-core").SubComponentOf<{
            buttons: import("@openuidev/lang-core").SubComponentOf<{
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
            }>[];
            direction?: "column" | "row" | undefined;
        }>;
        fields: import("@openuidev/lang-core").SubComponentOf<{
            label: string;
            input: import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                mode?: "range" | "single" | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<unknown>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                items: import("@openuidev/lang-core").SubComponentOf<{
                    label: string;
                    description: string;
                    value: string;
                }>[];
                defaultValue?: string | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<string | undefined>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                variant: "continuous" | "discrete";
                min: number;
                max: number;
                step?: number | undefined;
                defaultValue?: number[] | undefined;
                label?: string | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<number[] | undefined>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                placeholder?: string | undefined;
                type?: "email" | "number" | "password" | "text" | "url" | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<string | undefined>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                placeholder?: string | undefined;
                rows?: number | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<string | undefined>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                items: any[];
                placeholder?: string | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<string | undefined>;
                size?: "large" | "medium" | "small" | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                items: any[];
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<Record<string, boolean> | undefined>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                type: "multiple" | "single";
                items: import("@openuidev/lang-core").SubComponentOf<{
                    value: string;
                    label: string;
                    icon?: import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        category?: string | undefined;
                    }> | undefined;
                    disabled?: boolean | undefined;
                }>[];
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                defaultValue?: string | string[] | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                type: "multiple" | "single";
                items: import("@openuidev/lang-core").SubComponentOf<{
                    value: string;
                    title: string;
                    subtitle?: string | undefined;
                    topContent?: import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        category?: string | undefined;
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        alt: string;
                        src?: string | undefined;
                    }> | undefined;
                    disabled?: boolean | undefined;
                }>[];
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                defaultValue?: string | string[] | undefined;
            }>;
            hint?: string | undefined;
        }>[];
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        name: string;
        buttons: import("@openuidev/lang-core").SubComponentOf<{
            buttons: import("@openuidev/lang-core").SubComponentOf<{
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
            }>[];
            direction?: "column" | "row" | undefined;
        }>;
        fields: import("@openuidev/lang-core").SubComponentOf<{
            label: string;
            input: import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                mode?: "range" | "single" | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<unknown>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                items: import("@openuidev/lang-core").SubComponentOf<{
                    label: string;
                    description: string;
                    value: string;
                }>[];
                defaultValue?: string | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<string | undefined>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                variant: "continuous" | "discrete";
                min: number;
                max: number;
                step?: number | undefined;
                defaultValue?: number[] | undefined;
                label?: string | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<number[] | undefined>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                placeholder?: string | undefined;
                type?: "email" | "number" | "password" | "text" | "url" | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<string | undefined>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                placeholder?: string | undefined;
                rows?: number | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<string | undefined>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                items: any[];
                placeholder?: string | undefined;
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<string | undefined>;
                size?: "large" | "medium" | "small" | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                items: any[];
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                value: import("@openuidev/lang-core").StateField<Record<string, boolean> | undefined>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                type: "multiple" | "single";
                items: import("@openuidev/lang-core").SubComponentOf<{
                    value: string;
                    label: string;
                    icon?: import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        category?: string | undefined;
                    }> | undefined;
                    disabled?: boolean | undefined;
                }>[];
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                defaultValue?: string | string[] | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                type: "multiple" | "single";
                items: import("@openuidev/lang-core").SubComponentOf<{
                    value: string;
                    title: string;
                    subtitle?: string | undefined;
                    topContent?: import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        category?: string | undefined;
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        alt: string;
                        src?: string | undefined;
                    }> | undefined;
                    disabled?: boolean | undefined;
                }>[];
                rules?: {
                    required?: boolean | undefined;
                    email?: boolean | undefined;
                    url?: boolean | undefined;
                    numeric?: boolean | undefined;
                    min?: number | undefined;
                    max?: number | undefined;
                    minLength?: number | undefined;
                    maxLength?: number | undefined;
                    pattern?: string | undefined;
                } | undefined;
                defaultValue?: string | string[] | undefined;
            }>;
            hint?: string | undefined;
        }>[];
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        buttons: import("@openuidev/lang-core").SubComponentOf<{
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
        }>[];
        direction?: "column" | "row" | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        buttons: import("@openuidev/lang-core").SubComponentOf<{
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
        }>[];
        direction?: "column" | "row" | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        name: string;
        icon: import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            category?: string | undefined;
        }>;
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
        size?: "extra-small" | "large" | "medium" | "small" | undefined;
        shape?: "circle" | "square" | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        name: string;
        icon: import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            category?: string | undefined;
        }>;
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
        size?: "extra-small" | "large" | "medium" | "small" | undefined;
        shape?: "circle" | "square" | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
            title: string;
            details: string;
        }>[];
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
            title: string;
            details: string;
        }>[];
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        heading: string;
        description?: string | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        heading: string;
        description?: string | undefined;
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
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        name: string;
        columns: {
            type: "date-single" | "number" | "select" | "text" | "url";
            key: string;
            header: string;
            width?: number | undefined;
            options?: {
                value: string;
                label: string;
            }[] | undefined;
        }[];
        data: {
            id: string;
            values: (string | number)[];
        }[];
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        name: string;
        columns: {
            type: "date-single" | "number" | "select" | "text" | "url";
            key: string;
            header: string;
            width?: number | undefined;
            options?: {
                value: string;
                label: string;
            }[] | undefined;
        }[];
        data: {
            id: string;
            values: (string | number)[];
        }[];
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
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
        }>[];
        layout: "grid";
        responsive: boolean;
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
        gap?: string | number | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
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
        }>[];
        layout: "grid";
        responsive: boolean;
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
        gap?: string | number | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
            id?: string | undefined;
            top: import("@openuidev/lang-core").SubComponentOf<{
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
            }> | import("@openuidev/lang-core").SubComponentOf<{
                variant: "number" | "text";
                value: string;
                subtext?: string | undefined;
                subtextVariant: "metric" | "number" | "text";
                size: "lg" | "md" | "sm" | "xs";
            }>;
            bottom?: import("@openuidev/lang-core").SubComponentOf<{
                value: string;
                subtext?: string | undefined;
                trend?: {
                    direction: "down" | "up";
                    value: number;
                } | undefined;
            }> | undefined;
        }>[];
        layout: "carousel" | "grid";
        responsive: boolean;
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
        gap?: string | number | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
            id?: string | undefined;
            top: import("@openuidev/lang-core").SubComponentOf<{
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
            }> | import("@openuidev/lang-core").SubComponentOf<{
                variant: "number" | "text";
                value: string;
                subtext?: string | undefined;
                subtextVariant: "metric" | "number" | "text";
                size: "lg" | "md" | "sm" | "xs";
            }>;
            bottom?: import("@openuidev/lang-core").SubComponentOf<{
                value: string;
                subtext?: string | undefined;
                trend?: {
                    direction: "down" | "up";
                    value: number;
                } | undefined;
            }> | undefined;
        }>[];
        layout: "carousel" | "grid";
        responsive: boolean;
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
        gap?: string | number | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
            id?: string | undefined;
            title: string | import("@openuidev/lang-core").SubComponentOf<{
                text: string;
                icon?: import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    category?: string | undefined;
                }> | undefined;
                size?: "lg" | "md" | "sm" | undefined;
                variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
            }>;
            body?: string | undefined;
            bgColor?: "gray" | undefined;
            bgImageSrc?: string | undefined;
            bgImageAlt?: string | undefined;
        }>[];
        layout: "carousel" | "grid";
        responsive: boolean;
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
        gap?: string | number | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
            id?: string | undefined;
            title: string | import("@openuidev/lang-core").SubComponentOf<{
                text: string;
                icon?: import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    category?: string | undefined;
                }> | undefined;
                size?: "lg" | "md" | "sm" | undefined;
                variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
            }>;
            body?: string | undefined;
            bgColor?: "gray" | undefined;
            bgImageSrc?: string | undefined;
            bgImageAlt?: string | undefined;
        }>[];
        layout: "carousel" | "grid";
        responsive: boolean;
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
        gap?: string | number | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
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
                alt: string;
                src?: string | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                src: string;
                alt?: string | undefined;
                title: string;
                subtitle?: string | undefined;
                bold: boolean;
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
                alt: string;
                src?: string | undefined;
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
                tags: string[];
                size?: "lg" | "md" | "sm" | undefined;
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
        }>[];
        layout: "carousel" | "grid";
        responsive: boolean;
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
        gap?: string | number | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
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
                alt: string;
                src?: string | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                src: string;
                alt?: string | undefined;
                title: string;
                subtitle?: string | undefined;
                bold: boolean;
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
                alt: string;
                src?: string | undefined;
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
                tags: string[];
                size?: "lg" | "md" | "sm" | undefined;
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
        }>[];
        layout: "carousel" | "grid";
        responsive: boolean;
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
        gap?: string | number | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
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
        }>[];
        layout: "carousel" | "grid";
        responsive: boolean;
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
        gap?: string | number | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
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
        }>[];
        layout: "carousel" | "grid";
        responsive: boolean;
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
        gap?: string | number | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
            value: string;
            trigger: string;
            content: (import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                icon: import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    category?: string | undefined;
                }>;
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
                size?: "extra-small" | "large" | "medium" | "small" | undefined;
                shape?: "circle" | "square" | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                heading: string;
                description?: string | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                columns: {
                    type: "date-single" | "number" | "select" | "text" | "url";
                    key: string;
                    header: string;
                    width?: number | undefined;
                    options?: {
                        value: string;
                        label: string;
                    }[] | undefined;
                }[];
                data: {
                    id: string;
                    values: (string | number)[];
                }[];
            }> | import("@openuidev/lang-core").SubComponentOf<{
                labels: string[];
                values: number[];
                variant?: "donut" | "pie" | undefined;
                appearance?: "circular" | "semiCircular" | undefined;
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
                    id?: string | undefined;
                    top: import("@openuidev/lang-core").SubComponentOf<{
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
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        variant: "number" | "text";
                        value: string;
                        subtext?: string | undefined;
                        subtextVariant: "metric" | "number" | "text";
                        size: "lg" | "md" | "sm" | "xs";
                    }>;
                    bottom?: import("@openuidev/lang-core").SubComponentOf<{
                        value: string;
                        subtext?: string | undefined;
                        trend?: {
                            direction: "down" | "up";
                            value: number;
                        } | undefined;
                    }> | undefined;
                }>[];
                layout: "carousel" | "grid";
                responsive: boolean;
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
                gap?: string | number | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                items: import("@openuidev/lang-core").SubComponentOf<{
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
                }>[];
                layout: "carousel" | "grid";
                responsive: boolean;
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
                gap?: string | number | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                variant: "error" | "info" | "neutral" | "success" | "warning";
                title: string;
                description: string;
                visible: import("@openuidev/lang-core").StateField<boolean | undefined>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                language: string;
                codeString: string;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                images: {
                    src: string;
                    alt?: string | undefined;
                    details?: string | undefined;
                }[];
            }> | import("@openuidev/lang-core").SubComponentOf<{
                orientation?: "horizontal" | "vertical" | undefined;
                decorative?: boolean | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                text: string;
                size?: "default" | "large" | "large-heavy" | "small" | "small-heavy" | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                buttons: import("@openuidev/lang-core").SubComponentOf<{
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
                }>[];
                direction?: "column" | "row" | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                alt: string;
                src?: string | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                items: import("@openuidev/lang-core").SubComponentOf<{
                    title: string;
                    details: string;
                }>[];
            }> | import("@openuidev/lang-core").SubComponentOf<{
                textMarkdown: string;
                variant?: "card" | "clear" | "sunk" | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                title?: string | undefined;
                subtitle?: string | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
                title?: string | undefined;
                description?: string | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                src: string;
                alt?: string | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                labels: string[];
                series: {
                    category: string;
                    values: (number | null)[];
                }[];
                variant?: "grouped" | "stacked" | undefined;
                xLabel?: string | undefined;
                yLabel?: string | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                labels: string[];
                series: {
                    category: string;
                    values: (number | null)[];
                }[];
            }> | import("@openuidev/lang-core").SubComponentOf<{
                labels: string[];
                values: number[];
            }> | import("@openuidev/lang-core").SubComponentOf<{
                labels: string[];
                values: number[];
            }> | import("@openuidev/lang-core").SubComponentOf<{
                datasets: {
                    name: string;
                    points: {
                        x: number;
                        y: number;
                        z?: number | undefined;
                    }[];
                }[];
                xLabel?: string | undefined;
                yLabel?: string | undefined;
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
                columns: import("@openuidev/lang-core").SubComponentOf<{
                    label: string;
                    data: any;
                    type?: "action" | "number" | "string" | undefined;
                }>[];
            }> | import("@openuidev/lang-core").SubComponentOf<{
                tags: string[];
                size?: "lg" | "md" | "sm" | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                buttons: import("@openuidev/lang-core").SubComponentOf<{
                    buttons: import("@openuidev/lang-core").SubComponentOf<{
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
                    }>[];
                    direction?: "column" | "row" | undefined;
                }>;
                fields: import("@openuidev/lang-core").SubComponentOf<{
                    label: string;
                    input: import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        mode?: "range" | "single" | undefined;
                        rules?: {
                            required?: boolean | undefined;
                            email?: boolean | undefined;
                            url?: boolean | undefined;
                            numeric?: boolean | undefined;
                            min?: number | undefined;
                            max?: number | undefined;
                            minLength?: number | undefined;
                            maxLength?: number | undefined;
                            pattern?: string | undefined;
                        } | undefined;
                        value: import("@openuidev/lang-core").StateField<unknown>;
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        items: import("@openuidev/lang-core").SubComponentOf<{
                            label: string;
                            description: string;
                            value: string;
                        }>[];
                        defaultValue?: string | undefined;
                        rules?: {
                            required?: boolean | undefined;
                            email?: boolean | undefined;
                            url?: boolean | undefined;
                            numeric?: boolean | undefined;
                            min?: number | undefined;
                            max?: number | undefined;
                            minLength?: number | undefined;
                            maxLength?: number | undefined;
                            pattern?: string | undefined;
                        } | undefined;
                        value: import("@openuidev/lang-core").StateField<string | undefined>;
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        variant: "continuous" | "discrete";
                        min: number;
                        max: number;
                        step?: number | undefined;
                        defaultValue?: number[] | undefined;
                        label?: string | undefined;
                        rules?: {
                            required?: boolean | undefined;
                            email?: boolean | undefined;
                            url?: boolean | undefined;
                            numeric?: boolean | undefined;
                            min?: number | undefined;
                            max?: number | undefined;
                            minLength?: number | undefined;
                            maxLength?: number | undefined;
                            pattern?: string | undefined;
                        } | undefined;
                        value: import("@openuidev/lang-core").StateField<number[] | undefined>;
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        placeholder?: string | undefined;
                        type?: "email" | "number" | "password" | "text" | "url" | undefined;
                        rules?: {
                            required?: boolean | undefined;
                            email?: boolean | undefined;
                            url?: boolean | undefined;
                            numeric?: boolean | undefined;
                            min?: number | undefined;
                            max?: number | undefined;
                            minLength?: number | undefined;
                            maxLength?: number | undefined;
                            pattern?: string | undefined;
                        } | undefined;
                        value: import("@openuidev/lang-core").StateField<string | undefined>;
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        placeholder?: string | undefined;
                        rows?: number | undefined;
                        rules?: {
                            required?: boolean | undefined;
                            email?: boolean | undefined;
                            url?: boolean | undefined;
                            numeric?: boolean | undefined;
                            min?: number | undefined;
                            max?: number | undefined;
                            minLength?: number | undefined;
                            maxLength?: number | undefined;
                            pattern?: string | undefined;
                        } | undefined;
                        value: import("@openuidev/lang-core").StateField<string | undefined>;
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        items: any[];
                        placeholder?: string | undefined;
                        rules?: {
                            required?: boolean | undefined;
                            email?: boolean | undefined;
                            url?: boolean | undefined;
                            numeric?: boolean | undefined;
                            min?: number | undefined;
                            max?: number | undefined;
                            minLength?: number | undefined;
                            maxLength?: number | undefined;
                            pattern?: string | undefined;
                        } | undefined;
                        value: import("@openuidev/lang-core").StateField<string | undefined>;
                        size?: "large" | "medium" | "small" | undefined;
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        items: any[];
                        rules?: {
                            required?: boolean | undefined;
                            email?: boolean | undefined;
                            url?: boolean | undefined;
                            numeric?: boolean | undefined;
                            min?: number | undefined;
                            max?: number | undefined;
                            minLength?: number | undefined;
                            maxLength?: number | undefined;
                            pattern?: string | undefined;
                        } | undefined;
                        value: import("@openuidev/lang-core").StateField<Record<string, boolean> | undefined>;
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        type: "multiple" | "single";
                        items: import("@openuidev/lang-core").SubComponentOf<{
                            value: string;
                            label: string;
                            icon?: import("@openuidev/lang-core").SubComponentOf<{
                                name: string;
                                category?: string | undefined;
                            }> | undefined;
                            disabled?: boolean | undefined;
                        }>[];
                        rules?: {
                            required?: boolean | undefined;
                            email?: boolean | undefined;
                            url?: boolean | undefined;
                            numeric?: boolean | undefined;
                            min?: number | undefined;
                            max?: number | undefined;
                            minLength?: number | undefined;
                            maxLength?: number | undefined;
                            pattern?: string | undefined;
                        } | undefined;
                        defaultValue?: string | string[] | undefined;
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        type: "multiple" | "single";
                        items: import("@openuidev/lang-core").SubComponentOf<{
                            value: string;
                            title: string;
                            subtitle?: string | undefined;
                            topContent?: import("@openuidev/lang-core").SubComponentOf<{
                                name: string;
                                category?: string | undefined;
                            }> | import("@openuidev/lang-core").SubComponentOf<{
                                alt: string;
                                src?: string | undefined;
                            }> | undefined;
                            disabled?: boolean | undefined;
                        }>[];
                        rules?: {
                            required?: boolean | undefined;
                            email?: boolean | undefined;
                            url?: boolean | undefined;
                            numeric?: boolean | undefined;
                            min?: number | undefined;
                            max?: number | undefined;
                            minLength?: number | undefined;
                            maxLength?: number | undefined;
                            pattern?: string | undefined;
                        } | undefined;
                        defaultValue?: string | string[] | undefined;
                    }>;
                    hint?: string | undefined;
                }>[];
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
            }> | import("@openuidev/lang-core").SubComponentOf<{
                items: import("@openuidev/lang-core").SubComponentOf<{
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
                }>[];
                layout: "grid";
                responsive: boolean;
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
                gap?: string | number | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                items: import("@openuidev/lang-core").SubComponentOf<{
                    id?: string | undefined;
                    title: string | import("@openuidev/lang-core").SubComponentOf<{
                        text: string;
                        icon?: import("@openuidev/lang-core").SubComponentOf<{
                            name: string;
                            category?: string | undefined;
                        }> | undefined;
                        size?: "lg" | "md" | "sm" | undefined;
                        variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
                    }>;
                    body?: string | undefined;
                    bgColor?: "gray" | undefined;
                    bgImageSrc?: string | undefined;
                    bgImageAlt?: string | undefined;
                }>[];
                layout: "carousel" | "grid";
                responsive: boolean;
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
                gap?: string | number | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                items: import("@openuidev/lang-core").SubComponentOf<{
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
                        alt: string;
                        src?: string | undefined;
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        src: string;
                        alt?: string | undefined;
                        title: string;
                        subtitle?: string | undefined;
                        bold: boolean;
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
                        alt: string;
                        src?: string | undefined;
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
                        tags: string[];
                        size?: "lg" | "md" | "sm" | undefined;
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
                }>[];
                layout: "carousel" | "grid";
                responsive: boolean;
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
                gap?: string | number | undefined;
            }>)[];
        }>[];
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        items: import("@openuidev/lang-core").SubComponentOf<{
            value: string;
            trigger: string;
            content: (import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                icon: import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    category?: string | undefined;
                }>;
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
                size?: "extra-small" | "large" | "medium" | "small" | undefined;
                shape?: "circle" | "square" | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                heading: string;
                description?: string | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                columns: {
                    type: "date-single" | "number" | "select" | "text" | "url";
                    key: string;
                    header: string;
                    width?: number | undefined;
                    options?: {
                        value: string;
                        label: string;
                    }[] | undefined;
                }[];
                data: {
                    id: string;
                    values: (string | number)[];
                }[];
            }> | import("@openuidev/lang-core").SubComponentOf<{
                labels: string[];
                values: number[];
                variant?: "donut" | "pie" | undefined;
                appearance?: "circular" | "semiCircular" | undefined;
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
                    id?: string | undefined;
                    top: import("@openuidev/lang-core").SubComponentOf<{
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
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        variant: "number" | "text";
                        value: string;
                        subtext?: string | undefined;
                        subtextVariant: "metric" | "number" | "text";
                        size: "lg" | "md" | "sm" | "xs";
                    }>;
                    bottom?: import("@openuidev/lang-core").SubComponentOf<{
                        value: string;
                        subtext?: string | undefined;
                        trend?: {
                            direction: "down" | "up";
                            value: number;
                        } | undefined;
                    }> | undefined;
                }>[];
                layout: "carousel" | "grid";
                responsive: boolean;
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
                gap?: string | number | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                items: import("@openuidev/lang-core").SubComponentOf<{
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
                }>[];
                layout: "carousel" | "grid";
                responsive: boolean;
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
                gap?: string | number | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                variant: "error" | "info" | "neutral" | "success" | "warning";
                title: string;
                description: string;
                visible: import("@openuidev/lang-core").StateField<boolean | undefined>;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                language: string;
                codeString: string;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                images: {
                    src: string;
                    alt?: string | undefined;
                    details?: string | undefined;
                }[];
            }> | import("@openuidev/lang-core").SubComponentOf<{
                orientation?: "horizontal" | "vertical" | undefined;
                decorative?: boolean | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                text: string;
                size?: "default" | "large" | "large-heavy" | "small" | "small-heavy" | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                buttons: import("@openuidev/lang-core").SubComponentOf<{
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
                }>[];
                direction?: "column" | "row" | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                alt: string;
                src?: string | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                items: import("@openuidev/lang-core").SubComponentOf<{
                    title: string;
                    details: string;
                }>[];
            }> | import("@openuidev/lang-core").SubComponentOf<{
                textMarkdown: string;
                variant?: "card" | "clear" | "sunk" | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                title?: string | undefined;
                subtitle?: string | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
                title?: string | undefined;
                description?: string | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                src: string;
                alt?: string | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                labels: string[];
                series: {
                    category: string;
                    values: (number | null)[];
                }[];
                variant?: "grouped" | "stacked" | undefined;
                xLabel?: string | undefined;
                yLabel?: string | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                labels: string[];
                series: {
                    category: string;
                    values: (number | null)[];
                }[];
            }> | import("@openuidev/lang-core").SubComponentOf<{
                labels: string[];
                values: number[];
            }> | import("@openuidev/lang-core").SubComponentOf<{
                labels: string[];
                values: number[];
            }> | import("@openuidev/lang-core").SubComponentOf<{
                datasets: {
                    name: string;
                    points: {
                        x: number;
                        y: number;
                        z?: number | undefined;
                    }[];
                }[];
                xLabel?: string | undefined;
                yLabel?: string | undefined;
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
                columns: import("@openuidev/lang-core").SubComponentOf<{
                    label: string;
                    data: any;
                    type?: "action" | "number" | "string" | undefined;
                }>[];
            }> | import("@openuidev/lang-core").SubComponentOf<{
                tags: string[];
                size?: "lg" | "md" | "sm" | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                buttons: import("@openuidev/lang-core").SubComponentOf<{
                    buttons: import("@openuidev/lang-core").SubComponentOf<{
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
                    }>[];
                    direction?: "column" | "row" | undefined;
                }>;
                fields: import("@openuidev/lang-core").SubComponentOf<{
                    label: string;
                    input: import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        mode?: "range" | "single" | undefined;
                        rules?: {
                            required?: boolean | undefined;
                            email?: boolean | undefined;
                            url?: boolean | undefined;
                            numeric?: boolean | undefined;
                            min?: number | undefined;
                            max?: number | undefined;
                            minLength?: number | undefined;
                            maxLength?: number | undefined;
                            pattern?: string | undefined;
                        } | undefined;
                        value: import("@openuidev/lang-core").StateField<unknown>;
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        items: import("@openuidev/lang-core").SubComponentOf<{
                            label: string;
                            description: string;
                            value: string;
                        }>[];
                        defaultValue?: string | undefined;
                        rules?: {
                            required?: boolean | undefined;
                            email?: boolean | undefined;
                            url?: boolean | undefined;
                            numeric?: boolean | undefined;
                            min?: number | undefined;
                            max?: number | undefined;
                            minLength?: number | undefined;
                            maxLength?: number | undefined;
                            pattern?: string | undefined;
                        } | undefined;
                        value: import("@openuidev/lang-core").StateField<string | undefined>;
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        variant: "continuous" | "discrete";
                        min: number;
                        max: number;
                        step?: number | undefined;
                        defaultValue?: number[] | undefined;
                        label?: string | undefined;
                        rules?: {
                            required?: boolean | undefined;
                            email?: boolean | undefined;
                            url?: boolean | undefined;
                            numeric?: boolean | undefined;
                            min?: number | undefined;
                            max?: number | undefined;
                            minLength?: number | undefined;
                            maxLength?: number | undefined;
                            pattern?: string | undefined;
                        } | undefined;
                        value: import("@openuidev/lang-core").StateField<number[] | undefined>;
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        placeholder?: string | undefined;
                        type?: "email" | "number" | "password" | "text" | "url" | undefined;
                        rules?: {
                            required?: boolean | undefined;
                            email?: boolean | undefined;
                            url?: boolean | undefined;
                            numeric?: boolean | undefined;
                            min?: number | undefined;
                            max?: number | undefined;
                            minLength?: number | undefined;
                            maxLength?: number | undefined;
                            pattern?: string | undefined;
                        } | undefined;
                        value: import("@openuidev/lang-core").StateField<string | undefined>;
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        placeholder?: string | undefined;
                        rows?: number | undefined;
                        rules?: {
                            required?: boolean | undefined;
                            email?: boolean | undefined;
                            url?: boolean | undefined;
                            numeric?: boolean | undefined;
                            min?: number | undefined;
                            max?: number | undefined;
                            minLength?: number | undefined;
                            maxLength?: number | undefined;
                            pattern?: string | undefined;
                        } | undefined;
                        value: import("@openuidev/lang-core").StateField<string | undefined>;
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        items: any[];
                        placeholder?: string | undefined;
                        rules?: {
                            required?: boolean | undefined;
                            email?: boolean | undefined;
                            url?: boolean | undefined;
                            numeric?: boolean | undefined;
                            min?: number | undefined;
                            max?: number | undefined;
                            minLength?: number | undefined;
                            maxLength?: number | undefined;
                            pattern?: string | undefined;
                        } | undefined;
                        value: import("@openuidev/lang-core").StateField<string | undefined>;
                        size?: "large" | "medium" | "small" | undefined;
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        items: any[];
                        rules?: {
                            required?: boolean | undefined;
                            email?: boolean | undefined;
                            url?: boolean | undefined;
                            numeric?: boolean | undefined;
                            min?: number | undefined;
                            max?: number | undefined;
                            minLength?: number | undefined;
                            maxLength?: number | undefined;
                            pattern?: string | undefined;
                        } | undefined;
                        value: import("@openuidev/lang-core").StateField<Record<string, boolean> | undefined>;
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        type: "multiple" | "single";
                        items: import("@openuidev/lang-core").SubComponentOf<{
                            value: string;
                            label: string;
                            icon?: import("@openuidev/lang-core").SubComponentOf<{
                                name: string;
                                category?: string | undefined;
                            }> | undefined;
                            disabled?: boolean | undefined;
                        }>[];
                        rules?: {
                            required?: boolean | undefined;
                            email?: boolean | undefined;
                            url?: boolean | undefined;
                            numeric?: boolean | undefined;
                            min?: number | undefined;
                            max?: number | undefined;
                            minLength?: number | undefined;
                            maxLength?: number | undefined;
                            pattern?: string | undefined;
                        } | undefined;
                        defaultValue?: string | string[] | undefined;
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        type: "multiple" | "single";
                        items: import("@openuidev/lang-core").SubComponentOf<{
                            value: string;
                            title: string;
                            subtitle?: string | undefined;
                            topContent?: import("@openuidev/lang-core").SubComponentOf<{
                                name: string;
                                category?: string | undefined;
                            }> | import("@openuidev/lang-core").SubComponentOf<{
                                alt: string;
                                src?: string | undefined;
                            }> | undefined;
                            disabled?: boolean | undefined;
                        }>[];
                        rules?: {
                            required?: boolean | undefined;
                            email?: boolean | undefined;
                            url?: boolean | undefined;
                            numeric?: boolean | undefined;
                            min?: number | undefined;
                            max?: number | undefined;
                            minLength?: number | undefined;
                            maxLength?: number | undefined;
                            pattern?: string | undefined;
                        } | undefined;
                        defaultValue?: string | string[] | undefined;
                    }>;
                    hint?: string | undefined;
                }>[];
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
            }> | import("@openuidev/lang-core").SubComponentOf<{
                items: import("@openuidev/lang-core").SubComponentOf<{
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
                }>[];
                layout: "grid";
                responsive: boolean;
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
                gap?: string | number | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                items: import("@openuidev/lang-core").SubComponentOf<{
                    id?: string | undefined;
                    title: string | import("@openuidev/lang-core").SubComponentOf<{
                        text: string;
                        icon?: import("@openuidev/lang-core").SubComponentOf<{
                            name: string;
                            category?: string | undefined;
                        }> | undefined;
                        size?: "lg" | "md" | "sm" | undefined;
                        variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
                    }>;
                    body?: string | undefined;
                    bgColor?: "gray" | undefined;
                    bgImageSrc?: string | undefined;
                    bgImageAlt?: string | undefined;
                }>[];
                layout: "carousel" | "grid";
                responsive: boolean;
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
                gap?: string | number | undefined;
            }> | import("@openuidev/lang-core").SubComponentOf<{
                items: import("@openuidev/lang-core").SubComponentOf<{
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
                        alt: string;
                        src?: string | undefined;
                    }> | import("@openuidev/lang-core").SubComponentOf<{
                        src: string;
                        alt?: string | undefined;
                        title: string;
                        subtitle?: string | undefined;
                        bold: boolean;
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
                        alt: string;
                        src?: string | undefined;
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
                        tags: string[];
                        size?: "lg" | "md" | "sm" | undefined;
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
                }>[];
                layout: "carousel" | "grid";
                responsive: boolean;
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
                gap?: string | number | undefined;
            }>)[];
        }>[];
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        children: (import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            icon: import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                category?: string | undefined;
            }>;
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
            size?: "extra-small" | "large" | "medium" | "small" | undefined;
            shape?: "circle" | "square" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            heading: string;
            description?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            columns: {
                type: "date-single" | "number" | "select" | "text" | "url";
                key: string;
                header: string;
                width?: number | undefined;
                options?: {
                    value: string;
                    label: string;
                }[] | undefined;
            }[];
            data: {
                id: string;
                values: (string | number)[];
            }[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            values: number[];
            variant?: "donut" | "pie" | undefined;
            appearance?: "circular" | "semiCircular" | undefined;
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
                id?: string | undefined;
                top: import("@openuidev/lang-core").SubComponentOf<{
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
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    variant: "number" | "text";
                    value: string;
                    subtext?: string | undefined;
                    subtextVariant: "metric" | "number" | "text";
                    size: "lg" | "md" | "sm" | "xs";
                }>;
                bottom?: import("@openuidev/lang-core").SubComponentOf<{
                    value: string;
                    subtext?: string | undefined;
                    trend?: {
                        direction: "down" | "up";
                        value: number;
                    } | undefined;
                }> | undefined;
            }>[];
            layout: "carousel" | "grid";
            responsive: boolean;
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
            gap?: string | number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            items: import("@openuidev/lang-core").SubComponentOf<{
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
            }>[];
            layout: "carousel" | "grid";
            responsive: boolean;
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
            gap?: string | number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            variant: "error" | "info" | "neutral" | "success" | "warning";
            title: string;
            description: string;
            visible: import("@openuidev/lang-core").StateField<boolean | undefined>;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            language: string;
            codeString: string;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            images: {
                src: string;
                alt?: string | undefined;
                details?: string | undefined;
            }[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            orientation?: "horizontal" | "vertical" | undefined;
            decorative?: boolean | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            text: string;
            size?: "default" | "large" | "large-heavy" | "small" | "small-heavy" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            buttons: import("@openuidev/lang-core").SubComponentOf<{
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
            }>[];
            direction?: "column" | "row" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            alt: string;
            src?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            items: import("@openuidev/lang-core").SubComponentOf<{
                title: string;
                details: string;
            }>[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            textMarkdown: string;
            variant?: "card" | "clear" | "sunk" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            title?: string | undefined;
            subtitle?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
            title?: string | undefined;
            description?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            src: string;
            alt?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            series: {
                category: string;
                values: (number | null)[];
            }[];
            variant?: "grouped" | "stacked" | undefined;
            xLabel?: string | undefined;
            yLabel?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            series: {
                category: string;
                values: (number | null)[];
            }[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            values: number[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            values: number[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            datasets: {
                name: string;
                points: {
                    x: number;
                    y: number;
                    z?: number | undefined;
                }[];
            }[];
            xLabel?: string | undefined;
            yLabel?: string | undefined;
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
            columns: import("@openuidev/lang-core").SubComponentOf<{
                label: string;
                data: any;
                type?: "action" | "number" | "string" | undefined;
            }>[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            tags: string[];
            size?: "lg" | "md" | "sm" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            buttons: import("@openuidev/lang-core").SubComponentOf<{
                buttons: import("@openuidev/lang-core").SubComponentOf<{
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
                }>[];
                direction?: "column" | "row" | undefined;
            }>;
            fields: import("@openuidev/lang-core").SubComponentOf<{
                label: string;
                input: import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    mode?: "range" | "single" | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<unknown>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    items: import("@openuidev/lang-core").SubComponentOf<{
                        label: string;
                        description: string;
                        value: string;
                    }>[];
                    defaultValue?: string | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<string | undefined>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    variant: "continuous" | "discrete";
                    min: number;
                    max: number;
                    step?: number | undefined;
                    defaultValue?: number[] | undefined;
                    label?: string | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<number[] | undefined>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    placeholder?: string | undefined;
                    type?: "email" | "number" | "password" | "text" | "url" | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<string | undefined>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    placeholder?: string | undefined;
                    rows?: number | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<string | undefined>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    items: any[];
                    placeholder?: string | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<string | undefined>;
                    size?: "large" | "medium" | "small" | undefined;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    items: any[];
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<Record<string, boolean> | undefined>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    type: "multiple" | "single";
                    items: import("@openuidev/lang-core").SubComponentOf<{
                        value: string;
                        label: string;
                        icon?: import("@openuidev/lang-core").SubComponentOf<{
                            name: string;
                            category?: string | undefined;
                        }> | undefined;
                        disabled?: boolean | undefined;
                    }>[];
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    defaultValue?: string | string[] | undefined;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    type: "multiple" | "single";
                    items: import("@openuidev/lang-core").SubComponentOf<{
                        value: string;
                        title: string;
                        subtitle?: string | undefined;
                        topContent?: import("@openuidev/lang-core").SubComponentOf<{
                            name: string;
                            category?: string | undefined;
                        }> | import("@openuidev/lang-core").SubComponentOf<{
                            alt: string;
                            src?: string | undefined;
                        }> | undefined;
                        disabled?: boolean | undefined;
                    }>[];
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    defaultValue?: string | string[] | undefined;
                }>;
                hint?: string | undefined;
            }>[];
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
        }> | import("@openuidev/lang-core").SubComponentOf<{
            items: import("@openuidev/lang-core").SubComponentOf<{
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
            }>[];
            layout: "grid";
            responsive: boolean;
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
            gap?: string | number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            items: import("@openuidev/lang-core").SubComponentOf<{
                id?: string | undefined;
                title: string | import("@openuidev/lang-core").SubComponentOf<{
                    text: string;
                    icon?: import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        category?: string | undefined;
                    }> | undefined;
                    size?: "lg" | "md" | "sm" | undefined;
                    variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
                }>;
                body?: string | undefined;
                bgColor?: "gray" | undefined;
                bgImageSrc?: string | undefined;
                bgImageAlt?: string | undefined;
            }>[];
            layout: "carousel" | "grid";
            responsive: boolean;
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
            gap?: string | number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            items: import("@openuidev/lang-core").SubComponentOf<{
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
                    alt: string;
                    src?: string | undefined;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    src: string;
                    alt?: string | undefined;
                    title: string;
                    subtitle?: string | undefined;
                    bold: boolean;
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
                    alt: string;
                    src?: string | undefined;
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
                    tags: string[];
                    size?: "lg" | "md" | "sm" | undefined;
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
            }>[];
            layout: "carousel" | "grid";
            responsive: boolean;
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
            gap?: string | number | undefined;
        }>)[][];
        variant?: "card" | "sunk" | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        children: (import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            icon: import("@openuidev/lang-core").SubComponentOf<{
                name: string;
                category?: string | undefined;
            }>;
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
            size?: "extra-small" | "large" | "medium" | "small" | undefined;
            shape?: "circle" | "square" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            heading: string;
            description?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            columns: {
                type: "date-single" | "number" | "select" | "text" | "url";
                key: string;
                header: string;
                width?: number | undefined;
                options?: {
                    value: string;
                    label: string;
                }[] | undefined;
            }[];
            data: {
                id: string;
                values: (string | number)[];
            }[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            values: number[];
            variant?: "donut" | "pie" | undefined;
            appearance?: "circular" | "semiCircular" | undefined;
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
                id?: string | undefined;
                top: import("@openuidev/lang-core").SubComponentOf<{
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
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    variant: "number" | "text";
                    value: string;
                    subtext?: string | undefined;
                    subtextVariant: "metric" | "number" | "text";
                    size: "lg" | "md" | "sm" | "xs";
                }>;
                bottom?: import("@openuidev/lang-core").SubComponentOf<{
                    value: string;
                    subtext?: string | undefined;
                    trend?: {
                        direction: "down" | "up";
                        value: number;
                    } | undefined;
                }> | undefined;
            }>[];
            layout: "carousel" | "grid";
            responsive: boolean;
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
            gap?: string | number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            items: import("@openuidev/lang-core").SubComponentOf<{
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
            }>[];
            layout: "carousel" | "grid";
            responsive: boolean;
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
            gap?: string | number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            variant: "error" | "info" | "neutral" | "success" | "warning";
            title: string;
            description: string;
            visible: import("@openuidev/lang-core").StateField<boolean | undefined>;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            language: string;
            codeString: string;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            images: {
                src: string;
                alt?: string | undefined;
                details?: string | undefined;
            }[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            orientation?: "horizontal" | "vertical" | undefined;
            decorative?: boolean | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            text: string;
            size?: "default" | "large" | "large-heavy" | "small" | "small-heavy" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            buttons: import("@openuidev/lang-core").SubComponentOf<{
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
            }>[];
            direction?: "column" | "row" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            alt: string;
            src?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            items: import("@openuidev/lang-core").SubComponentOf<{
                title: string;
                details: string;
            }>[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            textMarkdown: string;
            variant?: "card" | "clear" | "sunk" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            title?: string | undefined;
            subtitle?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
            title?: string | undefined;
            description?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            src: string;
            alt?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            series: {
                category: string;
                values: (number | null)[];
            }[];
            variant?: "grouped" | "stacked" | undefined;
            xLabel?: string | undefined;
            yLabel?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            series: {
                category: string;
                values: (number | null)[];
            }[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            values: number[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            values: number[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            datasets: {
                name: string;
                points: {
                    x: number;
                    y: number;
                    z?: number | undefined;
                }[];
            }[];
            xLabel?: string | undefined;
            yLabel?: string | undefined;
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
            columns: import("@openuidev/lang-core").SubComponentOf<{
                label: string;
                data: any;
                type?: "action" | "number" | "string" | undefined;
            }>[];
        }> | import("@openuidev/lang-core").SubComponentOf<{
            tags: string[];
            size?: "lg" | "md" | "sm" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            name: string;
            buttons: import("@openuidev/lang-core").SubComponentOf<{
                buttons: import("@openuidev/lang-core").SubComponentOf<{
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
                }>[];
                direction?: "column" | "row" | undefined;
            }>;
            fields: import("@openuidev/lang-core").SubComponentOf<{
                label: string;
                input: import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    mode?: "range" | "single" | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<unknown>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    items: import("@openuidev/lang-core").SubComponentOf<{
                        label: string;
                        description: string;
                        value: string;
                    }>[];
                    defaultValue?: string | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<string | undefined>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    variant: "continuous" | "discrete";
                    min: number;
                    max: number;
                    step?: number | undefined;
                    defaultValue?: number[] | undefined;
                    label?: string | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<number[] | undefined>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    placeholder?: string | undefined;
                    type?: "email" | "number" | "password" | "text" | "url" | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<string | undefined>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    placeholder?: string | undefined;
                    rows?: number | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<string | undefined>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    items: any[];
                    placeholder?: string | undefined;
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<string | undefined>;
                    size?: "large" | "medium" | "small" | undefined;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    items: any[];
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    value: import("@openuidev/lang-core").StateField<Record<string, boolean> | undefined>;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    type: "multiple" | "single";
                    items: import("@openuidev/lang-core").SubComponentOf<{
                        value: string;
                        label: string;
                        icon?: import("@openuidev/lang-core").SubComponentOf<{
                            name: string;
                            category?: string | undefined;
                        }> | undefined;
                        disabled?: boolean | undefined;
                    }>[];
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    defaultValue?: string | string[] | undefined;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    name: string;
                    type: "multiple" | "single";
                    items: import("@openuidev/lang-core").SubComponentOf<{
                        value: string;
                        title: string;
                        subtitle?: string | undefined;
                        topContent?: import("@openuidev/lang-core").SubComponentOf<{
                            name: string;
                            category?: string | undefined;
                        }> | import("@openuidev/lang-core").SubComponentOf<{
                            alt: string;
                            src?: string | undefined;
                        }> | undefined;
                        disabled?: boolean | undefined;
                    }>[];
                    rules?: {
                        required?: boolean | undefined;
                        email?: boolean | undefined;
                        url?: boolean | undefined;
                        numeric?: boolean | undefined;
                        min?: number | undefined;
                        max?: number | undefined;
                        minLength?: number | undefined;
                        maxLength?: number | undefined;
                        pattern?: string | undefined;
                    } | undefined;
                    defaultValue?: string | string[] | undefined;
                }>;
                hint?: string | undefined;
            }>[];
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
        }> | import("@openuidev/lang-core").SubComponentOf<{
            items: import("@openuidev/lang-core").SubComponentOf<{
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
            }>[];
            layout: "grid";
            responsive: boolean;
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
            gap?: string | number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            items: import("@openuidev/lang-core").SubComponentOf<{
                id?: string | undefined;
                title: string | import("@openuidev/lang-core").SubComponentOf<{
                    text: string;
                    icon?: import("@openuidev/lang-core").SubComponentOf<{
                        name: string;
                        category?: string | undefined;
                    }> | undefined;
                    size?: "lg" | "md" | "sm" | undefined;
                    variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
                }>;
                body?: string | undefined;
                bgColor?: "gray" | undefined;
                bgImageSrc?: string | undefined;
                bgImageAlt?: string | undefined;
            }>[];
            layout: "carousel" | "grid";
            responsive: boolean;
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
            gap?: string | number | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            items: import("@openuidev/lang-core").SubComponentOf<{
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
                    alt: string;
                    src?: string | undefined;
                }> | import("@openuidev/lang-core").SubComponentOf<{
                    src: string;
                    alt?: string | undefined;
                    title: string;
                    subtitle?: string | undefined;
                    bold: boolean;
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
                    alt: string;
                    src?: string | undefined;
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
                    tags: string[];
                    size?: "lg" | "md" | "sm" | undefined;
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
            }>[];
            layout: "carousel" | "grid";
            responsive: boolean;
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
            gap?: string | number | undefined;
        }>)[][];
        variant?: "card" | "sunk" | undefined;
    }>, unknown>>, z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        direction?: "column" | "row" | undefined;
        gap?: "2xl" | "l" | "m" | "none" | "s" | "xl" | "xs" | undefined;
        align?: "baseline" | "center" | "end" | "start" | "stretch" | undefined;
        justify?: "around" | "between" | "center" | "end" | "evenly" | "start" | undefined;
        wrap?: boolean | undefined;
        children: any[];
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        direction?: "column" | "row" | undefined;
        gap?: "2xl" | "l" | "m" | "none" | "s" | "xl" | "xs" | undefined;
        align?: "baseline" | "center" | "end" | "start" | "stretch" | undefined;
        justify?: "around" | "between" | "center" | "end" | "evenly" | "start" | undefined;
        wrap?: boolean | undefined;
        children: any[];
    }>, unknown>>]>>;
    variant: z.ZodOptional<z.ZodEnum<{
        card: "card";
        clear: "clear";
        sunk: "sunk";
    }>>;
}, z.core.$strip>;
