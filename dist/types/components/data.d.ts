import { Container } from "@pmndrs/uikit";
import type { XRTheme } from "../theme";
/** A rounded tag; set() restyles it. */
export declare class TagView {
    private readonly theme;
    readonly object: Container;
    private readonly icon;
    private readonly label;
    constructor(theme: XRTheme);
    set(text: unknown, opts?: {
        size?: string;
        variant?: string;
        icon?: unknown;
    }): void;
}
export declare const Tag: import("..").XRComponent<{
    text: string;
    icon?: unknown;
    size?: string;
    variant?: string;
}>;
export declare const TagBlock: import("..").XRComponent<{
    tags?: string[];
    size?: string;
}>;
type Row = {
    left: string;
    right: string;
    rightVariant?: "text" | "number";
};
export declare const EntityList: import("..").XRComponent<{
    rows?: Row[];
    size?: "small" | "default";
    header?: Row;
    footer?: Row;
}>;
type ListItemProps = {
    title: string;
    subtitle?: string;
    image?: {
        src: string;
        alt: string;
    };
    actionLabel?: string;
    action?: unknown;
};
export declare const ListBlock: import("..").XRComponent<{
    items?: unknown[];
    variant?: "number" | "image";
    size?: "default" | "small";
}>;
export declare const ListItem: import("..").XRComponent<ListItemProps>;
export {};
