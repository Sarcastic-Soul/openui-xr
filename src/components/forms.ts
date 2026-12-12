// Form, FormControl, Input, TextArea, Select (+ SelectItem), DatePicker, Slider,
// CheckBoxGroup (+ CheckBoxItem), RadioGroup (+ RadioItem), SwitchGroup (+ SwitchItem),
// Chips (+ ChipItem), OptionCards (+ OptionCard).
//
// Values live in the runtime's form state (view.getFieldValue / setFieldValue) through
// resolveStateField, exactly as react-lang's useStateField does, so $bindings, actions and
// restored state behave the same. Rules register with the form's validator once streaming ends.
import { isElementNode, parseStructuredRules, type ParsedRule } from "@openuidev/lang-core";
import { createFieldValidator, type FieldErrors } from "@openuidev/lang-core/runtime";
import { Container, Input as UiInput, Text, Textarea as UiTextarea, Image as UiImage } from "@pmndrs/uikit";
import { disposeObject } from "../reconcile";
import { defineXRComponent, type XRContext } from "../types";
import type { XRTheme } from "../theme";
import { IconView, iconProps } from "./icon";
import { Label, imageSrc, textStyle } from "./kit";

// ─── Shared field plumbing ───────────────────────────────────────────────────

/** Registers a field's rules with the enclosing form while not streaming (react-ui's effect). */
class FieldRules {
  rules: ParsedRule[] = [];
  private key = "";
  private registered: string | undefined;
  constructor(private readonly ctx: XRContext) {}
  sync(name: string, rawRules: unknown, getValue: () => unknown) {
    const key = JSON.stringify(rawRules ?? null);
    if (key !== this.key) {
      this.key = key;
      this.rules = parseStructuredRules(rawRules);
    }
    const validator = this.ctx.scope.validator;
    const want = !this.ctx.isStreaming && this.rules.length > 0 && !!validator;
    if (this.registered && (!want || this.registered !== name)) this.release();
    if (want) {
      validator!.registerField(name, this.rules, getValue);
      this.registered = name;
    }
  }
  get has() {
    return this.rules.length > 0;
  }
  validate(name: string, value: unknown) {
    if (this.has) this.ctx.scope.validator?.validateField(name, value, this.rules);
  }
  clear(name: string) {
    if (this.has) this.ctx.scope.validator?.clearFieldError(name);
  }
  release() {
    if (this.registered) this.ctx.scope.validator?.unregisterField(this.registered);
    this.registered = undefined;
  }
}

/** The field name an input element writes to (a plain name or a $binding's name). */
function fieldNameOf(input: unknown): string | undefined {
  if (!isElementNode(input)) return undefined;
  const raw = (input.props as { name?: unknown }).name;
  if (raw && typeof raw === "object" && typeof (raw as { name?: unknown }).name === "string") return (raw as { name: string }).name;
  return typeof raw === "string" ? raw : undefined;
}

const hasDom = () => typeof document !== "undefined";

/** A bordered text box; uses uikit's Input where there is a DOM, plain text otherwise (tests). */
export class TextBox {
  readonly object: Container;
  private readonly input: UiInput | UiTextarea | undefined;
  private readonly fallback: Text | undefined;
  private value = "";
  onChange: (value: string) => void = () => {};
  onFocus: () => void = () => {};
  onBlur: (value: string) => void = () => {};
  private readonly theme: XRTheme;
  constructor(ctx: XRContext, multiline = false) {
    const t = ctx.theme;
    this.theme = t;
    this.object = new Container({
      width: "100%",
      paddingX: 12,
      paddingY: 9,
      borderRadius: t.radius.s,
      borderWidth: 1,
      borderColor: t.color.border,
      backgroundColor: t.color.surface,
      cursor: "text",
    });
    this.object.userData.textBox = this;
    const style = { ...textStyle(t, "body"), width: "100%" } as const;
    if (hasDom()) {
      const props = {
        ...style,
        placeholder: "",
        placeholderStyle: { color: t.color.muted },
        onValueChange: (v: string) => {
          this.value = v;
          this.onChange(v);
        },
        onFocusChange: (focused: boolean) => {
          this.object.setProperties({ borderColor: focused ? t.color.accent : t.color.border });
          if (focused) this.onFocus();
          else this.onBlur(this.value);
        },
      };
      this.input = multiline ? new UiTextarea(props) : new UiInput(props);
      this.object.add(this.input);
      this.object.setProperties({ onClick: () => this.input?.focus() });
    } else {
      this.fallback = new Text({ ...style, text: "" });
      this.object.add(this.fallback);
    }
  }
  /**
   * Enter text as a user would (focus, change, blur). For hosts that bring their own text entry,
   * such as a VR keyboard, and for tests without a DOM. Found on \`object.userData.textBox\`.
   */
  type(text: string) {
    if (this.disabled) return;
    this.onFocus();
    this.value = text;
    this.input?.setProperties({ value: text });
    this.fallback?.setProperties({ text, color: this.theme.color.text });
    this.onChange(text);
    this.onBlur(text);
  }
  private disabled = false;
  set(value: unknown, opts: { placeholder?: string; disabled?: boolean; type?: string; rows?: number }) {
    this.disabled = !!opts.disabled;
    this.value = value == null ? "" : String(value);
    const type = opts.type === "password" ? "password" : opts.type === "number" ? "number" : "text";
    this.input?.setProperties({ value: this.value, placeholder: opts.placeholder ?? "", disabled: !!opts.disabled, type });
    this.fallback?.setProperties({ text: this.value || opts.placeholder || "", color: this.value ? this.theme.color.text : this.theme.color.muted });
    this.object.setProperties({
      opacity: opts.disabled ? 0.6 : 1,
      minHeight: opts.rows ? opts.rows * 22 + 18 : undefined,
    });
  }
}

