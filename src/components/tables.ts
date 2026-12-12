// Table (+ Col) and EditableTable.
import { isElementNode } from "@openuidev/lang-core";
import { Container, Text } from "@pmndrs/uikit";
import { disposeObject } from "../reconcile";
import { defineXRComponent, type Slot, type XRContext } from "../types";
import { TextBox } from "./forms";
import { IconView } from "./icon";
import { Label, buttonStyle, textStyle } from "./kit";

const PAGE_SIZE = 10;

type Cell = { root: Container; text: Text; slot: Slot };

function makeCell(ctx: XRContext, header = false): Cell {
  const root = new Container({ flexGrow: 1, flexShrink: 1, flexBasis: 0, minWidth: 0, paddingX: 12, paddingY: header ? 9 : 10, alignItems: "center", flexDirection: "row" });
  const text = new Text({ ...textStyle(ctx.theme, header ? "small-heavy" : "small"), color: header ? ctx.theme.color.muted : ctx.theme.color.text, text: "" });
  root.add(text);
  return { root, text, slot: ctx.slot(root) };
}

const fmtCell = (v: unknown) => (typeof v === "number" ? v.toLocaleString("en-US") : v == null ? "" : String(v));

export const Table = defineXRComponent<{ columns?: unknown[] }>((ctx) => {
  const t = ctx.theme;
  const object = new Container({ flexDirection: "column", width: "100%", gap: 8 });
  const grid = new Container({ flexDirection: "column", width: "100%", borderRadius: t.radius.m, borderWidth: 1, borderColor: t.color.border, overflow: "hidden", backgroundColor: t.color.surface });
  const head = new Container({ flexDirection: "row", width: "100%", backgroundColor: t.color.sunk });
  grid.add(head);
  const pager = new Container({ flexDirection: "row", justifyContent: "flex-end", alignItems: "center", gap: 8 });
  const prev = new Container(buttonStyle(t, "secondary", false, "small"));
  const next = new Container(buttonStyle(t, "secondary", false, "small"));
  const pi = new IconView(14, t.color.text);
  const ni = new IconView(14, t.color.text);
  pi.set("chevron-left");
  ni.set("chevron-right");
  prev.add(pi.object);
  next.add(ni.object);
  const pageLabel = new Label(t, "small");
  pager.add(prev, pageLabel.object, next);
  object.add(grid, pager);
  const headCells: Cell[] = [];
  const rows: { root: Container; cells: Cell[] }[] = [];
  let page = 0;
  prev.setProperties({ onClick: () => ((page = Math.max(0, page - 1)), ctx.invalidate()) });
  next.setProperties({ onClick: () => ((page += 1), ctx.invalidate()) });
  return {
    object,
    update(p) {
      const cols = (p.columns ?? [])
        .filter(isElementNode)
        .map((c) => c.props as { label?: string; data?: unknown; type?: string })
        .map((c) => ({ label: c.label ?? "", data: Array.isArray(c.data) ? c.data : c.data == null ? [] : [c.data], type: c.type }));
      const rowCount = cols.length ? Math.max(0, ...cols.map((c) => c.data.length)) : 0;
      const pages = Math.max(1, Math.ceil(rowCount / PAGE_SIZE));
      page = Math.min(page, pages - 1);
      const start = page * PAGE_SIZE;
      const visible = Math.max(0, Math.min(PAGE_SIZE, rowCount - start));
      cols.forEach((c, i) => {
        if (!headCells[i]) head.add((headCells[i] = makeCell(ctx, true)).root);
        headCells[i].text.setProperties({ text: c.label });
        headCells[i].root.setProperties({ justifyContent: c.type === "number" ? "flex-end" : "flex-start" });
      });
      for (const c of headCells.splice(cols.length)) disposeObject(c.root);
      for (let r = 0; r < visible; r++) {
        let row = rows[r];
        if (!row) {
          const root = new Container({ flexDirection: "row", width: "100%", borderTopWidth: 1, borderColor: t.color.border, hover: { backgroundColor: "#faf7f1" } });
          grid.add(root);
          rows[r] = row = { root, cells: [] };
        }
        cols.forEach((c, ci) => {
          if (!row.cells[ci]) row.root.add((row.cells[ci] = makeCell(ctx)).root);
          const cell = row.cells[ci];
          const value = c.data[start + r];
          const element = typeof value === "object" && value !== null;
          cell.text.setProperties({ text: element ? "" : fmtCell(value), display: element ? "none" : "flex", fontWeight: c.type === "number" ? "medium" : "normal" });
          cell.slot.set(element ? value : null);
          cell.root.setProperties({ justifyContent: c.type === "number" ? "flex-end" : "flex-start" });
        });
        for (const c of row.cells.splice(cols.length)) {
          c.slot.clear();
          disposeObject(c.root);
        }
      }
      for (const row of rows.splice(visible)) {
        for (const c of row.cells) c.slot.clear();
        disposeObject(row.root);
      }
      pager.setProperties({ display: pages > 1 ? "flex" : "none" });
      pageLabel.set(`${page + 1} / ${pages}`);
    },
  };
});

type EColumn = { type: "text" | "number" | "date-single" | "select" | "url"; key?: string; header?: string; width?: number; options?: { value: string; label: string }[] };
type ERow = { id: string; values: (string | number)[] };

