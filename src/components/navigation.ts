// Tabs (+ TabItem), Accordion (+ AccordionItem), Carousel, Modal.
import { Container, Text } from "@pmndrs/uikit";
import { disposeObject } from "../reconcile";
import { defineXRComponent, type Slot } from "../types";
import { IconView } from "./icon";
import { Label, surfaceStyle, textStyle } from "./kit";

type ItemProps = { value?: string; trigger?: string; content?: unknown };
const itemsOf = (items: unknown): ItemProps[] =>
  (Array.isArray(items) ? items : [])
    .map((i) => (i as { props?: ItemProps })?.props)
    .filter((p): p is ItemProps => !!p && p.value != null);

export const Tabs = defineXRComponent<{ items?: unknown[] }>((ctx) => {
  const object = new Container({ flexDirection: "column", gap: 12, width: "100%" });
  const bar = new Container({
    flexDirection: "row",
    gap: 4,
    padding: 4,
    borderRadius: ctx.theme.radius.m,
    backgroundColor: ctx.theme.color.sunk,
    alignSelf: "flex-start",
    flexWrap: "wrap",
  });
  const panels = new Container({ flexDirection: "column", width: "100%" });
  object.add(bar, panels);
  const triggers: { root: Container; label: Text }[] = [];
  const contents: { root: Container; slot: Slot }[] = [];
  let active = "";
  let shown = "";
  let touched = false;
  // When the shown tab changes, the panel area keeps its height instead of dropping at once (a
  // streamed reply moves to each new tab as the model starts writing it, when it is still
  // short). While streaming it holds until the new tab's content is as tall; after that it eases
  // to the content's height.
  const EASE_MS = 350;
  let hold = 0; // the height being held (0: none)
  let from = 0;
  let elapsed = 0;
  let target: Container | undefined;
  const settle = (dt: number) => {
    const goal = target?.size.peek()?.[1] ?? 0;
    if (ctx.isStreaming && goal < hold) return true;
    elapsed += dt;
    const t = Math.min(1, elapsed / EASE_MS);
    hold = goal + (from - goal) * (1 - t) ** 3; // ease-out
    const done = t >= 1 || hold - goal < 1;
    if (done) hold = 0;
    panels.setProperties({ minHeight: hold });
    return !done;
  };
  let sizes: Record<string, number> | null = null;
  return {
    object,
    update(props) {
      const items = itemsOf(props.items);
      if (items.length && !items.some((i) => i.value === active)) active = items[0].value!;
      // While streaming, follow the tab the model is writing into (react-ui does the same).
      if (!touched) {
        const next: Record<string, number> = {};
        let grown: string | null = null;
        for (const item of items) {
          const size = JSON.stringify(item.content ?? null).length;
          next[item.value!] = size;
          if (size > (sizes?.[item.value!] ?? 0)) grown = item.value!;
        }
        if (sizes && ctx.isStreaming && grown) active = grown;
        sizes = next;
      }
      items.forEach((item, i) => {
        let t = triggers[i];
        if (!t) {
          const root = new Container({ paddingX: 14, paddingY: 7, borderRadius: ctx.theme.radius.s, cursor: "pointer", flexShrink: 0 });
          const label = new Text({ ...textStyle(ctx.theme, "label"), text: "" });
          root.add(label);
          bar.add(root);
          triggers[i] = t = { root, label };
          const root2 = new Container({ flexDirection: "column", gap: 12, width: "100%" });
          panels.add(root2);
          contents[i] = { root: root2, slot: ctx.slot(root2) };
        }
        const on = item.value === active;
        t.label.setProperties({ text: item.trigger ?? item.value ?? "", color: on ? ctx.theme.color.text : ctx.theme.color.muted });
        t.root.setProperties({
          backgroundColor: on ? ctx.theme.color.surface : undefined,
          transformTranslateZ: on ? ctx.theme.lift.control : 0,
          hover: on ? {} : { backgroundColor: ctx.theme.color.surface },
          onClick: () => {
            touched = true;
            active = item.value!;
            ctx.invalidate();
          },
        });
        if (on && shown !== active) {
          const height = shown ? (panels.size.peek()?.[1] ?? 0) : 0;
          shown = active;
          target = contents[i].root;
          if (height > hold) {
            const running = hold > 0;
            hold = from = height;
            elapsed = 0;
            panels.setProperties({ minHeight: hold });
            if (!running) ctx.onFrame(settle);
          }
        }
        contents[i].root.setProperties({ display: on ? "flex" : "none" });
        contents[i].slot.set(item.content);
      });
      for (const t of triggers.splice(items.length)) disposeObject(t.root);
      for (const c of contents.splice(items.length)) {
        c.slot.clear();
        disposeObject(c.root);
      }
    },
  };
});