// ─── Form and FormControl ────────────────────────────────────────────────────

export const Form = defineXRComponent<{ name: string; buttons?: unknown; fields?: unknown }>((ctx) => {
  const object = new Container({ flexDirection: "column", gap: 16, width: "100%" });
  const fieldsBox = new Container({ flexDirection: "column", gap: 16, width: "100%" });
  const buttonsBox = new Container({ flexDirection: "column", width: "100%" });
  object.add(fieldsBox, buttonsBox);
  let errors: FieldErrors = {};
  const validator = createFieldValidator({
    get: () => errors,
    update: (next) => {
      const value = typeof next === "function" ? next(errors) : next;
      if (value === errors) return;
      errors = value;
      ctx.refresh();
    },
  });
  const fields = ctx.slot(fieldsBox);
  const buttons = ctx.slot(buttonsBox);
  return {
    object,
    update(p) {
      const scope = { formName: p.name, validator };
      fields.set(p.fields, scope);
      buttons.set(p.buttons, scope);
    },
  };
});

export const FormControl = defineXRComponent<{ label: string; input?: unknown; hint?: string }>((ctx) => {
  const object = new Container({ flexDirection: "column", gap: 6, width: "100%" });
  const label = new Label(ctx.theme, "label");
  const inputBox = new Container({ flexDirection: "column", width: "100%" });
  const hintRow = new Container({ flexDirection: "row", gap: 5, alignItems: "center" });
  const hintIcon = new IconView(14, ctx.theme.color.danger);
  hintIcon.set("circle-alert");
  const hint = new Label(ctx.theme, "small");
  hintRow.add(hintIcon.object, hint.object);
  object.add(label.object, inputBox, hintRow);
  const input = ctx.slot(inputBox);
  return {
    object,
    update(p) {
      const name = fieldNameOf(p.input);
      const error = name ? ctx.scope.validator?.getFieldError(name) : undefined;
      const required = isElementNode(p.input) && (p.input.props as { rules?: { required?: boolean } }).rules?.required === true;
      label.set(p.label ? `${p.label}${required ? " *" : ""}` : "");
      input.set(p.input);
      hintIcon.object.setProperties({ display: error ? "flex" : "none" });
      hint.set(error ?? p.hint ?? "");
      hint.object.setProperties({ color: error ? ctx.theme.color.danger : ctx.theme.color.muted });
      hintRow.setProperties({ display: error || p.hint ? "flex" : "none" });
    },
  };
});

// ─── Text inputs ─────────────────────────────────────────────────────────────

function textField(multiline: boolean) {
  return defineXRComponent<{ name: string; placeholder?: string; type?: string; rows?: number; rules?: unknown; value?: unknown }>((ctx) => {
    const box = new TextBox(ctx, multiline);
    const rules = new FieldRules(ctx);
    let field = ctx.stateField<string>("", undefined);
    box.onChange = (v) => {
      field.setValue(v);
      rules.clear(field.name);
    };
    box.onFocus = () => rules.clear(field.name);
    box.onBlur = (v) => rules.validate(field.name, v);
    return {
      object: box.object,
      update(p) {
        field = ctx.stateField<string>(p.name, p.value);
        rules.sync(field.name, p.rules, () => ctx.stateField(p.name, p.value).value);
        box.set(field.value ?? "", {
          placeholder: p.placeholder,
          disabled: ctx.isStreaming,
          type: p.type,
          rows: multiline ? p.rows || 3 : undefined,
        });
      },
      dispose: () => rules.release(),
    };
  });
}
export const Input = textField(false);
export const TextArea = textField(true);

