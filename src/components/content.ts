// MarkDownRenderer, Callout, TextCallout, Image, ImageBlock, ImageGallery, CodeBlock,
// InlineHeader, Label, Steps (+ StepsItem).
import { Container, Image as UiImage, Text } from "@pmndrs/uikit";
import { defineXRComponent } from "../types";
import { IconView, tone } from "./icon";
import { Label as TextLabel, surfaceStyle, textStyle } from "./kit";
import { MarkdownView } from "./markdown";

export const MarkDownRenderer = defineXRComponent<{ textMarkdown: string; variant?: "clear" | "card" | "sunk" }>((ctx) => {
  const object = new Container({ flexDirection: "column", width: "100%" });
  const md = new MarkdownView(ctx.theme);
  object.add(md.object);
  return {
    object,
    update(props) {
      object.setProperties(surfaceStyle(ctx.theme, props.variant ?? "clear"));
      md.set(props.textMarkdown);
    },
  };
});

const CALLOUT_ICONS: Record<string, string> = {
  info: "info",
  success: "circle-check",
  warning: "triangle-alert",
  error: "circle-alert",
  danger: "circle-alert",
  neutral: "message-square",
};

function calloutBox(ctx: Parameters<Parameters<typeof defineXRComponent>[0]>[0]) {
  const object = new Container({
    flexDirection: "row",
    gap: 12,
    padding: 14,
    borderRadius: ctx.theme.radius.m,
    borderLeftWidth: 4,
    width: "100%",
    transformTranslateZ: 2,
  });
  const icon = new IconView(20);
  const body = new Container({ flexDirection: "column", gap: 4, flexGrow: 1, flexShrink: 1, minWidth: 0 });
  const title = new TextLabel(ctx.theme, "small-heavy");
  const description = new MarkdownView(ctx.theme, "small");
  body.add(title.object, description.object);
  object.add(icon.object, body);
  return {
    object,
    set(variant: string, t?: string, d?: string) {
      const c = tone(ctx.theme, variant === "neutral" ? undefined : variant);
      object.setProperties({ backgroundColor: c.bg, borderColor: c.fg });
      icon.set(CALLOUT_ICONS[variant] ?? "info");
      icon.style(20, c.fg);
      title.set(t);
      description.set(d ?? "");
    },
  };
}

export const Callout = defineXRComponent<{ variant: string; title: string; description: string; visible?: unknown }>((ctx) => {
  const box = calloutBox(ctx);
  let timer: ReturnType<typeof setTimeout> | undefined;
  return {
    object: box.object,
    update(props) {
      // visible is a $binding: shown while true, auto-hidden after 3 s (as react-ui does).
      const field = ctx.stateField<boolean | string>("visible", props.visible);
      const visible = field.isReactive ? field.value === true || field.value === "true" : true;
      box.object.setProperties({ display: visible ? "flex" : "none" });
      if (field.isReactive && visible && !timer) {
        timer = setTimeout(() => {
          timer = undefined;
          field.setValue(false);
        }, 3000);
      }
      if (!visible && timer) {
        clearTimeout(timer);
        timer = undefined;
      }
      box.set(props.variant ?? "info", props.title, props.description);
    },
    dispose() {
      if (timer) clearTimeout(timer);
    },
  };
});

export const TextCallout = defineXRComponent<{ variant?: string; title?: string; description?: string }>((ctx) => {
  const box = calloutBox(ctx);
  return {
    object: box.object,
    update(props) {
      box.set(props.variant ?? "neutral", props.title, props.description);
    },
  };
});

/** An image with a sunk placeholder (alt text) until it loads or when it has no URL. */
function imageView(ctx: Parameters<Parameters<typeof defineXRComponent>[0]>[0], height: number) {
  const object = new Container({
    width: "100%",
    height,
    borderRadius: ctx.theme.radius.m,
    backgroundColor: ctx.theme.color.sunk,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  });
  const alt = new Text({ ...textStyle(ctx.theme, "small"), positionType: "absolute", textAlign: "center", padding: 12 });
  const img = new UiImage({ width: "100%", height: "100%", objectFit: "cover" });
  object.add(alt, img);
  let src = "";
  return {
    object,
    set(nextSrc: unknown, altText: unknown) {
      const s = typeof nextSrc === "string" && /^(https?:|data:|\/)/.test(nextSrc) ? nextSrc : "";
      // The alt text stands in for a missing image (it would draw over a loaded one).
      alt.setProperties({ text: String(altText ?? "") || "Image", display: s ? "none" : "flex" });
      if (s !== src) {
        src = s;
        img.setProperties({ src: s || undefined, display: s ? "flex" : "none" });
      }
    },
  };
}

export const Image = defineXRComponent<{ alt: string; src?: string }>((ctx) => {
  const view = imageView(ctx, 220);
  return { object: view.object, update: (p) => view.set(p.src, p.alt) };
});

export const ImageBlock = defineXRComponent<{ src: string; alt?: string }>((ctx) => {
  const view = imageView(ctx, 260);
  return { object: view.object, update: (p) => view.set(p.src, p.alt) };
});

