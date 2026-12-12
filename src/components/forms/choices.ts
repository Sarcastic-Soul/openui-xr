// CheckBoxGroup, RadioGroup, SwitchGroup, Chips and OptionCards.
import { isElementNode } from "@openuidev/lang-core";
import { Container, Text, Image as UiImage } from "@pmndrs/uikit";
import { disposeObject } from "../../reconcile";
import { defineXRComponent, type XRContext } from "../../types";
import { IconView, iconProps } from "../icon";
import { Label, imageSrc } from "../kit";
import { FieldRules } from "./fields";

// ─── Checkbox, radio and switch groups ───────────────────────────────────────

type Choice = { name?: string; value?: string; label?: string; description?: string; defaultChecked?: boolean };
const choicesOf = (items: unknown): Choice[] =>
  (Array.isArray(items) ? items : []).map((i) => (i as { props?: Choice })?.props).filter((c): c is Choice => !!c);

/** A row with a control on the left (box, dot or switch) and a label + description. */
class ChoiceRow {
  readonly object: Container;
  private readonly control: Container;
  private readonly mark: Container;
  private readonly check: IconView;
  private readonly title: Label;
  private readonly description: Label;
  constructor(private readonly ctx: XRContext, private readonly kind: "box" | "radio" | "switch") {
    const t = ctx.theme;
    this.object = new Container({ flexDirection: "row", gap: 10, alignItems: "flex-start", paddingY: 4, cursor: "pointer" });
    const sw = kind === "switch";
    this.control = new Container({
      width: sw ? 38 : 20,
      height: sw ? 22 : 20,
      borderRadius: kind === "box" ? 5 : 11,
      borderWidth: 1.5,
      borderColor: t.color.border,
      alignItems: "center",
      justifyContent: sw ? "flex-start" : "center",
      padding: sw ? 2 : 0,
      flexShrink: 0,
      marginTop: 1,
    });
    this.mark = new Container({ width: sw ? 16 : 10, height: sw ? 16 : 10, borderRadius: 8, backgroundColor: t.color.accentText });
    this.check = new IconView(14, t.color.accentText);
    this.check.set("check");
    if (kind === "box") this.control.add(this.check.object);
    else this.control.add(this.mark);
    const texts = new Container({ flexDirection: "column", gap: 2, flexShrink: 1, minWidth: 0 });
    this.title = new Label(t, "label");
    this.description = new Label(t, "small");
    texts.add(this.title.object, this.description.object);
    this.object.add(this.control, texts);
  }
  set(c: Choice, on: boolean, onToggle: () => void) {
    const t = this.ctx.theme;
    const disabled = this.ctx.isStreaming;
    this.title.set(c.label);
    this.description.set(c.description);
    this.control.setProperties({
      backgroundColor: on ? t.color.accent : this.kind === "switch" ? t.color.sunk : t.color.surface,
      borderColor: on ? t.color.accent : t.color.border,
      justifyContent: this.kind === "switch" ? (on ? "flex-end" : "flex-start") : "center",
      transformTranslateZ: on ? t.lift.control : 0,
    });
    this.mark.setProperties({ display: this.kind === "switch" || on ? "flex" : "none", backgroundColor: this.kind === "switch" ? t.color.surface : t.color.accentText });
    this.check.object.setProperties({ display: on ? "flex" : "none" });
    this.object.setProperties({ opacity: disabled ? 0.6 : 1, onClick: () => !disabled && onToggle() });
  }
}

function toggleGroup(kind: "box" | "switch") {
  return defineXRComponent<{ name: string; items?: unknown[]; rules?: unknown; value?: unknown; variant?: "clear" | "card" | "sunk" }>((ctx) => {
    const object = new Container({ flexDirection: "column", gap: 6, width: "100%" });
    const rows: ChoiceRow[] = [];
    const rules = new FieldRules(ctx);
    return {
      object,
      update(p) {
        const field = ctx.stateField<Record<string, boolean>>(p.name, p.value);
        const items = choicesOf(p.items).filter((c) => c.name != null);
        const aggregate = () => {
          const stored = ctx.stateField<Record<string, boolean>>(p.name, p.value).value;
          const result: Record<string, boolean> = {};
          for (const item of items) result[item.name!] = stored?.[item.name!] ?? item.defaultChecked ?? false;
          return result;
        };
        if (kind === "box") rules.sync(field.name, p.rules, () => ctx.stateField(p.name, p.value).value);
        if (kind === "switch") {
          const v = p.variant ?? "clear";
          object.setProperties(
            v === "clear"
              ? { padding: 0, backgroundColor: undefined, borderWidth: 0 }
              : { padding: 12, borderRadius: ctx.theme.radius.m, backgroundColor: v === "sunk" ? ctx.theme.color.sunk : ctx.theme.color.surface, borderWidth: v === "card" ? 1 : 0, borderColor: ctx.theme.color.border },
          );
        }
        const agg = aggregate();
        items.forEach((item, i) => {
          if (!rows[i]) {
            rows[i] = new ChoiceRow(ctx, kind);
            object.add(rows[i].object);
          }
          rows[i].set(item, agg[item.name!], () => {
            const next = { ...aggregate(), [item.name!]: !aggregate()[item.name!] };
            field.setValue(next);
            if (kind === "box") rules.validate(field.name, next);
          });
        });
        for (const r of rows.splice(items.length)) disposeObject(r.object);
      },
      dispose: () => rules.release(),
    };
  });
}
export const CheckBoxGroup = toggleGroup("box");
export const SwitchGroup = toggleGroup("switch");

