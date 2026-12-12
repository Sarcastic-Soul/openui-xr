export { CalloutSchema } from "./schema";
export declare const Callout: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    variant: import("zod").ZodEnum<{
        error: "error";
        info: "info";
        neutral: "neutral";
        success: "success";
        warning: "warning";
    }>;
    title: import("zod").ZodString;
    description: import("zod").ZodString;
    visible: import("zod").ZodType<import("@openuidev/lang-core").StateField<boolean | undefined>, unknown, import("zod/v4/core").$ZodTypeInternals<import("@openuidev/lang-core").StateField<boolean | undefined>, unknown>>;
}, import("zod/v4/core").$strip>, null>;
