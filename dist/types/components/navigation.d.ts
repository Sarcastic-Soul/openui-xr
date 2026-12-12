export declare const Tabs: import("..").XRComponent<{
    items?: unknown[];
}>;
export declare const Accordion: import("..").XRComponent<{
    items?: unknown[];
}>;
export declare const Carousel: import("..").XRComponent<{
    children?: unknown[];
    variant?: "card" | "sunk";
}>;
export declare const Modal: import("..").XRComponent<{
    title: string;
    open?: unknown;
    children?: unknown;
    size?: "sm" | "md" | "lg";
}>;
/** Item types that only carry data for their parent (react-ui renders them as null too). */
export declare const dataOnly: import("..").XRComponent<Record<string, unknown>>;