export const EditableTable = defineXRComponent<{ name?: string; columns?: EColumn[]; data?: ERow[] }>((ctx) => {
  const t = ctx.theme;
  const object = new Container({ flexDirection: "column", width: "100%", gap: 10 });
  const grid = new Container({ flexDirection: "column", width: "100%", borderRadius: t.radius.m, borderWidth: 1, borderColor: t.color.border, overflow: "hidden", backgroundColor: t.color.surface });
  const head = new Container({ flexDirection: "row", width: "100%", backgroundColor: t.color.sunk });
  grid.add(head);
  const bar = new Container({ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10, paddingX: 12, paddingY: 8, borderRadius: t.radius.m, backgroundColor: "#fbefe8" });
  const changed = new Label(t, "small-heavy");
  const actions = new Container({ flexDirection: "row", gap: 8 });
  const reset = new Container(buttonStyle(t, "secondary", false, "small"));
  const save = new Container(buttonStyle(t, "primary", false, "small"));
  reset.add(new Text({ text: "Reset" }));
  save.add(new Text({ text: "Save changes" }));
  actions.add(reset, save);
  bar.add(changed.object, actions);
  object.add(grid, bar);
  const headCells: Cell[] = [];
  const rows: { root: Container; boxes: TextBox[]; cells: Container[] }[] = [];
  let tableData: ERow[] = [];
  let baseline: Map<string, ERow> | undefined;
  let lastSource = "";
  let props: { name?: string; columns?: EColumn[]; data?: ERow[] } = {};
  const tableName = () => props.name || "editable_table";
  const countChanges = () => {
    if (!baseline) return 0;
    let n = 0;
    for (const row of tableData) {
      const base = baseline.get(row.id);
      if (base) row.values.forEach((v, i) => (n += v !== base.values[i] ? 1 : 0));
    }
    return n;
  };
  reset.setProperties({
    onClick: () => {
      if (baseline) tableData = [...baseline.values()].map((r) => ({ ...r, values: [...r.values] }));
      ctx.invalidate();
    },
  });
  save.setProperties({
    onClick: () => {
      if (ctx.isStreaming) return;
      const name = tableName();
      ctx.view.setFieldValue(name, "EditableTable", name, tableData.map((r) => ({ id: r.id, values: [...r.values] })));
      void ctx.view.triggerAction("Save Changes", name);
      baseline = new Map(tableData.map((r) => [r.id, { ...r, values: [...r.values] }]));
      ctx.invalidate();
    },
  });
  return {
    object,
    update(p) {
      props = p;
      const cols = (p.columns ?? []).filter(Boolean);
      const existing = ctx.view.getFieldValue(tableName(), tableName()) as ERow[] | undefined;
      const source = existing ?? (p.data ?? []).filter((r) => r && r.id != null);
      const key = JSON.stringify(source);
      if (key !== lastSource) {
        lastSource = key;
        tableData = source.map((r) => ({ id: String(r.id), values: [...(r.values ?? [])] }));
      }
      if (!ctx.isStreaming && !baseline) baseline = new Map(tableData.map((r) => [r.id, { ...r, values: [...r.values] }]));
      cols.forEach((c, i) => {
        if (!headCells[i]) head.add((headCells[i] = makeCell(ctx, true)).root);
        headCells[i].text.setProperties({ text: c.header ?? c.key ?? "" });
      });
      for (const c of headCells.splice(cols.length)) disposeObject(c.root);
      tableData.forEach((row, r) => {
        let view = rows[r];
        if (!view) {
          const root = new Container({ flexDirection: "row", width: "100%", borderTopWidth: 1, borderColor: t.color.border });
          grid.add(root);
          rows[r] = view = { root, boxes: [], cells: [] };
        }
        cols.forEach((c, ci) => {
          if (!view.cells[ci]) {
            const cell = new Container({ flexGrow: 1, flexShrink: 1, flexBasis: 0, minWidth: 0, padding: 4 });
            const box = new TextBox(ctx);
            box.object.setProperties({ borderWidth: 0, paddingY: 6, paddingX: 8, backgroundColor: undefined, hover: { backgroundColor: t.color.sunk } });
            cell.add(box.object);
            view.root.add(cell);
            view.cells[ci] = cell;
            view.boxes[ci] = box;
          }
          const box = view.boxes[ci];
          const value = row.values[ci];
          if (c.type === "select" && c.options?.length) {
            // Click to step through the options (no dropdown needed in 3D).
            const opts = c.options;
            const label = opts.find((o) => o.value === value)?.label ?? String(value ?? "");
            box.set(label, { disabled: true });
            box.object.setProperties({
              opacity: 1,
              cursor: "pointer",
              onClick: () => {
                if (ctx.isStreaming) return;
                const at = opts.findIndex((o) => o.value === row.values[ci]);
                row.values[ci] = opts[(at + 1) % opts.length].value;
                ctx.invalidate();
              },
            });
          } else {
            box.set(value ?? "", { disabled: ctx.isStreaming, type: c.type === "number" ? "number" : "text" });
            box.onChange = (v) => {
              row.values[ci] = c.type === "number" && v !== "" && !isNaN(Number(v)) ? Number(v) : v;
              const n = countChanges();
              changed.set(n ? `${n} change${n === 1 ? "" : "s"}` : "");
              bar.setProperties({ display: n ? "flex" : "none" });
            };
          }
        });
        for (const c of view.cells.splice(cols.length)) disposeObject(c);
        view.boxes.splice(cols.length);
      });
      for (const v of rows.splice(tableData.length)) disposeObject(v.root);
      const n = countChanges();
      changed.set(n ? `${n} change${n === 1 ? "" : "s"}` : "");
      bar.setProperties({ display: n ? "flex" : "none" });
    },
  };
});
