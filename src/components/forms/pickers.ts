// Select, DatePicker and Slider.
import { Container, Text } from "@pmndrs/uikit";
import { disposeObject } from "../../reconcile";
import { defineXRComponent } from "../../types";
import { IconView } from "../icon";
import { Label, textStyle } from "../kit";
import { FieldRules } from "./fields";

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
