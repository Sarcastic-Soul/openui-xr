export * from "./schema";
export declare const VisualCardBlock: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    items: import("zod").ZodArray<import("zod/v4/core").$ZodType<import("@openuidev/lang-core").SubComponentOf<{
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
    }>, unknown, import("zod/v4/core").$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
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