export const ImageGallery = defineXRComponent<{ images?: { src: string; alt?: string; details?: string }[] }>((ctx) => {
  const object = new Container({ flexDirection: "row", flexWrap: "wrap", gap: 10, width: "100%" });
  const tiles: { root: Container; view: ReturnType<typeof imageView>; caption: TextLabel }[] = [];
  let open = -1;
  const preview = imageView(ctx, 360);
  const previewBox = new Container({ width: "100%", flexDirection: "column", gap: 6, display: "none" });
  const previewCaption = new TextLabel(ctx.theme, "small");
  previewBox.add(preview.object, previewCaption.object);
  const outer = new Container({ flexDirection: "column", gap: 10, width: "100%" });
  outer.add(previewBox, object);
  let images: { src: string; alt?: string; details?: string }[] = [];
  const showPreview = () => {
    const img = images[open];
    previewBox.setProperties({ display: img ? "flex" : "none" });
    if (img) {
      preview.set(img.src, img.alt);
      previewCaption.set(img.details ?? img.alt ?? "");
    }
  };
  return {
    object: outer,
    update(props) {
      images = (props.images ?? []).filter((i) => i && typeof i === "object");
      images.forEach((image, i) => {
        let tile = tiles[i];
        if (!tile) {
          const root = new Container({ flexDirection: "column", gap: 4, width: "31.5%", cursor: "pointer" });
          const view = imageView(ctx, 130);
          const caption = new TextLabel(ctx.theme, "small");
          root.add(view.object, caption.object);
          root.setProperties({
            onClick: () => {
              open = open === i ? -1 : i;
              showPreview();
            },
          });
          object.add(root);
          tiles[i] = tile = { root, view, caption };
        }
        tile.view.set(image.src, image.alt);
        tile.caption.set(image.details ?? "");
      });
      for (const tile of tiles.splice(images.length)) tile.root.removeFromParent();
      showPreview();
    },
  };
});

export const CodeBlock = defineXRComponent<{ language: string; codeString: string }>((ctx) => {
  const object = new Container({
    flexDirection: "column",
    width: "100%",
    backgroundColor: "#24211f",
    borderRadius: ctx.theme.radius.m,
    overflow: "hidden",
    transformTranslateZ: 2,
  });
  const bar = new Container({ paddingX: 14, paddingY: 8, backgroundColor: "#302c29", flexDirection: "row" });
  const lang = new Text({ fontSize: ctx.theme.font.xs, color: "#b9b1a6", text: "" });
  bar.add(lang);
  const code = new Text({ fontSize: ctx.theme.font.s, color: "#efe9df", whiteSpace: "pre", lineHeight: "155%", padding: 14 });
  object.add(bar, code);
  return {
    object,
    update(props) {
      lang.setProperties({ text: props.language || "code" });
      code.setProperties({ text: props.codeString || " " });
    },
  };
});

export const InlineHeader = defineXRComponent<{ heading: string; description?: string }>((ctx) => {
  const object = new Container({ flexDirection: "column", gap: 2 });
  const heading = new TextLabel(ctx.theme, "small-heavy");
  const description = new TextLabel(ctx.theme, "small");
  object.add(heading.object, description.object);
  return {
    object,
    update(props) {
      heading.set(props.heading);
      description.set(props.description);
    },
  };
});

export const Label = defineXRComponent<{ text: string }>((ctx) => {
  const label = new TextLabel(ctx.theme, "label");
  return { object: label.object, update: (p) => label.set(p.text) };
});

export const Steps = defineXRComponent<{ items?: unknown[] }>((ctx) => {
  const object = new Container({ flexDirection: "column", gap: 0, width: "100%" });
  const rows: { root: Container; num: Text; title: TextLabel; details: MarkdownView; line: Container }[] = [];
  return {
    object,
    update(props) {
      const items = (props.items ?? []).map((i) => (i as { props?: { title?: string; details?: string } })?.props ?? {});
      items.forEach((item, i) => {
        let row = rows[i];
        if (!row) {
          const root = new Container({ flexDirection: "row", gap: 14 });
          const rail = new Container({ flexDirection: "column", alignItems: "center", flexShrink: 0 });
          const dot = new Container({
            width: 28,
            height: 28,
            borderRadius: 14,
            backgroundColor: ctx.theme.color.accent,
            alignItems: "center",
            justifyContent: "center",
            transformTranslateZ: 3,
          });
          const num = new Text({ fontSize: ctx.theme.font.s, fontWeight: "bold", color: ctx.theme.color.accentText, text: "" });
          dot.add(num);
          const line = new Container({ width: 2, flexGrow: 1, minHeight: 12, backgroundColor: ctx.theme.color.border });
          rail.add(dot, line);
          const body = new Container({ flexDirection: "column", gap: 4, paddingBottom: 16, flexGrow: 1, flexShrink: 1, minWidth: 0, paddingTop: 3 });
          const title = new TextLabel(ctx.theme, "small-heavy");
          const details = new MarkdownView(ctx.theme, "small");
          body.add(title.object, details.object);
          root.add(rail, body);
          object.add(root);
          rows[i] = row = { root, num, title, details, line };
        }
        row.num.setProperties({ text: String(i + 1) });
        row.title.set(item.title);
        row.details.set(item.details ?? "");
        row.line.setProperties({ display: i === items.length - 1 ? "none" : "flex" });
      });
      for (const row of rows.splice(items.length)) row.root.removeFromParent();
      if (rows.length) rows[rows.length - 1].line.setProperties({ display: "none" });
    },
  };
});
