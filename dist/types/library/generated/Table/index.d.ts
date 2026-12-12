import { z } from "zod/v4";
export { ColSchema } from "./schema";
export declare const Col: import("@openuidev/lang-core").DefinedComponent<z.ZodObject<{
    label: z.ZodString;
    data: z.ZodAny;
    type: z.ZodOptional<z.ZodEnum<{
        action: "action";
        number: "number";
        string: "string";
    }>>;
}, z.core.$strip>, null>;
export declare const Table: import("@openuidev/lang-core").DefinedComponent<z.ZodObject<{
    columns: z.ZodArray<z.core.$ZodType<import("@openuidev/lang-core").SubComponentOf<{
        label: string;
        data: any;
        type?: "action" | "number" | "string" | undefined;
    }>, unknown, z.core.$ZodTypeInternals<import("@openuidev/lang-core").SubComponentOf<{
        label: string;
        data: any;
        type?: "action" | "number" | "string" | undefined;
    }>, unknown>>>;
}, z.core.$strip>, null>;
