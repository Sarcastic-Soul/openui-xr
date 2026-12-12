import { z } from "zod/v4";
export declare const ColSchema: z.ZodObject<{
    label: z.ZodString;
    data: z.ZodAny;
    type: z.ZodOptional<z.ZodEnum<{
        action: "action";
        number: "number";
        string: "string";
    }>>;
}, z.core.$strip>;
