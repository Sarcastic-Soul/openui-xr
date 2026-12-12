import { Container, Text, type ContainerProperties, type TextProperties } from "@pmndrs/uikit";
import type { XRTheme } from "../theme";
import type { XRContext } from "../types";
export type TextRole = "body" | "small" | "large" | "small-heavy" | "large-heavy" | "title" | "subtitle" | "label" | "mono";
/** Text in one of the shared roles (TextContent's sizes plus a few more). */
export declare function textStyle(theme: XRTheme, role: TextRole): TextProperties;
export declare function text(theme: XRTheme, role: TextRole, value?: string, extra?: TextProperties): Text;
/** A Text whose content and role can change; only sets what changed. */
export declare class Label {
    private readonly theme;
    readonly object: Text;
    private value;
    private role;
    constructor(theme: XRTheme, role: TextRole, value?: string, extra?: TextProperties);
    set(value: unknown, role?: TextRole): void;
}
/** A raised panel (card): it stands off its parent by theme.lift.card, which is real depth in XR. */
export declare function surface(theme: XRTheme, variant?: "card" | "sunk" | "clear", extra?: ContainerProperties): Container;
export declare function surfaceStyle(theme: XRTheme, variant: "card" | "sunk" | "clear"): ContainerProperties;
export type ButtonVariant = "primary" | "secondary" | "tertiary";
export type ButtonSize = "extra-small" | "small" | "medium" | "large";
/** Button colors for a variant, with hover and pressed states. */
export declare function buttonStyle(theme: XRTheme, variant: ButtonVariant, destructive?: boolean, size?: ButtonSize, disabled?: boolean): ContainerProperties;
/** Wrap a click handler so it fires only when allowed (not while streaming). */
export declare function clickWhen(allowed: () => boolean, fn: () => void): (e?: {
    stopPropagation?: () => void;
}) => void;
/**
 * An image URL that is safe to load now: not while the element is still being written (a
 * half-streamed "/img/bea" would be fetched and fail), and only http(s), data, blob or paths.
 */
export declare function imageSrc(ctx: XRContext, src: unknown): string | undefined;