// ─── Select ──────────────────────────────────────────────────────────────────

type Option = { value: string; label: string };
const optionsOf = (items: unknown): Option[] =>
  (Array.isArray(items) ? items : [])
    .map((i) => (i as { props?: Option })?.props)
    .filter((o): o is Option => !!o && o.value != null);

export const Select = defineXRComponent<{ name: string; items?: unknown[]; placeholder?: string; rules?: unknown; value?: unknown; size?: string }>((ctx) => {
  const t = ctx.theme;
  const object = new Container({ flexDirection: "column", width: "100%" });
  const trigger = new Container({
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingX: 12,
    borderRadius: t.radius.s,
    borderWidth: 1,
    borderColor: t.color.border,
    backgroundColor: t.color.surface,
    cursor: "pointer",
  });
  const shown = new Label(t, "body");
  const caret = new IconView(16, t.color.muted);
  caret.set("chevron-down");
  trigger.add(shown.object, caret.object);
  const menu = new Container({
    flexDirection: "column",
    marginTop: 4,
    padding: 4,
    borderRadius: t.radius.s,
    borderWidth: 1,
    borderColor: t.color.border,
    backgroundColor: t.color.surface,
    transformTranslateZ: t.lift.popover,
    display: "none",
  });
  object.add(trigger, menu);
  const rows: { root: Container; label: Text }[] = [];
  const rules = new FieldRules(ctx);
  let open = false;
  trigger.setProperties({
    onClick: () => {
      if (ctx.isStreaming) return;
      open = !open;
      ctx.invalidate();
    },
  });
  return {
    object,
    update(p) {
      const field = ctx.stateField<string>(p.name, p.value);
      rules.sync(field.name, p.rules, () => ctx.stateField(p.name, p.value).value);
      const options = optionsOf(p.items);
      const current = options.find((o) => o.value === field.value);
      shown.set(current?.label ?? p.placeholder ?? "Select…");
      shown.object.setProperties({ color: current ? t.color.text : t.color.muted });
      trigger.setProperties({ height: p.size === "small" ? 32 : p.size === "large" ? 48 : 40, opacity: ctx.isStreaming ? 0.6 : 1 });
      menu.setProperties({ display: open && !ctx.isStreaming ? "flex" : "none" });
      caret.set(open ? "chevron-up" : "chevron-down");
      options.forEach((o, i) => {
        let row = rows[i];
        if (!row) {
          const root = new Container({ paddingX: 10, paddingY: 8, borderRadius: t.radius.s, cursor: "pointer", hover: { backgroundColor: t.color.sunk } });
          const label = new Text({ ...textStyle(t, "body"), text: "" });
          root.add(label);
          menu.add(root);
          rows[i] = row = { root, label };
        }
        row.label.setProperties({ text: o.label, fontWeight: o.value === field.value ? "semi-bold" : "normal", color: o.value === field.value ? t.color.accent : t.color.text });
        row.root.setProperties({
          onClick: () => {
            field.setValue(o.value);
            rules.validate(field.name, o.value);
            open = false;
            ctx.invalidate();
          },
        });
      });
      for (const r of rows.splice(options.length)) disposeObject(r.root);
    },
    dispose: () => rules.release(),
  };
});

// ─── DatePicker ──────────────────────────────────────────────────────────────

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
// Values are stored as "YYYY-MM-DD" strings ({ from, to } for a range): OpenUI's required rule
// counts an object with no own keys, such as a Date, as empty, and strings survive JSON.
const pad = (n: number) => String(n).padStart(2, "0");
export const isoDay = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const toDate = (v: unknown): Date | undefined => {
  if (v instanceof Date) return isNaN(v.getTime()) ? undefined : v;
  // A bare day is a local date (new Date("2026-12-15") would be UTC midnight).
  const day = typeof v === "string" ? v.match(/^(\d{4})-(\d{2})-(\d{2})$/) : null;
  if (day) return new Date(Number(day[1]), Number(day[2]) - 1, Number(day[3]));
  if (typeof v === "string" || typeof v === "number") {
    const d = new Date(v);
    return isNaN(d.getTime()) ? undefined : d;
  }
  return undefined;
};
const sameDay = (a?: Date, b?: Date) => !!a && !!b && a.toDateString() === b.toDateString();
const fmt = (d?: Date) => (d ? d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "");