export const Accordion = defineXRComponent<{ items?: unknown[] }>((ctx) => {
  const object = new Container({
    flexDirection: "column",
    width: "100%",
    borderWidth: 1,
    borderColor: ctx.theme.color.border,
    borderRadius: ctx.theme.radius.m,
    overflow: "hidden",
  });
  const rows: { root: Container; head: Container; title: Label; caret: IconView; body: Container; slot: Slot }[] = [];
  let open = "";
  return {
    object,
    update(props) {
      const items = itemsOf(props.items);
      items.forEach((item, i) => {
        let row = rows[i];
        if (!row) {
          const root = new Container({ flexDirection: "column", width: "100%" });
          const head = new Container({
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingX: 16,
            paddingY: 12,
            cursor: "pointer",
            hover: { backgroundColor: ctx.theme.color.sunk },
          });
          const title = new Label(ctx.theme, "small-heavy");
          const caret = new IconView(16, ctx.theme.color.muted);
          head.add(title.object, caret.object);
          const body = new Container({ flexDirection: "column", gap: 10, paddingX: 16, paddingBottom: 14, width: "100%" });
          root.add(head, body);
          object.add(root);
          rows[i] = row = { root, head, title, caret, body, slot: ctx.slot(body) };
        }
        const on = item.value === open;
        row.title.set(item.trigger ?? item.value);
        row.caret.set(on ? "chevron-up" : "chevron-down");
        row.root.setProperties({ borderTopWidth: i ? 1 : 0, borderColor: ctx.theme.color.border });
        row.head.setProperties({
          onClick: () => {
            open = open === item.value ? "" : item.value!;
            ctx.invalidate();
          },
        });
        row.body.setProperties({ display: on ? "flex" : "none" });
        row.slot.set(item.content);
      });
      for (const row of rows.splice(items.length)) {
        row.slot.clear();
        disposeObject(row.root);
      }
    },
  };
});

export const Carousel = defineXRComponent<{ children?: unknown[]; variant?: "card" | "sunk" }>((ctx) => {
  const object = new Container({ flexDirection: "column", gap: 8, width: "100%" });
  const track = new Container({ flexDirection: "row", gap: 12, width: "100%", overflow: "scroll", paddingBottom: 10, scrollbarWidth: 6 });
  const hint = new Text({ ...textStyle(ctx.theme, "small"), text: "" });
  object.add(track, hint);
  const slides: { root: Container; slot: Slot }[] = [];
  return {
    object,
    update(props) {
      const items = Array.isArray(props.children) ? props.children : [];
      items.forEach((slideValue, i) => {
        let slide = slides[i];
        if (!slide) {
          const root = new Container({ flexDirection: "column", gap: 10, width: 280, flexShrink: 0 });
          track.add(root);
          slides[i] = slide = { root, slot: ctx.slot(root) };
        }
        slide.root.setProperties({ ...surfaceStyle(ctx.theme, props.variant ?? "card"), transformTranslateZ: ctx.theme.lift.control });
        slide.slot.set(slideValue);
      });
      for (const s of slides.splice(items.length)) {
        s.slot.clear();
        disposeObject(s.root);
      }
      hint.setProperties({ text: items.length > 2 ? `${items.length} items · drag to scroll` : "", display: items.length > 2 ? "flex" : "none" });
    },
  };
});

const MODAL_WIDTHS = { sm: 420, md: 560, lg: 700 } as const;

export const Modal = defineXRComponent<{ title: string; open?: unknown; children?: unknown; size?: "sm" | "md" | "lg" }>((ctx) => {
  // The dialog floats over the whole panel, lifted towards the viewer; the element's own
  // place in the layout stays empty.
  const object = new Container({ display: "none" });
  const overlay = new Container({ alignItems: "center", justifyContent: "flex-start", paddingTop: 40, zIndexOffset: 10 });
  const backdrop = new Container({
    positionType: "absolute",
    inset: 0,
    backgroundColor: "#1d1a1b",
    opacity: 0.35,
    borderRadius: ctx.theme.radius.l,
  });
  const dialog = new Container({
    flexDirection: "column",
    gap: 14,
    padding: 20,
    backgroundColor: ctx.theme.color.surface,
    borderRadius: ctx.theme.radius.l,
    borderWidth: 1,
    borderColor: ctx.theme.color.border,
    transformTranslateZ: ctx.theme.lift.popover * 3,
    maxWidth: "92%",
  });
  const head = new Container({ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 });
  const title = new Label(ctx.theme, "title");
  const close = new Container({ width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center", cursor: "pointer", hover: { backgroundColor: ctx.theme.color.sunk } });
  const x = new IconView(18, ctx.theme.color.muted);
  x.set("x");
  close.add(x.object);
  head.add(title.object, close);
  const body = new Container({ flexDirection: "column", gap: 12 });
  dialog.add(head, body);
  overlay.add(backdrop, dialog);
  const slot = ctx.slot(body);
  let remove: (() => void) | undefined;
  let setOpen: (v: boolean) => void = () => {};
  backdrop.setProperties({ onClick: () => setOpen(false) });
  close.setProperties({ onClick: () => setOpen(false) });
  return {
    object,
    update(props) {
      const field = ctx.stateField<boolean | string>("open", props.open);
      const isOpen = field.value === true || field.value === "true";
      setOpen = (v) => field.setValue(v);
      title.set(props.title);
      dialog.setProperties({ width: MODAL_WIDTHS[props.size ?? "md"] ?? 560 });
      slot.set(props.children);
      if (isOpen && !remove) remove = ctx.portal(overlay);
      if (!isOpen && remove) {
        remove();
        remove = undefined;
      }
    },
    dispose() {
      remove?.();
      slot.clear();
      disposeObject(overlay);
    },
  };
});

/** Item types that only carry data for their parent (react-ui renders them as null too). */
export const dataOnly = defineXRComponent(() => {
  const object = new Container({ display: "none" });
  return { object, update() {} };
});
