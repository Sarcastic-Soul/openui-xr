// TagBlock, Tag, EntityList, ListBlock, ListItem.
import { Container, Image as UiImage, Text } from "@pmndrs/uikit";
import type { XRTheme } from "../theme";
import { disposeObject } from "../reconcile";
import { defineXRComponent, type XRContext } from "../types";
import { IconView, iconProps, tone } from "./icon";
import { Label, clickWhen, imageSrc } from "./kit";

const TAG_SIZES = { sm: { font: 12, py: 2, px: 8, icon: 12 }, md: { font: 13, py: 4, px: 10, icon: 14 }, lg: { font: 15, py: 6, px: 12, icon: 16 } };

/** A rounded tag; set() restyles it. */
export class TagView {
  readonly object: Container;
  private readonly icon = new IconView(14);
  private readonly label: Text;
  constructor(private readonly theme: XRTheme) {
    this.object = new Container({ flexDirection: "row", alignItems: "center", gap: 5, borderRadius: 999, flexShrink: 0 });
    this.label = new Text({ text: "", fontWeight: "medium" });
    this.object.add(this.icon.object, this.label);
  }
  set(text: unknown, opts: { size?: string; variant?: string; icon?: unknown } = {}) {
    const s = TAG_SIZES[(opts.size as keyof typeof TAG_SIZES) ?? "md"] ?? TAG_SIZES.md;
    const c = tone(this.theme, opts.variant);
    this.object.setProperties({ paddingX: s.px, paddingY: s.py, backgroundColor: c.bg });
    this.label.setProperties({ text: String(text ?? ""), fontSize: s.font, color: c.fg });
    const icon = iconProps(opts.icon);
    this.icon.object.setProperties({ display: icon ? "flex" : "none" });
    if (icon) {
      this.icon.set(icon.name, icon.category);
      this.icon.style(s.icon, c.fg);
    }
  }
}

export const Tag = defineXRComponent<{ text: string; icon?: unknown; size?: string; variant?: string }>((ctx) => {
  const tag = new TagView(ctx.theme);
  return { object: tag.object, update: (p) => tag.set(p.text, p) };
});

export const TagBlock = defineXRComponent<{ tags?: string[]; size?: string }>((ctx) => {
  const object = new Container({ flexDirection: "row", flexWrap: "wrap", gap: 6 });
  const tags: TagView[] = [];
  return {
    object,
    update(props) {
      const list = (props.tags ?? []).filter((t) => t != null);
      list.forEach((t, i) => {
        if (!tags[i]) {
          tags[i] = new TagView(ctx.theme);
          object.add(tags[i].object);
        }
        tags[i].set(t, { size: props.size });
      });
      for (const t of tags.splice(list.length)) disposeObject(t.object);
    },
  };
});

type Row = { left: string; right: string; rightVariant?: "text" | "number" };

export const EntityList = defineXRComponent<{ rows?: Row[]; size?: "small" | "default"; header?: Row; footer?: Row }>((ctx) => {
  const object = new Container({ flexDirection: "column", width: "100%" });
  const views: { root: Container; left: Text; right: Text }[] = [];
  return {
    object,
    update(props) {
      const small = props.size === "small";
      const rows: (Row & { kind: "header" | "row" | "footer" })[] = [
        ...(props.header && !small ? [{ ...props.header, kind: "header" as const }] : []),
        ...(props.rows ?? []).filter(Boolean).map((r) => ({ ...r, kind: "row" as const })),
        ...(props.footer && !small ? [{ ...props.footer, kind: "footer" as const }] : []),
      ];
      rows.forEach((row, i) => {
        let v = views[i];
        if (!v) {
          const root = new Container({ flexDirection: "row", justifyContent: "space-between", gap: 16, width: "100%" });
          const left = new Text({ text: "", flexShrink: 1, minWidth: 0 });
          const right = new Text({ text: "", textAlign: "right", flexShrink: 0 });
          root.add(left, right);
          object.add(root);
          views[i] = v = { root, left, right };
        }
        const strong = row.kind !== "row";
        const font = small ? ctx.theme.font.s : ctx.theme.font.m;
        v.root.setProperties({
          paddingY: small ? 6 : 10,
          borderTopWidth: row.kind === "footer" ? 1 : 0,
          borderBottomWidth: row.kind === "header" || (row.kind === "row" && rows[i + 1]?.kind === "row") ? 1 : 0,
          borderColor: ctx.theme.color.border,
        });
        v.left.setProperties({ text: row.left ?? "", fontSize: font, color: strong ? ctx.theme.color.text : ctx.theme.color.muted, fontWeight: strong ? "bold" : "normal" });
        v.right.setProperties({ text: row.right ?? "", fontSize: font, color: ctx.theme.color.text, fontWeight: strong || row.rightVariant === "number" ? "semi-bold" : "normal" });
      });
      for (const v of views.splice(rows.length)) disposeObject(v.root);
    },
  };
});