export const DatePicker = defineXRComponent<{ name: string; mode?: "single" | "range"; rules?: unknown; value?: unknown }>((ctx) => {
  const t = ctx.theme;
  const object = new Container({ flexDirection: "column", gap: 8, padding: 12, borderRadius: t.radius.m, borderWidth: 1, borderColor: t.color.border, backgroundColor: t.color.surface, width: 300 });
  const head = new Container({ flexDirection: "row", alignItems: "center", justifyContent: "space-between" });
  const prev = new Container({ padding: 4, borderRadius: 6, cursor: "pointer", hover: { backgroundColor: t.color.sunk } });
  const next = new Container({ padding: 4, borderRadius: 6, cursor: "pointer", hover: { backgroundColor: t.color.sunk } });
  const prevIcon = new IconView(16, t.color.text);
  const nextIcon = new IconView(16, t.color.text);
  prevIcon.set("chevron-left");
  nextIcon.set("chevron-right");
  prev.add(prevIcon.object);
  next.add(nextIcon.object);
  const month = new Label(t, "small-heavy", "", { wordBreak: "keep-all", flexShrink: 0 });
  head.add(prev, month.object, next);
  const grid = new Container({ flexDirection: "row", flexWrap: "wrap", width: "100%" });
  const summary = new Label(t, "small");
  object.add(head, grid, summary.object);
  const cells: { root: Container; label: Text }[] = [];
  for (let i = 0; i < 7 + 42; i++) {
    const root = new Container({ width: "14.28%", height: 32, alignItems: "center", justifyContent: "center", borderRadius: 6 });
    const label = new Text({ text: "", fontSize: t.font.s });
    root.add(label);
    grid.add(root);
    cells.push({ root, label });
  }
  ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].forEach((d, i) => cells[i].label.setProperties({ text: d, color: t.color.muted, fontSize: t.font.xs }));
  const rules = new FieldRules(ctx);
  let view = new Date();
  view = new Date(view.getFullYear(), view.getMonth(), 1);
  let viewSet = false;
  prev.setProperties({ onClick: () => ((view = new Date(view.getFullYear(), view.getMonth() - 1, 1)), ctx.invalidate()) });
  next.setProperties({ onClick: () => ((view = new Date(view.getFullYear(), view.getMonth() + 1, 1)), ctx.invalidate()) });
  return {
    object,
    update(p) {
      const field = ctx.stateField<unknown>(p.name, p.value);
      rules.sync(field.name, p.rules, () => ctx.stateField(p.name, p.value).value);
      const range = p.mode === "range";
      const v = field.value as { from?: unknown; to?: unknown } | undefined;
      const from = range ? toDate(v?.from) : toDate(field.value);
      const to = range ? toDate(v?.to) : undefined;
      if (from && !viewSet) {
        view = new Date(from.getFullYear(), from.getMonth(), 1);
        viewSet = true;
      }
      month.set(`${MONTHS[view.getMonth()]} ${view.getFullYear()}`);
      const startDay = view.getDay();
      const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
      for (let i = 0; i < 42; i++) {
        const cell = cells[7 + i];
        const day = i - startDay + 1;
        const inMonth = day >= 1 && day <= days;
        const date = new Date(view.getFullYear(), view.getMonth(), day);
        const selected = inMonth && (sameDay(date, from) || sameDay(date, to));
        const between = inMonth && range && from && to && date > from && date < to;
        cell.root.setProperties({
          display: i >= 35 && startDay + days <= 35 ? "none" : "flex",
          backgroundColor: selected ? t.color.accent : between ? "#f8e2d9" : undefined,
          cursor: inMonth && !ctx.isStreaming ? "pointer" : "default",
          hover: inMonth && !selected ? { backgroundColor: t.color.sunk } : {},
          transformTranslateZ: selected ? t.lift.control : 0,
          onClick: () => {
            if (!inMonth || ctx.isStreaming) return;
            let value: unknown = isoDay(date);
            if (range) value = !from || (from && to) || date < from ? { from: isoDay(date) } : { from: isoDay(from), to: isoDay(date) };
            field.setValue(value);
            rules.validate(field.name, value);
          },
        });
        cell.label.setProperties({ text: inMonth ? String(day) : "", color: selected ? t.color.accentText : t.color.text, fontWeight: selected ? "bold" : "normal" });
      }
      summary.set(range ? (from ? `${fmt(from)} – ${to ? fmt(to) : "…"}` : "Pick a start and end date") : from ? fmt(from) : "Pick a date");
    },
    dispose: () => rules.release(),
  };
});

