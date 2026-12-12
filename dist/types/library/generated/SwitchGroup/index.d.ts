export { SwitchItemSchema } from "./schema";
export declare const SwitchItem: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    label: import("zod").ZodOptional<import("zod").ZodString>;
    description: import("zod").ZodOptional<import("zod").ZodString>;
    name: import("zod").ZodString;
    defaultChecked: import("zod").ZodOptional<import("zod").ZodBoolean>;
}, import("zod/v4/core").$strip>, null>;
export declare const SwitchGroup: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    name: import("zod").ZodString;
    items: import("zod").ZodArray<any>;
    variant: import("zod").ZodOptional<import("zod").ZodEnum<{
        card: "card";
        clear: "clear";
        sunk: "sunk";
    }>>;
    value: import("zod").ZodType<import("@openuidev/lang-core").StateField<Record<string, boolean> | undefined>, unknown, import("zod/v4/core").$ZodTypeInternals<import("@openuidev/lang-core").StateField<Record<string, boolean> | undefined>, unknown>>;
}, import("zod/v4/core").$strip>, null>;
