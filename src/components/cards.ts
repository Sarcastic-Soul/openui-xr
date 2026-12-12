// The card blocks (Snippet, Overview, Context, Composite, Visual) with their items, and the
// small text atoms they hold: Text, BoldText, IconText, ImageText, ImageTextLarge,
// MetricIndicatorInline, MetricIndicatorWithStrikethrough.
import { ACTION_STEPS, BuiltinActionType, isElementNode, type ActionPlan, type ElementNode } from "@openuidev/lang-core";
import { Container, Image as UiImage, Text } from "@pmndrs/uikit";
import { disposeObject } from "../reconcile";
import { defineXRComponent, type Slot, type XRContext } from "../types";
import { IconView, iconProps, tone } from "./icon";
import { Label, imageSrc } from "./kit";
import { MarkdownView } from "./markdown";

// ─── Text atoms ──────────────────────────────────────────────────────────────

const SIZES = { xs: 12, sm: 14, md: 16, lg: 22 } as const;
type AtomSize = keyof typeof SIZES;

function metricColor(ctx: XRContext, variant: string | undefined, subtext: string | undefined) {
  if (variant !== "metric" || !subtext) return ctx.theme.color.muted;
  if (subtext.startsWith("+")) return ctx.theme.color.success;
  if (subtext.startsWith("-")) return ctx.theme.color.danger;
  return ctx.theme.color.muted;
}

function textAtom(bold: boolean) {
  return defineXRComponent<{ value: string; subtext?: string; subtextVariant?: string; size?: AtomSize; variant?: string }>((ctx) => {
    const object = new Container({ flexDirection: "column", gap: 2, minWidth: 0 });
    const value = new Label(ctx.theme, "body");
    const sub = new Label(ctx.theme, "small");
    object.add(value.object, sub.object);
    return {
      object,
      update(p) {
        const size = SIZES[p.size ?? "md"] ?? 16;
        value.set(p.value);
        value.object.setProperties({ fontSize: size, fontWeight: bold ? "bold" : "normal", color: ctx.theme.color.text });
        sub.set(p.subtext);
        sub.object.setProperties({ color: metricColor(ctx, p.subtextVariant, p.subtext), fontSize: Math.max(12, size - 3) });
      },
    };
  });
}
export const TextAtom = textAtom(false);
export const BoldText = textAtom(true);

const ICON_BADGE = { xs: 20, s: 26, sm: 26, m: 34, md: 34, l: 42, lg: 42, xl: 52 } as const;

export const IconText = defineXRComponent<{
  icon?: unknown;
  iconVariant?: string;
  iconSize?: keyof typeof ICON_BADGE;
  title: string;
  subtitle?: string;
  bold?: boolean;
  layout?: "horizontal" | "vertical";
}>((ctx) => {
  const object = new Container({ gap: 10, minWidth: 0 });
  const badge = new Container({ alignItems: "center", justifyContent: "center", borderRadius: ctx.theme.radius.s, flexShrink: 0 });
  const icon = new IconView(18);
  badge.add(icon.object);
  const texts = new Container({ flexDirection: "column", gap: 2, minWidth: 0, flexShrink: 1 });
  const title = new Label(ctx.theme, "small-heavy");
  const subtitle = new Label(ctx.theme, "small");
  texts.add(title.object, subtitle.object);
  object.add(badge, texts);
  return {
    object,
    update(p) {
      const vertical = p.layout === "vertical";
      object.setProperties({ flexDirection: vertical ? "column" : "row", alignItems: vertical ? "flex-start" : "center" });
      const side = ICON_BADGE[p.iconSize ?? "m"] ?? 34;
      const c = tone(ctx.theme, p.iconVariant ?? "soft");
      badge.setProperties({ width: side, height: side, backgroundColor: c.bg });
      const ip = iconProps(p.icon);
      icon.set(ip?.name, ip?.category);
      icon.style(Math.round(side * 0.55), c.fg);
      title.set(p.title);
      title.object.setProperties({ fontWeight: p.bold === false ? "medium" : "semi-bold" });
      subtitle.set(p.subtitle);
    },
  };
});

