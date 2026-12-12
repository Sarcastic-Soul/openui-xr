import type { StateField } from "@openuidev/lang-core";
import type { z } from "zod/v4";
/** react-lang's reactive(): marks a prop so evaluation keeps its $binding (lang-core markReactive). */
export declare function reactive<T extends z.ZodType>(schema: T): z.ZodType<StateField<z.infer<T>>>;