type ListItemProps = { title: string; subtitle?: string; image?: { src: string; alt: string }; actionLabel?: string; action?: unknown };

/** One list row: number or image, title and subtitle, and an optional action label. */
class ListRow {
  readonly object: Container;
  private readonly badge: Container;
  private readonly num: Text;
  private readonly img: UiImage<any>;
  private readonly title: Label;
  private readonly subtitle: Label;
  private readonly cta: Label;
  private props: ListItemProps = { title: "" };
  constructor(private readonly ctx: XRContext) {
    const t = ctx.theme;
    this.object = new Container({ flexDirection: "row", alignItems: "center", gap: 12, paddingY: 10, paddingX: 8, borderRadius: t.radius.s, width: "100%" });
    this.badge = new Container({ width: 32, height: 32, borderRadius: t.radius.s, backgroundColor: t.color.sunk, alignItems: "center", justifyContent: "center", flexShrink: 0, overflow: "hidden" });
    this.num = new Text({ text: "", fontSize: t.font.s, fontWeight: "bold", color: t.color.accent });
    this.img = new UiImage({ width: "100%", height: "100%", objectFit: "cover" });
    this.badge.add(this.num, this.img);
    const body = new Container({ flexDirection: "column", gap: 2, flexGrow: 1, flexShrink: 1, minWidth: 0 });
    this.title = new Label(t, "small-heavy");
    this.subtitle = new Label(t, "small");
    body.add(this.title.object, this.subtitle.object);
    this.cta = new Label(t, "small", "", { color: t.color.accent, fontWeight: "semi-bold", flexShrink: 0 });
    this.object.add(this.badge, body, this.cta.object);
    this.object.setProperties({
      onClick: clickWhen(
        () => !ctx.isStreaming && !!this.props.action,
        () => ctx.triggerAction(this.props.title, this.props.action),
      ),
    });
  }
  set(props: ListItemProps, index: number, variant: "number" | "image" = "number", small = false) {
    this.props = props;
    const image = variant === "image" && props.image?.src;
    this.badge.setProperties({ width: small ? 24 : 32, height: small ? 24 : 32 });
    this.num.setProperties({ text: String(index + 1), display: image ? "none" : "flex" });
    this.img.setProperties({ src: imageSrc(this.ctx, image), display: image ? "flex" : "none" });
    this.title.set(props.title);
    this.subtitle.set(small ? "" : props.subtitle);
    const clickable = !!props.action;
    this.cta.set(clickable ? (props.actionLabel ?? "Open") : "");
    this.object.setProperties({
      paddingY: small ? 6 : 10,
      cursor: clickable ? "pointer" : "default",
      hover: clickable ? { backgroundColor: this.ctx.theme.color.sunk } : {},
    });
  }
}

export const ListBlock = defineXRComponent<{ items?: unknown[]; variant?: "number" | "image"; size?: "default" | "small" }>((ctx) => {
  const object = new Container({ flexDirection: "column", width: "100%" });
  const rows: ListRow[] = [];
  return {
    object,
    update(props) {
      const items = (props.items ?? []).map((i) => (i as { props?: ListItemProps })?.props).filter((p): p is ListItemProps => !!p);
      items.forEach((item, i) => {
        if (!rows[i]) {
          rows[i] = new ListRow(ctx);
          object.add(rows[i].object);
        }
        rows[i].set(item, i, props.variant, props.size === "small");
      });
      for (const r of rows.splice(items.length)) disposeObject(r.object);
    },
  };
});

export const ListItem = defineXRComponent<ListItemProps>((ctx) => {
  const row = new ListRow(ctx);
  return { object: row.object, update: (p) => row.set(p, 0, p.image ? "image" : "number") };
});