export const RadioGroup = defineXRComponent<{ name: string; items?: unknown[]; defaultValue?: string; rules?: unknown; value?: unknown }>((ctx) => {
  const object = new Container({ flexDirection: "column", gap: 6, width: "100%" });
  const rows: ChoiceRow[] = [];
  const rules = new FieldRules(ctx);
  return {
    object,
    update(p) {
      const field = ctx.stateField<string>(p.name, p.value);
      rules.sync(field.name, p.rules, () => ctx.stateField(p.name, p.value).value);
      const value = field.value ?? p.defaultValue;
      const items = choicesOf(p.items).filter((c) => c.value != null);
      items.forEach((item, i) => {
        if (!rows[i]) {
          rows[i] = new ChoiceRow(ctx, "radio");
          object.add(rows[i].object);
        }
        rows[i].set(item, item.value === value, () => {
          field.setValue(item.value!);
          rules.validate(field.name, item.value);
        });
      });
      for (const r of rows.splice(items.length)) disposeObject(r.object);
    },
    dispose: () => rules.release(),
  };
});

// ─── Chips and OptionCards (single or multiple selection) ────────────────────

type SelectionType = "single" | "multiple";
const onlyStrings = (v: unknown[]) => v.filter((x): x is string => typeof x === "string");

/** react-ui's normalizeSelection: the stored value (or the default) as a list. */
export function normalizeSelection(type: SelectionType, stored: unknown, def: unknown): string[] {
  if (type === "single") {
    for (const v of [stored, def]) {
      if (typeof v === "string") return v ? [v] : [];
      if (Array.isArray(v) && typeof v[0] === "string") return v[0] ? [v[0]] : [];
    }
    return [];
  }
  if (Array.isArray(stored)) return onlyStrings(stored);
  if (typeof stored === "string") return stored ? [stored] : [];
  if (Array.isArray(def)) return onlyStrings(def);
  if (typeof def === "string") return def ? [def] : [];
  return [];
}

function storedDefault(type: SelectionType, def: unknown): string | string[] | undefined {
  if (type === "single") {
    if (typeof def === "string") return def || undefined;
    if (Array.isArray(def) && typeof def[0] === "string") return def[0] || undefined;
    return undefined;
  }
  if (Array.isArray(def)) return onlyStrings(def);
  if (typeof def === "string") return def ? [def] : [];
  return undefined;
}

type SelectProps = { name: string; type?: SelectionType; items?: unknown[]; rules?: unknown; defaultValue?: string | string[] };

/** Shared logic of Chips and OptionCards: selection, default hydration, rules. */
function selectionField(ctx: XRContext) {
  const rules = new FieldRules(ctx);
  return {
    rules,
    sync(p: SelectProps) {
      const type: SelectionType = p.type === "multiple" ? "multiple" : "single";
      const name = p.name;
      const existing = ctx.view.getFieldValue(ctx.scope.formName, name);
      const selection = normalizeSelection(type, existing, p.defaultValue);
      if (!ctx.isStreaming) ctx.applyDefault(name, existing, storedDefault(type, p.defaultValue));
      rules.sync(name, p.rules, () => {
        const v = normalizeSelection(type, ctx.view.getFieldValue(ctx.scope.formName, name), p.defaultValue);
        return type === "single" ? v[0] : v;
      });
      const toggle = (value: string, componentType: string) => {
        if (ctx.isStreaming) return;
        const next = type === "single" ? (selection[0] === value ? [] : [value]) : selection.includes(value) ? selection.filter((v) => v !== value) : [...selection, value];
        const stored = type === "single" ? (next[0] ?? undefined) : next;
        ctx.view.setFieldValue(ctx.scope.formName, componentType, name, stored, true);
        rules.validate(name, type === "single" ? (next[0] ?? "") : next);
      };
      return { selection, toggle };
    },
  };
}

type ChipProps = { value: string; label: string; icon?: unknown; disabled?: boolean };

