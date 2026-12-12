import { z } from "zod/v4";
export declare const CalloutSchema: z.ZodObject<{
    variant: z.ZodEnum<{
        error: "error";
        info: "info";
        neutral: "neutral";
        success: "success";
        warning: "warning";
    }>;
    title: z.ZodString;
    description: z.ZodString;
    visible: z.ZodType<import("@openuidev/lang-core").StateField<boolean | undefined>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").StateField<boolean | undefined>, unknown>>;
}, z.core.$strip>;
