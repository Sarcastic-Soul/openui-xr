export { FormControlSchema } from "./schema";
export declare const FormControl: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    label: import("zod").ZodString;
    input: import("zod").ZodUnion<readonly [import("zod/v4/core").$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown, import("zod/v4/core").$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown>>, import("zod/v4/core").$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown, import("zod/v4/core").$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown>>, import("zod/v4/core").$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown, import("zod/v4/core").$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown>>, import("zod/v4/core").$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown, import("zod/v4/core").$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown>>, import("zod/v4/core").$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown, import("zod/v4/core").$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown>>, import("zod/v4/core").$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown, import("zod/v4/core").$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown>>, import("zod/v4/core").$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown, import("zod/v4/core").$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown>>, import("zod/v4/core").$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown, import("zod/v4/core").$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown>>, import("zod/v4/core").$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown, import("zod/v4/core").$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown>>]>;
    hint: import("zod").ZodOptional<import("zod").ZodString>;
}, import("zod/v4/core").$strip>, null>;