export const ImageText = defineXRComponent<{ src: string; alt?: string; title: string; subtitle?: string; bold?: boolean; layout?: string; imageSize?: number }>(
  (ctx) => {
    const object = new Container({ gap: 10, minWidth: 0 });
    const img = new UiImage({ objectFit: "cover", borderRadius: ctx.theme.radius.s, flexShrink: 0, backgroundColor: ctx.theme.color.sunk });
    const texts = new Container({ flexDirection: "column", gap: 2, minWidth: 0, flexShrink: 1 });
    const title = new Label(ctx.theme, "small-heavy");
    const subtitle = new Label(ctx.theme, "small");
    texts.add(title.object, subtitle.object);
    object.add(img, texts);
    return {
      object,
      update(p) {
        const vertical = p.layout === "vertical";
        object.setProperties({ flexDirection: vertical ? "column" : "row", alignItems: vertical ? "flex-start" : "center" });
        const side = Math.max(16, Math.min(160, Number(p.imageSize) || 40));
        img.setProperties({ width: side, height: side, src: imageSrc(ctx, p.src) });
        title.set(p.title);
        title.object.setProperties({ fontWeight: p.bold === false ? "medium" : "semi-bold" });
        subtitle.set(p.subtitle);
      },
    };
  },
);

export const ImageTextLarge = defineXRComponent<{ src: string; alt?: string; title: string; subtitle?: string; bold?: boolean }>((ctx) => {
  const object = new Container({ flexDirection: "column", gap: 8, width: "100%" });
  const img = new UiImage({ width: "100%", height: 150, objectFit: "cover", borderRadius: ctx.theme.radius.m, backgroundColor: ctx.theme.color.sunk });
  const title = new Label(ctx.theme, "title");
  const subtitle = new Label(ctx.theme, "small");
  object.add(img, title.object, subtitle.object);
  return {
    object,
    update(p) {
      img.setProperties({ src: imageSrc(ctx, p.src) });
      title.set(p.title);
      title.object.setProperties({ fontWeight: p.bold === false ? "medium" : "bold" });
      subtitle.set(p.subtitle);
    },
  };
});

type Trend = { direction?: "up" | "down"; value?: number };

class TrendView {
  readonly object = new Container({ flexDirection: "row", alignItems: "center", gap: 2, paddingX: 6, paddingY: 2, borderRadius: 999 });
  private icon = new IconView(12);
  private text = new Text({ text: "", fontSize: 12, fontWeight: "semi-bold" });
  constructor(private readonly ctx: XRContext) {
    this.object.add(this.icon.object, this.text);
  }
  set(trend: Trend | undefined) {
    const show = !!trend && typeof trend.value === "number";
    this.object.setProperties({ display: show ? "flex" : "none" });
    if (!show) return;
    const up = trend!.direction !== "down";
    const c = tone(this.ctx.theme, up ? "success" : "danger");
    this.object.setProperties({ backgroundColor: c.bg });
    this.icon.set(up ? "trending-up" : "trending-down");
    this.icon.style(12, c.fg);
    this.text.setProperties({ text: `${up ? "+" : "-"}${Math.abs(trend!.value!)}%`, color: c.fg });
  }
}

export const MetricIndicatorInline = defineXRComponent<{ value: string; subtext?: string; trend?: Trend }>((ctx) => {
  const object = new Container({ flexDirection: "row", alignItems: "center", gap: 8, flexWrap: "wrap" });
  const value = new Label(ctx.theme, "large-heavy");
  const trend = new TrendView(ctx);
  const sub = new Label(ctx.theme, "small");
  object.add(value.object, trend.object, sub.object);
  return {
    object,
    update(p) {
      value.set(p.value);
      trend.set(p.trend);
      sub.set(p.subtext);
    },
  };
});