// ─── Slider ──────────────────────────────────────────────────────────────────

export const Slider = defineXRComponent<{
  name: string;
  variant?: "continuous" | "discrete";
  min: number;
  max: number;
  step?: number;
  defaultValue?: number[];
  label?: string;
  rules?: unknown;
  value?: unknown;
}>((ctx) => {
  const t = ctx.theme;
  const object = new Container({ flexDirection: "column", gap: 8, width: "100%" });
  const head = new Container({ flexDirection: "row", justifyContent: "space-between" });
  const label = new Label(t, "label");
  const readout = new Label(t, "small-heavy", "", { color: t.color.accent });
  head.add(label.object, readout.object);
  // The track is a row of hit segments: press and drag across them to set the value. This works
  // the same for a mouse, a controller ray or a hand, with no pointer maths.
  const track = new Container({ flexDirection: "row", height: 28, width: "100%", alignItems: "center" });
  const rail = new Container({ positionType: "absolute", positionLeft: 0, positionRight: 0, height: 6, borderRadius: 3, backgroundColor: t.color.sunk });
  const fill = new Container({ height: 6, borderRadius: 3, backgroundColor: t.color.accent });
  rail.add(fill);
  const thumb = new Container({ positionType: "absolute", width: 20, height: 20, borderRadius: 10, backgroundColor: t.color.surface, borderWidth: 3, borderColor: t.color.accent, transformTranslateZ: t.lift.control + 2 });
  track.add(rail, thumb);
  const ends = new Container({ flexDirection: "row", justifyContent: "space-between" });
  const minL = new Label(t, "small");
  const maxL = new Label(t, "small");
  ends.add(minL.object, maxL.object);
  object.add(head, track, ends);
  const segments: Container[] = [];
  const rules = new FieldRules(ctx);
  let dragging = false;
  return {
    object,
    update(p) {
      const field = ctx.stateField<number[]>(p.name, p.value);
      rules.sync(field.name, p.rules, () => ctx.stateField(p.name, p.value).value);
      const min = Number(p.min) || 0;
      const max = Number(p.max) > min ? Number(p.max) : min + 100;
      const step = p.step && p.step > 0 ? p.step : p.variant === "discrete" ? 1 : (max - min) / 100;
      const count = Math.max(1, Math.min(100, Math.round((max - min) / step)));
      const raw = (field.value ?? p.defaultValue) as unknown;
      const current = Array.isArray(raw) ? Number(raw[0]) : typeof raw === "number" ? raw : min;
      const frac = Math.max(0, Math.min(1, (current - min) / (max - min)));
      label.set(p.label ?? "");
      const decimals = step < 1 ? Math.min(3, String(step).split(".")[1]?.length ?? 2) : 0;
      readout.set(Number.isFinite(current) ? current.toFixed(decimals) : "");
      minL.set(String(min));
      maxL.set(String(max));
      fill.setProperties({ width: `${frac * 100}%` });
      thumb.setProperties({ positionLeft: `${frac * 100}%`, marginLeft: -10, opacity: ctx.isStreaming ? 0.6 : 1 });
      const set = (i: number) => {
        if (ctx.isStreaming) return;
        const value = Math.round((min + (i / count) * (max - min)) / step) * step;
        const v = [Number(value.toFixed(6))];
        field.setValue(v);
        rules.validate(field.name, v[0]);
      };
      while (segments.length < count + 1) {
        const seg = new Container({ flexGrow: 1, height: "100%", cursor: "pointer" });
        track.add(seg);
        segments.push(seg);
      }
      segments.forEach((seg, i) => {
        seg.setProperties({
          display: i <= count ? "flex" : "none",
          onPointerDown: () => ((dragging = true), set(i)),
          onPointerUp: () => (dragging = false),
          onPointerLeave: () => undefined,
          onPointerEnter: () => dragging && set(i),
        });
      });
      track.setProperties({ onPointerLeave: () => (dragging = false) });
    },
    dispose: () => rules.release(),
  };
});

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