export const Chips = defineXRComponent<SelectProps>((ctx) => {
  const t = ctx.theme;
  const object = new Container({ flexDirection: "row", flexWrap: "wrap", gap: 8, width: "100%" });
  const chips: { root: Container; icon: IconView; label: Text }[] = [];
  const sel = selectionField(ctx);
  return {
    object,
    update(p) {
      const { selection, toggle } = sel.sync(p);
      const items = (p.items ?? []).map((i) => (i as { props?: ChipProps })?.props).filter((c): c is ChipProps => !!c && c.value != null);
      items.forEach((item, i) => {
        let chip = chips[i];
        if (!chip) {
          const root = new Container({ flexDirection: "row", alignItems: "center", gap: 6, paddingX: 12, paddingY: 6, borderRadius: 999, borderWidth: 1, cursor: "pointer" });
          const icon = new IconView(14);
          const label = new Text({ text: "", fontSize: t.font.s, fontWeight: "medium" });
          root.add(icon.object, label);
          object.add(root);
          chips[i] = chip = { root, icon, label };
        }
        const on = selection.includes(item.value);
        const disabled = item.disabled || ctx.isStreaming;
        const ip = iconProps(item.icon);
        chip.icon.object.setProperties({ display: ip ? "flex" : "none" });
        if (ip) chip.icon.set(ip.name, ip.category);
        chip.icon.style(14, on ? t.color.accentText : t.color.text);
        chip.label.setProperties({ text: item.label ?? item.value, color: on ? t.color.accentText : t.color.text });
        chip.root.setProperties({
          backgroundColor: on ? t.color.accent : t.color.surface,
          borderColor: on ? t.color.accent : t.color.border,
          opacity: disabled ? 0.5 : 1,
          transformTranslateZ: on ? t.lift.control : 0,
          hover: disabled || on ? {} : { backgroundColor: t.color.sunk },
          onClick: () => !disabled && toggle(item.value, "Chips"),
        });
      });
      for (const c of chips.splice(items.length)) disposeObject(c.root);
    },
    dispose: () => sel.rules.release(),
  };
});

type OptionCardProps = { value: string; title: string; subtitle?: string; topContent?: unknown; disabled?: boolean };

export const OptionCards = defineXRComponent<SelectProps>((ctx) => {
  const t = ctx.theme;
  const object = new Container({ flexDirection: "row", flexWrap: "wrap", gap: 10, width: "100%" });
  const cards: { root: Container; icon: IconView; img: UiImage<any>; title: Label; subtitle: Label; tick: IconView }[] = [];
  const sel = selectionField(ctx);
  return {
    object,
    update(p) {
      const { selection, toggle } = sel.sync(p);
      const items = (p.items ?? []).map((i) => (i as { props?: OptionCardProps })?.props).filter((c): c is OptionCardProps => !!c && c.value != null);
      items.forEach((item, i) => {
        let card = cards[i];
        if (!card) {
          const root = new Container({ flexDirection: "column", gap: 6, padding: 14, width: "31.5%", borderRadius: t.radius.m, borderWidth: 1.5, cursor: "pointer" });
          const top = new Container({ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" });
          const icon = new IconView(22);
          const img = new UiImage({ width: 56, height: 40, objectFit: "cover", borderRadius: 6 });
          const tick = new IconView(18, t.color.accent);
          tick.set("circle-check");
          top.add(icon.object, img, tick.object);
          const title = new Label(t, "small-heavy");
          const subtitle = new Label(t, "small");
          root.add(top, title.object, subtitle.object);
          object.add(root);
          cards[i] = card = { root, icon, img, title, subtitle, tick };
        }
        const on = selection.includes(item.value);
        const disabled = item.disabled || ctx.isStreaming;
        const top = item.topContent;
        const ip = iconProps(top);
        const imgSrc = isElementNode(top) && top.typeName === "Image" ? (top.props as { src?: string }).src : undefined;
        card.icon.object.setProperties({ display: ip ? "flex" : "none" });
        if (ip) card.icon.set(ip.name, ip.category);
        card.icon.style(22, on ? t.color.accent : t.color.text);
        card.img.setProperties({ display: imgSrc ? "flex" : "none", src: imageSrc(ctx, imgSrc) });
        card.tick.object.setProperties({ visibility: on ? "visible" : "hidden" });
        card.title.set(item.title);
        card.subtitle.set(item.subtitle);
        card.root.setProperties({
          backgroundColor: on ? "#fbefe8" : t.color.surface,
          borderColor: on ? t.color.accent : t.color.border,
          opacity: disabled ? 0.5 : 1,
          transformTranslateZ: on ? t.lift.card : t.lift.control,
          hover: disabled || on ? {} : { borderColor: t.color.muted },
          onClick: () => !disabled && toggle(item.value, "OptionCards"),
        });
      });
      for (const c of cards.splice(items.length)) disposeObject(c.root);
    },
    dispose: () => sel.rules.release(),
  };
});