export const MetricIndicatorWithStrikethrough = defineXRComponent<{ value: string; subtext?: string; previousValue?: string; trend?: Trend }>((ctx) => {
  const object = new Container({ flexDirection: "column", gap: 4 });
  const line = new Container({ flexDirection: "row", alignItems: "center", gap: 8, flexWrap: "wrap" });
  const value = new Label(ctx.theme, "large-heavy");
  // uikit text has no strike-through: a rule laid over the old price does it.
  const prev = new Container({ flexDirection: "row" });
  const prevText = new Text({ text: "", fontSize: ctx.theme.font.m, color: ctx.theme.color.muted });
  const strike = new Container({ positionType: "absolute", positionLeft: 0, positionRight: 0, positionTop: "52%", height: 1.5, backgroundColor: ctx.theme.color.muted });
  prev.add(prevText, strike);
  const trend = new TrendView(ctx);
  line.add(value.object, prev, trend.object);
  const sub = new Label(ctx.theme, "small");
  object.add(line, sub.object);
  return {
    object,
    update(p) {
      value.set(p.value);
      prevText.setProperties({ text: p.previousValue ?? "" });
      prev.setProperties({ display: p.previousValue ? "flex" : "none" });
      trend.set(p.trend);
      sub.set(p.subtext);
    },
  };
});

// ─── Card items ──────────────────────────────────────────────────────────────

const cardBase = (ctx: XRContext) =>
  new Container({
    flexDirection: "column",
    gap: 10,
    padding: 14,
    borderRadius: ctx.theme.radius.m,
    backgroundColor: ctx.theme.color.surface,
    borderWidth: 1,
    borderColor: ctx.theme.color.border,
    width: "100%",
    flexGrow: 1,
  });

export const SnippetCardItem = defineXRComponent<{ lhs?: unknown; rhs?: unknown }>((ctx) => {
  const object = cardBase(ctx);
  object.setProperties({ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 });
  const left = new Container({ flexShrink: 1, minWidth: 0 });
  const right = new Container({ flexShrink: 0, alignItems: "flex-end" });
  object.add(left, right);
  const l = ctx.slot(left);
  const r = ctx.slot(right);
  return {
    object,
    update(p) {
      l.set(p.lhs);
      r.set(p.rhs);
    },
  };
});

export const OverviewCardItem = defineXRComponent<{ top?: unknown; bottom?: unknown }>((ctx) => {
  const object = cardBase(ctx);
  object.setProperties({ justifyContent: "space-between", gap: 14 });
  const top = new Container({ flexDirection: "column" });
  const bottom = new Container({ flexDirection: "column" });
  object.add(top, bottom);
  const t = ctx.slot(top);
  const b = ctx.slot(bottom);
  return {
    object,
    update(p) {
      t.set(p.top);
      b.set(p.bottom);
    },
  };
});

export const ContextCardItem = defineXRComponent<{ title?: unknown; body?: string; bgColor?: "gray"; bgImageSrc?: string; bgImageAlt?: string }>((ctx) => {
  const object = cardBase(ctx);
  const bg = new UiImage({ positionType: "absolute", inset: 0, objectFit: "cover", borderRadius: ctx.theme.radius.m, opacity: 0.25 });
  const titleBox = new Container({ flexDirection: "row" });
  const titleText = new Label(ctx.theme, "small");
  titleBox.add(titleText.object);
  const tagSlot = ctx.slot(titleBox);
  const body = new MarkdownView(ctx.theme, "small-heavy");
  object.add(bg, titleBox, body.object);
  return {
    object,
    update(p) {
      object.setProperties({ backgroundColor: p.bgColor === "gray" ? ctx.theme.color.sunk : "#fbefe8", borderWidth: 0 });
      bg.setProperties({ src: imageSrc(ctx, p.bgImageSrc), display: p.bgImageSrc ? "flex" : "none" });
      if (isElementNode(p.title)) {
        titleText.set("");
        tagSlot.set(p.title);
      } else {
        tagSlot.set(null);
        titleText.set(typeof p.title === "string" ? p.title : "");
      }
      body.set(p.body ?? "");
    },
  };
});

