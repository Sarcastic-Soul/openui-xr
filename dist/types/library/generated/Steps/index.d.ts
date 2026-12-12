import { z } from "zod/v4";
export { StepsItemSchema } from "./schema";
export declare const StepsItem: import("@openuidev/lang-core").DefinedComponent<z.ZodObject<{
    title: z.ZodString;
    details: z.ZodString;
}, z.core.$strip>, null>;
export declare const Steps: import("@openuidev/lang-core").DefinedComponent<z.ZodObject<{
    items: z.ZodArray<z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        title: string;
        details: string;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        title: string;
        details: string;
    }>, unknown>>>;
}, z.core.$strip>, null>;
