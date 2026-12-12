// Field plumbing (rules, text boxes), Form, FormControl, Input and TextArea.
import { isElementNode, parseStructuredRules, type ParsedRule } from "@openuidev/lang-core";
import { createFieldValidator, type FieldErrors } from "@openuidev/lang-core/runtime";
import { Container, Input as UiInput, Text, Textarea as UiTextarea } from "@pmndrs/uikit";
import { defineXRComponent, type XRContext } from "../../types";
import type { XRTheme } from "../../theme";
import { IconView } from "../icon";
import { Label, textStyle } from "../kit";

// ─── Shared field plumbing ───────────────────────────────────────────────────

/** Registers a field's rules with the enclosing form while not streaming (react-ui's effect). */
export class FieldRules {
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
export function fieldNameOf(input: unknown): string | undefined {
  if (!isElementNode(input)) return undefined;
  const raw = (input.props as { name?: unknown }).name;
  if (raw && typeof raw === "object" && typeof (raw as { name?: unknown }).name === "string") return (raw as { name: string }).name;
  return typeof raw === "string" ? raw : undefined;
}

export const hasDom = () => typeof document !== "undefined";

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

export function textField(multiline: boolean) {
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
