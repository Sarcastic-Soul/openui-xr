// Small building blocks the 3D components share: text styles, surfaces and buttons.
import { Container, Text, type ContainerProperties, type TextProperties } from "@pmndrs/uikit";
import type { XRTheme } from "../theme";
import type { XRContext } from "../types";

export type TextRole = "body" | "small" | "large" | "small-heavy" | "large-heavy" | "title" | "subtitle" | "label" | "mono";

/** Text in one of the shared roles (TextContent's sizes plus a few more). */
export function textStyle(theme: XRTheme, role: TextRole): TextProperties {
  const base: TextProperties = { color: theme.color.text, wordBreak: "break-word", lineHeight: "140%" };
  switch (role) {
    case "small":
      return { ...base, fontSize: theme.font.s, color: theme.color.muted };
    case "small-heavy":
      return { ...base, fontSize: theme.font.s, fontWeight: "semi-bold" };
    case "large":
      return { ...base, fontSize: theme.font.l };
    case "large-heavy":
      return { ...base, fontSize: theme.font.xl, fontWeight: "bold", lineHeight: "120%" };
    case "title":
      return { ...base, fontSize: theme.font.l, fontWeight: "bold", lineHeight: "125%" };
    case "subtitle":
      return { ...base, fontSize: theme.font.s, color: theme.color.muted };
    case "label":
      return { ...base, fontSize: theme.font.s, fontWeight: "medium" };
    case "mono":
      return { ...base, fontSize: theme.font.s, color: theme.color.text };
    default:
      return { ...base, fontSize: theme.font.m };
  }
}

export function text(theme: XRTheme, role: TextRole, value = "", extra: TextProperties = {}): Text {
  return new Text({ ...textStyle(theme, role), text: value, ...extra });
}

/** A Text whose content and role can change; only sets what changed. */
export class Label {
  readonly object: Text;
  private value: string;
  private role: TextRole;
  constructor(private readonly theme: XRTheme, role: TextRole, value = "", extra: TextProperties = {}) {
    this.role = role;
    this.value = value;
    this.object = text(theme, role, value, extra);
  }
  set(value: unknown, role: TextRole = this.role) {
    const next = value == null ? "" : String(value);
    if (role !== this.role) {
      this.role = role;
      this.object.setProperties(textStyle(this.theme, role));
    }
    if (next !== this.value) this.object.setProperties({ text: (this.value = next) });
    this.object.setProperties({ display: next ? "flex" : "none" });
  }
}

/** A raised panel (card): it stands off its parent by theme.lift.card, which is real depth in XR. */
export function surface(theme: XRTheme, variant: "card" | "sunk" | "clear" = "card", extra: ContainerProperties = {}): Container {
  return new Container({ ...surfaceStyle(theme, variant), ...extra });
}

export function surfaceStyle(theme: XRTheme, variant: "card" | "sunk" | "clear"): ContainerProperties {
  if (variant === "clear") {
    return { backgroundColor: undefined, borderWidth: 0, padding: 0, transformTranslateZ: 0, borderRadius: 0 };
  }
  if (variant === "sunk") {
    return { backgroundColor: theme.color.sunk, borderWidth: 0, padding: theme.space.l, borderRadius: theme.radius.m, transformTranslateZ: 0 };
  }
  return {
    backgroundColor: theme.color.surface,
    borderWidth: 1,
    borderColor: theme.color.border,
    padding: theme.space.l,
    borderRadius: theme.radius.m,
    transformTranslateZ: theme.lift.card,
  };
}

export type ButtonVariant = "primary" | "secondary" | "tertiary";
export type ButtonSize = "extra-small" | "small" | "medium" | "large";

const SIZES: Record<ButtonSize, { height: number; paddingX: number; font: keyof XRTheme["font"] }> = {
  "extra-small": { height: 26, paddingX: 8, font: "xs" },
  small: { height: 32, paddingX: 12, font: "s" },
  medium: { height: 40, paddingX: 16, font: "m" },
  large: { height: 48, paddingX: 22, font: "l" },
};

/** Button colors for a variant, with hover and pressed states. */
export function buttonStyle(
  theme: XRTheme,
  variant: ButtonVariant,
  destructive = false,
  size: ButtonSize = "medium",
  disabled = false,
): ContainerProperties {
  const s = SIZES[size] ?? SIZES.medium;
  const tone = destructive ? theme.color.danger : theme.color.accent;
  const base: ContainerProperties = {
    height: s.height,
    paddingX: s.paddingX,
    borderRadius: theme.radius.s,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 6,
    cursor: disabled ? "default" : "pointer",
    opacity: disabled ? 0.5 : 1,
    transformTranslateZ: theme.lift.control,
    fontSize: theme.font[s.font],
    fontWeight: "semi-bold",
    borderWidth: 1,
  };
  if (variant === "primary") {
    return {
      ...base,
      backgroundColor: tone,
      borderColor: tone,
      color: theme.color.accentText,
      hover: disabled ? {} : { opacity: 0.88 },
      active: disabled ? {} : { transformTranslateZ: 0 },
    };
  }
  if (variant === "secondary") {
    return {
      ...base,
      backgroundColor: theme.color.surface,
      borderColor: theme.color.border,
      color: destructive ? theme.color.danger : theme.color.text,
      hover: disabled ? {} : { backgroundColor: theme.color.sunk },
      active: disabled ? {} : { transformTranslateZ: 0 },
    };
  }
  return {
    ...base,
    backgroundColor: undefined,
    borderWidth: 0,
    color: destructive ? theme.color.danger : theme.color.accent,
    hover: disabled ? {} : { backgroundColor: theme.color.sunk },
  };
}

/** Wrap a click handler so it fires only when allowed (not while streaming). */
export function clickWhen(allowed: () => boolean, fn: () => void) {
  return (e?: { stopPropagation?: () => void }) => {
    e?.stopPropagation?.();
    if (allowed()) fn();
  };
}

/**
 * An image URL that is safe to load now: not while the element is still being written (a
 * half-streamed "/img/bea" would be fetched and fail), and only http(s), data, blob or paths.
 */
export function imageSrc(ctx: XRContext, src: unknown): string | undefined {
  if (ctx.partial || typeof src !== "string") return undefined;
  return /^(https?:|data:|blob:|\/|\.\.?\/)/.test(src) ? src : undefined;
}
