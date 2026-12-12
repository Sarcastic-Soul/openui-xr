export { FormSchema } from "./schema";
export declare const Form: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    name: import("zod").ZodString;
    buttons: import("zod/v4/core").$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown, import("zod/v4/core").$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown>>;
    fields: import("zod").ZodDefault<import("zod").ZodArray<import("zod/v4/core").$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        label: string;
        input: import("@openuidev/lang-core").SubComponentOf<{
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
        }>;
        hint?: string | undefined;
    }>, unknown, import("zod/v4/core").$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        label: string;
        input: import("@openuidev/lang-core").SubComponentOf<{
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
        }>;
        hint?: string | undefined;
    }>, unknown>>>>;
}, import("zod/v4/core").$strip>, null>;
