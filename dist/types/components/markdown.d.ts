import { Container } from "@pmndrs/uikit";
import type { XRTheme } from "../theme";
import { type TextRole } from "./kit";
type Block = {
    kind: "heading";
    level: number;
    text: string;
} | {
    kind: "item";
    marker: string;
    depth: number;
    text: string;
} | {
    kind: "quote";
    text: string;
} | {
    kind: "code";
    text: string;
} | {
    kind: "rule";
} | {
    kind: "para";
    text: string;
    bold: boolean;
};
/** Inline markdown to plain text. */
export declare function plainInline(text: string): string;
export declare function parseMarkdown(src: string): Block[];
/** Markdown drawn as a column of uikit blocks; blocks keep their objects while text streams. */
export declare class MarkdownView {
    private readonly theme;
    readonly object: Container<import("@pmndrs/uikit").BaseOutProperties>;
    private views;
    private source;
    private role;
    constructor(theme: XRTheme, role?: TextRole);
    set(markdown: unknown, role?: TextRole): void;
    private reorder;
    private clear;
}
export {};
