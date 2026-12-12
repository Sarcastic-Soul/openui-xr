export { ImageGallerySchema } from "./schema";
export declare const ImageGallery: import("@openuidev/lang-core").DefinedComponent<import("zod").ZodObject<{
    images: import("zod").ZodArray<import("zod").ZodObject<{
        src: import("zod").ZodString;
        alt: import("zod").ZodOptional<import("zod").ZodString>;
        details: import("zod").ZodOptional<import("zod").ZodString>;
    }, import("zod/v4/core").$strip>>;
}, import("zod/v4/core").$strip>, null>;
