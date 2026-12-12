declare const SIZES: {
    readonly xs: 12;
    readonly sm: 14;
    readonly md: 16;
    readonly lg: 22;
};
type AtomSize = keyof typeof SIZES;
export declare const TextAtom: import("..").XRComponent<{
    value: string;
    subtext?: string;
    subtextVariant?: string;
    size?: AtomSize;
    variant?: string;
}>;
export declare const BoldText: import("..").XRComponent<{
    value: string;
    subtext?: string;
    subtextVariant?: string;
    size?: AtomSize;
    variant?: string;
}>;
declare const ICON_BADGE: {
    readonly xs: 20;
    readonly s: 26;
    readonly sm: 26;
    readonly m: 34;
    readonly md: 34;
    readonly l: 42;
    readonly lg: 42;
    readonly xl: 52;
};
export declare const IconText: import("..").XRComponent<{
    icon?: unknown;
    iconVariant?: string;
    iconSize?: keyof typeof ICON_BADGE;
    title: string;
    subtitle?: string;
    bold?: boolean;
    layout?: "horizontal" | "vertical";
}>;
export declare const ImageText: import("..").XRComponent<{
    src: string;
    alt?: string;
    title: string;
    subtitle?: string;
    bold?: boolean;
    layout?: string;
    imageSize?: number;
}>;
export declare const ImageTextLarge: import("..").XRComponent<{
    src: string;
    alt?: string;
    title: string;
    subtitle?: string;
    bold?: boolean;
}>;
type Trend = {
    direction?: "up" | "down";
    value?: number;
};
export declare const MetricIndicatorInline: import("..").XRComponent<{
    value: string;
    subtext?: string;
    trend?: Trend;
}>;
export declare const MetricIndicatorWithStrikethrough: import("..").XRComponent<{
    value: string;
    subtext?: string;
    previousValue?: string;
    trend?: Trend;
}>;
export declare const SnippetCardItem: import("..").XRComponent<{
    lhs?: unknown;
    rhs?: unknown;
}>;
export declare const OverviewCardItem: import("..").XRComponent<{
    top?: unknown;
    bottom?: unknown;
}>;
export declare const ContextCardItem: import("..").XRComponent<{
    title?: unknown;
    body?: string;
    bgColor?: "gray";
    bgImageSrc?: string;
    bgImageAlt?: string;
}>;
export declare const CompositeCardItem: import("..").XRComponent<{
    header?: unknown;
    body?: unknown[];
    footer?: {
        price?: unknown;
        button?: unknown;
    };
}>;
export declare const VisualCardItem: import("..").XRComponent<{
    body?: unknown;
    tag?: unknown;
    bgImageSrc?: string;
    bgImageAlt?: string;
}>;
/** react-ui's withItemContext: the clicked card's details travel with the block's action. */
export declare function withItemContext(action: unknown, itemContext: Record<string, unknown>): unknown;
export declare const SnippetCardBlock: import("..").XRComponent<{
    items?: unknown[];
    layout?: "grid" | "carousel";
    action?: unknown;
    gap?: number | string;
}>;
export declare const OverviewCardBlock: import("..").XRComponent<{
    items?: unknown[];
    layout?: "grid" | "carousel";
    action?: unknown;
    gap?: number | string;
}>;
export declare const ContextCardBlock: import("..").XRComponent<{
    items?: unknown[];
    layout?: "grid" | "carousel";
    action?: unknown;
    gap?: number | string;
}>;
export declare const CompositeCardBlock: import("..").XRComponent<{
    items?: unknown[];
    layout?: "grid" | "carousel";
    action?: unknown;
    gap?: number | string;
}>;
export declare const VisualCardBlock: import("..").XRComponent<{
    items?: unknown[];
    layout?: "grid" | "carousel";
    action?: unknown;
    gap?: number | string;
}>;
export {};
