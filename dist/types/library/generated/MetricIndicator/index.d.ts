export * from "./schema";
export declare const MetricIndicatorWithStrikethrough: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    value: import("zod").ZodString;
    subtext: import("zod").ZodOptional<import("zod").ZodString>;
    previousValue: import("zod").ZodOptional<import("zod").ZodString>;
    trend: import("zod").ZodOptional<import("zod").ZodObject<{
        direction: import("zod").ZodEnum<{
            down: "down";
            up: "up";
        }>;
        value: import("zod").ZodNumber;
    }, import("zod/v4/core").$strip>>;
}, import("zod/v4/core").$strip>, null>;
export declare const MetricIndicatorInline: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    value: import("zod").ZodString;
    subtext: import("zod").ZodOptional<import("zod").ZodString>;
    trend: import("zod").ZodOptional<import("zod").ZodObject<{
        direction: import("zod").ZodEnum<{
            down: "down";
            up: "up";
        }>;
        value: import("zod").ZodNumber;
    }, import("zod/v4/core").$strip>>;
}, import("zod/v4/core").$strip>, null>;