export const CompositeCardItem = defineXRComponent<{ header?: unknown; body?: unknown[]; footer?: { price?: unknown; button?: unknown } }>((ctx) => {
  const object = cardBase(ctx);
  object.setProperties({ gap: 12 });
  const header = new Container({ flexDirection: "column" });
  const body = new Container({ flexDirection: "column", gap: 10, flexGrow: 1 });
  const footer = new Container({ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10, paddingTop: 10, borderTopWidth: 1, borderColor: ctx.theme.color.border });
  const price = new Container({ flexDirection: "column" });
  const button = new Container({ flexDirection: "row" });
  footer.add(price, button);
  object.add(header, body, footer);
  const h = ctx.slot(header);
  const b = ctx.slot(body);
  const pr = ctx.slot(price);
  const bt = ctx.slot(button);
  return {
    object,
    update(p) {
      h.set(p.header);
      b.set(p.body);
      pr.set(p.footer?.price);
      bt.set(p.footer?.button);
      footer.setProperties({ display: p.footer?.price || p.footer?.button ? "flex" : "none" });
    },
  };
});

export const VisualCardItem = defineXRComponent<{ body?: unknown; tag?: unknown; bgImageSrc?: string; bgImageAlt?: string }>((ctx) => {
  const object = new Container({
    flexDirection: "column",
    justifyContent: "space-between",
    height: 240,
    width: "100%",
    padding: 12,
    borderRadius: ctx.theme.radius.l,
    backgroundColor: "#3a3532",
    overflow: "hidden",
  });
  const bg = new UiImage({ positionType: "absolute", inset: 0, objectFit: "cover" });
  const tagBox = new Container({ flexDirection: "row", transformTranslateZ: 4 });
  const panel = new Container({ flexDirection: "column", padding: 12, borderRadius: ctx.theme.radius.m, backgroundColor: ctx.theme.color.surface, transformTranslateZ: 8 });
  object.add(bg, tagBox, panel);
  const tag = ctx.slot(tagBox);
  const body = ctx.slot(panel);
  return {
    object,
    update(p) {
      bg.setProperties({ src: imageSrc(ctx, p.bgImageSrc) });
      tag.set(p.tag);
      body.set(p.body);
    },
  };
});

// ─── Card blocks ─────────────────────────────────────────────────────────────

const stringProp = (value: unknown, key: string): string | undefined => {
  const v = isElementNode(value) ? (value.props as Record<string, unknown>)[key] : undefined;
  return typeof v === "string" ? v : undefined;
};

/** react-ui's withItemContext: the clicked card's details travel with the block's action. */
export function withItemContext(action: unknown, itemContext: Record<string, unknown>): unknown {
  const context = Object.fromEntries(Object.entries(itemContext).filter(([, v]) => v !== undefined));
  if (action == null) return { type: BuiltinActionType.ContinueConversation, params: context };
  const plan = action as ActionPlan;
  if (Array.isArray(plan.steps)) {
    if (!Object.keys(context).length) return action;
    const suffix = `Selected item: ${JSON.stringify(context)}`;
    return {
      ...plan,
      steps: plan.steps.map((step) => {
        if (step.type !== ACTION_STEPS.ToAssistant) return step;
        const s = step as { context?: unknown };
        if (s.context == null) return { ...step, context: suffix };
        const existing = typeof s.context === "string" ? s.context : JSON.stringify(s.context);
        return { ...step, context: `${existing}\n${suffix}` };
      }),
    };
  }
  const legacy = action as { type?: string; params?: Record<string, unknown>; url?: string; context?: string };
  return {
    type: legacy.type ?? BuiltinActionType.ContinueConversation,
    params: {
      ...(legacy.params ?? {}),
      ...(legacy.url !== undefined ? { url: legacy.url } : {}),
      ...(legacy.context ? { context: legacy.context } : {}),
      ...context,
    },
  };
}

type ClickInfo = (item: ElementNode, index: number) => { label: string; context: Record<string, unknown> };

