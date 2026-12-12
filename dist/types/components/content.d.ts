export declare const MarkDownRenderer: import("..").XRComponent<{
    textMarkdown: string;
    variant?: "clear" | "card" | "sunk";
}>;
export declare const Callout: import("..").XRComponent<{
    variant: string;
    title: string;
    description: string;
    visible?: unknown;
}>;
export declare const TextCallout: import("..").XRComponent<{
    variant?: string;
    title?: string;
    description?: string;
}>;
export declare const Image: import("..").XRComponent<{
    alt: string;
    src?: string;
}>;
export declare const ImageBlock: import("..").XRComponent<{
    src: string;
    alt?: string;
}>;
export declare const ImageGallery: import("..").XRComponent<{
    images?: {
        src: string;
        alt?: string;
        details?: string;
    }[];
}>;
export declare const CodeBlock: import("..").XRComponent<{
    language: string;
    codeString: string;
}>;
export declare const InlineHeader: import("..").XRComponent<{
    heading: string;
    description?: string;
}>;
export declare const Label: import("..").XRComponent<{
    text: string;
}>;
export declare const Steps: import("..").XRComponent<{
    items?: unknown[];
}>;
