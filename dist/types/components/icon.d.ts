import { Svg } from "@pmndrs/uikit";
import type { XRTheme } from "../theme";
import { type ButtonSize, type ButtonVariant } from "./kit";
/** A Phosphor icon sized in uikit pixels; set() swaps it when the name changes. */
export declare class IconView {
    readonly object: Svg;
    private current;
    constructor(size?: number, color?: string);
    set(name: unknown, category?: unknown): void;
    style(size: number, color?: string): void;
}
/** The props of an Icon element (name, category), wherever one is nested. */
export declare function iconProps(value: unknown): {
    name?: string;
    category?: string;
} | undefined;
export declare const Icon: import("..").XRComponent<{
    name: string;
    category?: string;
}>;
export declare const IconButton: import("..").XRComponent<{
    name: string;
    icon?: unknown;
    action?: unknown;
    variant?: ButtonVariant;
    size?: ButtonSize;
    shape?: "square" | "circle";
}>;
/** Colors for the shared tone variants (tags, callouts, icon badges). */
export declare function tone(theme: XRTheme, variant: string | undefined): {
    fg: string;
    bg: string;
};
