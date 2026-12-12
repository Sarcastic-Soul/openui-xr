// Icon and IconButton, plus IconView, the icon used inside other components.
import { isElementNode } from "@openuidev/lang-core";
import { Container, Svg } from "@pmndrs/uikit";
import { iconSvg, iconSvgNow, resolveIcon } from "../icons";
import type { XRTheme } from "../theme";
import { defineXRComponent } from "../types";
import { buttonStyle, clickWhen, type ButtonSize, type ButtonVariant } from "./kit";

/** A Phosphor icon sized in uikit pixels; set() swaps it when the name changes. */
export class IconView {
  readonly object: Svg;
  private current = "";
  constructor(size = 18, color?: string) {
    this.object = new Svg({ width: size, height: size, flexShrink: 0, color, keepAspectRatio: true });
  }
  set(name: unknown, category?: unknown) {
    const resolved = resolveIcon(name, category);
    if (resolved === this.current) return;
    this.current = resolved;
    const ready = iconSvgNow(resolved);
    if (ready) {
      this.object.setProperties({ content: ready });
      return;
    }
    void iconSvg(resolved).then((svg) => {
      if (this.current === resolved) this.object.setProperties({ content: svg });
    });
  }
  style(size: number, color?: string) {
    this.object.setProperties({ width: size, height: size, color });
  }
}

/** The props of an Icon element (name, category), wherever one is nested. */
export function iconProps(value: unknown): { name?: string; category?: string } | undefined {
  if (isElementNode(value) && value.typeName === "Icon") return value.props as { name?: string; category?: string };
  if (typeof value === "string") return { name: value };
  return undefined;
}

export const Icon = defineXRComponent<{ name: string; category?: string }>((ctx) => {
  const view = new IconView(20, ctx.theme.color.text);
  return {
    object: view.object,
    update(props) {
      view.set(props.name, props.category);
    },
  };
});

const ICON_SIZES: Record<ButtonSize, number> = { "extra-small": 14, small: 16, medium: 18, large: 22 };

export const IconButton = defineXRComponent<{
  name: string;
  icon?: unknown;
  action?: unknown;
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: "square" | "circle";
}>((ctx) => {
  let props: { name: string; action?: unknown } = { name: "" };
  const view = new IconView();
  const object = new Container({});
  object.add(view.object);
  object.setProperties({
    onClick: clickWhen(
      () => !ctx.isStreaming,
      () => ctx.triggerAction(props.name, props.action),
    ),
  });
  return {
    object,
    update(next) {
      props = next;
      const size = next.size ?? "medium";
      const style = buttonStyle(ctx.theme, next.variant ?? "secondary", false, size, ctx.isStreaming);
      const side = style.height as number;
      object.setProperties({ ...style, width: side, paddingX: 0, borderRadius: next.shape === "circle" ? side / 2 : ctx.theme.radius.s });
      const icon = iconProps(next.icon);
      view.set(icon?.name ?? next.name, icon?.category);
      view.style(ICON_SIZES[size] ?? 18, style.color as string | undefined);
    },
  };
});

/** Colors for the shared tone variants (tags, callouts, icon badges). */
export function tone(theme: XRTheme, variant: string | undefined): { fg: string; bg: string } {
  const c = theme.color;
  switch (variant) {
    case "info":
      return { fg: c.info, bg: "#e3eef3" };
    case "success":
      return { fg: c.success, bg: "#e2f0e7" };
    case "warning":
      return { fg: c.warning, bg: "#f7ecd8" };
    case "danger":
    case "error":
      return { fg: c.danger, bg: "#f6e1de" };
    case "inverted":
    case "filled":
      return { fg: c.accentText, bg: c.text };
    case "soft":
      return { fg: c.accent, bg: "#f8e2d9" };
    default:
      return { fg: c.text, bg: c.sunk };
  }
}
