// A small markdown view for model text: headings, lists, quotes, code, rules and paragraphs.
// uikit Text has one style per object, so inline marks (**bold**, `code`, links) are shown as
// plain text; a line that is all bold becomes a bold line.
import { Container, Text } from "@pmndrs/uikit";
import type { XRTheme } from "../theme";
import { disposeObject } from "../reconcile";
import { textStyle, type TextRole } from "./kit";

type Block =
  | { kind: "heading"; level: number; text: string }
  | { kind: "item"; marker: string; depth: number; text: string }
  | { kind: "quote"; text: string }
  | { kind: "code"; text: string }
  | { kind: "rule" }
  | { kind: "para"; text: string; bold: boolean };

/** Inline markdown to plain text. */
export function plainInline(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/(\*\*|__)(.+?)\1/g, "$2")
    .replace(/(^|[^*\w])[*_]([^*_\s][^*_]*?)[*_](?=[^*\w]|$)/g, "$1$2")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/~~(.+?)~~/g, "$1")
    .replace(/\*\*$|`$/g, "");
}

export function parseMarkdown(src: string): Block[] {
  const blocks: Block[] = [];
  const lines = src.replace(/\r/g, "").split("\n");
  let para: string[] = [];
  const flush = () => {
    if (!para.length) return;
    const raw = para.join(" ").trim();
    const bold = /^(\*\*|__)[^*_]+\1:?$/.test(raw);
    blocks.push({ kind: "para", text: plainInline(raw), bold });
    para = [];
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*```/.test(line)) {
      flush();
      const code: string[] = [];
      for (i++; i < lines.length && !/^\s*```/.test(lines[i]); i++) code.push(lines[i]);
      blocks.push({ kind: "code", text: code.join("\n") });
      continue;
    }
    let m: RegExpMatchArray | null;
    if (!line.trim()) {
      flush();
    } else if ((m = line.match(/^\s*(#{1,6})\s+(.*)$/))) {
      flush();
      blocks.push({ kind: "heading", level: m[1].length, text: plainInline(m[2]) });
    } else if (/^\s*([-*_])\s*\1\s*\1[\s\-*_]*$/.test(line)) {
      flush();
      blocks.push({ kind: "rule" });
    } else if ((m = line.match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/))) {
      flush();
      const marker = /\d/.test(m[2]) ? m[2].replace(")", ".") : "•";
      blocks.push({ kind: "item", marker, depth: Math.min(3, Math.floor(m[1].length / 2)), text: plainInline(m[3]) });
    } else if ((m = line.match(/^\s*>\s?(.*)$/))) {
      flush();
      blocks.push({ kind: "quote", text: plainInline(m[1]) });
    } else if (/^\s*\|.*\|\s*$/.test(line)) {
      flush();
      if (/^\s*\|[\s:|-]+\|\s*$/.test(line)) continue;
      const cells = line.trim().slice(1, -1).split("|").map((c) => plainInline(c.trim()));
      blocks.push({ kind: "para", text: cells.join("   ·   "), bold: false });
    } else {
      para.push(line.trim());
    }
  }
  flush();
  return blocks;
}

interface BlockView {
  kind: Block["kind"];
  object: Container | Text;
  set(block: Block): void;
}

function makeBlock(theme: XRTheme, block: Block, base: TextRole): BlockView {
  switch (block.kind) {
    case "heading": {
      const t = new Text({});
      return {
        kind: "heading",
        object: t,
        set(b) {
          const level = (b as { level: number }).level;
          t.setProperties({
            ...textStyle(theme, level <= 1 ? "large-heavy" : level === 2 ? "title" : "small-heavy"),
            marginTop: 4,
            text: (b as { text: string }).text,
          });
        },
      };
    }
    case "item": {
      const row = new Container({ flexDirection: "row", gap: 8 });
      const marker = new Text({ ...textStyle(theme, base), color: theme.color.accent, flexShrink: 0 });
      const body = new Text({ ...textStyle(theme, base), flexGrow: 1, flexShrink: 1, minWidth: 0 });
      row.add(marker, body);
      return {
        kind: "item",
        object: row,
        set(b) {
          const item = b as { marker: string; depth: number; text: string };
          row.setProperties({ paddingLeft: item.depth * 18 });
          marker.setProperties({ text: item.marker });
          body.setProperties({ text: item.text });
        },
      };
    }
    case "quote": {
      const box = new Container({ borderLeftWidth: 3, borderColor: theme.color.accent, paddingLeft: 12 });
      const t = new Text({ ...textStyle(theme, base), color: theme.color.muted });
      box.add(t);
      return { kind: "quote", object: box, set: (b) => t.setProperties({ text: (b as { text: string }).text }) };
    }
    case "code": {
      const box = new Container({ backgroundColor: "#24211f", borderRadius: theme.radius.s, padding: 12 });
      const t = new Text({ fontSize: theme.font.s, color: "#efe9df", whiteSpace: "pre", lineHeight: "150%" });
      box.add(t);
      return { kind: "code", object: box, set: (b) => t.setProperties({ text: (b as { text: string }).text || " " }) };
    }
    case "rule": {
      const line = new Container({ height: 1, width: "100%", backgroundColor: theme.color.border, marginY: 4 });
      return { kind: "rule", object: line, set() {} };
    }
    default: {
      const t = new Text({ ...textStyle(theme, base) });
      return {
        kind: "para",
        object: t,
        set(b) {
          const p = b as { text: string; bold: boolean };
          t.setProperties({ text: p.text, fontWeight: p.bold ? "bold" : textStyle(theme, base).fontWeight ?? "normal" });
        },
      };
    }
  }
}

/** Markdown drawn as a column of uikit blocks; blocks keep their objects while text streams. */
export class MarkdownView {
  readonly object = new Container({ flexDirection: "column", gap: 8, minWidth: 0 });
  private views: BlockView[] = [];
  private source = "";
  private role: TextRole;
  constructor(private readonly theme: XRTheme, role: TextRole = "body") {
    this.role = role;
  }
  set(markdown: unknown, role: TextRole = this.role) {
    const src = markdown == null ? "" : String(markdown);
    if (src === this.source && role === this.role) return;
    if (role !== this.role) this.clear();
    this.source = src;
    this.role = role;
    const blocks = parseMarkdown(src);
    blocks.forEach((block, i) => {
      let view = this.views[i];
      if (!view || view.kind !== block.kind) {
        const fresh = makeBlock(this.theme, block, this.role);
        if (view) {
          this.object.remove(view.object);
          disposeObject(view.object);
        }
        this.views[i] = view = fresh;
        this.reorder();
      }
      view.set(block);
    });
    for (const view of this.views.splice(blocks.length)) disposeObject(view.object);
  }
  private reorder() {
    for (const v of this.views) if (v.object.parent === this.object) this.object.remove(v.object);
    for (const v of this.views) this.object.add(v.object);
  }
  private clear() {
    for (const view of this.views.splice(0)) disposeObject(view.object);
    this.source = "";
  }
}
