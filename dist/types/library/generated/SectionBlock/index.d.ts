import { z } from "zod/v4";
export declare const SectionBlock: import("@openuidev/lang-core").DefinedComponent<z.ZodObject<{
    sections: z.ZodArray<z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        value: string;
        trigger: string;
        content: (import("@openuidev/lang-core").SubComponentOf<{
            alt: string;
            src?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            values: number[];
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
            text: string;
            size?: "default" | "large" | "large-heavy" | "small" | "small-heavy" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            textMarkdown: string;
            variant?: "card" | "clear" | "sunk" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            title?: string | undefined;
            subtitle?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            variant: "error" | "info" | "neutral" | "success" | "warning";
            title: string;
            description: string;
            visible: import("@openuidev/lang-core").StateField<boolean | undefined>;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
            title?: string | undefined;
            description?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            language: string;
            codeString: string;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            src: string;
            alt?: string | undefined;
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
            variant?: "donut" | "pie" | undefined;
            appearance?: "circular" | "semiCircular" | undefined;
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
            items: import("@openuidev/lang-core").SubComponentOf<{
                title: string;
                details: string;
            }>[];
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
            items: import("@openuidev/lang-core").SubComponentOf<{
                text: string;
            }>[];
        }>)[];
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        value: string;
        trigger: string;
        content: (import("@openuidev/lang-core").SubComponentOf<{
            alt: string;
            src?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            labels: string[];
            values: number[];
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
            text: string;
            size?: "default" | "large" | "large-heavy" | "small" | "small-heavy" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            textMarkdown: string;
            variant?: "card" | "clear" | "sunk" | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            title?: string | undefined;
            subtitle?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            variant: "error" | "info" | "neutral" | "success" | "warning";
            title: string;
            description: string;
            visible: import("@openuidev/lang-core").StateField<boolean | undefined>;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            variant?: "danger" | "info" | "neutral" | "success" | "warning" | undefined;
            title?: string | undefined;
            description?: string | undefined;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            language: string;
            codeString: string;
        }> | import("@openuidev/lang-core").SubComponentOf<{
            src: string;
            alt?: string | undefined;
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
            variant?: "donut" | "pie" | undefined;
            appearance?: "circular" | "semiCircular" | undefined;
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
            items: import("@openuidev/lang-core").SubComponentOf<{
                title: string;
                details: string;
            }>[];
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
            items: import("@openuidev/lang-core").SubComponentOf<{
                text: string;
            }>[];
        }>)[];
    }>, unknown>>>;
    isFoldable: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>, null>;