function cardBlock(opts: { perRow: number; carouselWidth: number; click: ClickInfo }) {
  return defineXRComponent<{ items?: unknown[]; layout?: "grid" | "carousel"; action?: unknown; gap?: number | string }>((ctx) => {
    const object = new Container({ flexDirection: "row", width: "100%" });
    const cells: { root: Container; slot: Slot }[] = [];
    let action: unknown;
    return {
      object,
      update(p) {
        action = p.action;
        const carousel = p.layout === "carousel";
        const gap = typeof p.gap === "number" ? p.gap : 12;
        object.setProperties({ flexWrap: carousel ? "no-wrap" : "wrap", overflow: carousel ? "scroll" : "visible", gap, paddingBottom: carousel ? 8 : 0 });
        const items = (p.items ?? []).filter(isElementNode);
        const width = `${(100 - (opts.perRow - 1) * 2.4) / opts.perRow}%` as const;
        items.forEach((item, i) => {
          let cell = cells[i];
          if (!cell) {
            const root = new Container({ flexDirection: "column", flexShrink: 0, transformTranslateZ: ctx.theme.lift.control });
            object.add(root);
            cells[i] = cell = { root, slot: ctx.slot(root) };
          }
          const clickable = !!action && !ctx.isStreaming;
          cell.root.setProperties({
            width: carousel ? opts.carouselWidth : width,
            cursor: clickable ? "pointer" : "default",
            hover: clickable ? { transformTranslateZ: ctx.theme.lift.card + 6 } : {},
            onClick: () => {
              if (!action || ctx.isStreaming) return;
              const info = opts.click(item, i);
              ctx.triggerAction(info.label, withItemContext(action, info.context));
            },
          });
          cell.slot.set(item);
        });
        for (const c of cells.splice(items.length)) {
          c.slot.clear();
          disposeObject(c.root);
        }
      },
    };
  });
}

const propsOf = (item: ElementNode) => item.props as Record<string, unknown>;

export const SnippetCardBlock = cardBlock({
  perRow: 2,
  carouselWidth: 260,
  click: (item, i) => {
    const { id, lhs, rhs } = propsOf(item);
    return {
      label: stringProp(lhs, "title") ?? (id as string) ?? `Snippet card ${i + 1}`,
      context: { itemIndex: i, itemId: id, itemTitle: stringProp(lhs, "title"), itemSubtitle: stringProp(lhs, "subtitle"), itemValue: stringProp(rhs, "value") },
    };
  },
});

export const OverviewCardBlock = cardBlock({
  perRow: 3,
  carouselWidth: 200,
  click: (item, i) => {
    const { id, top, bottom } = propsOf(item);
    const title = stringProp(top, "title") ?? stringProp(top, "value");
    return { label: title ?? (id as string) ?? `Overview card ${i + 1}`, context: { itemIndex: i, itemId: id, itemTitle: title, itemValue: stringProp(bottom, "value") } };
  },
});

export const ContextCardBlock = cardBlock({
  perRow: 2,
  carouselWidth: 260,
  click: (item, i) => {
    const { id, title, body } = propsOf(item);
    const t = typeof title === "string" ? title : stringProp(title, "text");
    return { label: t ?? (id as string) ?? `Context card ${i + 1}`, context: { itemIndex: i, itemId: id, itemTitle: t, itemBody: body } };
  },
});

export const CompositeCardBlock = cardBlock({
  perRow: 2,
  carouselWidth: 300,
  click: (item, i) => {
    const { id, header } = propsOf(item);
    const title = stringProp(header, "title") ?? stringProp(header, "value");
    const imageAlt = stringProp(header, "alt");
    return { label: title || imageAlt || (id as string) || `Composite card ${i + 1}`, context: { itemIndex: i, itemId: id, itemHeaderTitle: title } };
  },
});

export const VisualCardBlock = cardBlock({
  perRow: 2,
  carouselWidth: 260,
  click: (item, i) => {
    const { id, body, tag } = propsOf(item);
    const title = stringProp(body, "value");
    return { label: title ?? (id as string) ?? `Visual card ${i + 1}`, context: { itemIndex: i, itemId: id, itemTitle: title, itemTag: stringProp(tag, "text") } };
  },
});
