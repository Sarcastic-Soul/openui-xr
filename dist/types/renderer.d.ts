import { type ActionEvent, type Library, type OpenUIError, type ParseResult } from "@openuidev/lang-core";
import { type RendererTree, type RendererView, type ToolProviderInput } from "@openuidev/lang-core/runtime";
import { Container } from "@pmndrs/uikit";
import { Group } from "three";
import { type XRTheme } from "./theme";
import type { XRComponent } from "./types";
export interface XRRendererOptions {
    /** A library whose components are XRComponents (createXRLibrary()). */
    library: Library<XRComponent | null>;
    theme?: XRTheme;
    /** Panel width in uikit pixels (default 720). Height grows with the content. */
    width?: number;
    /** Meters per uikit pixel (default 0.0015: a 720 px panel is 1.08 m wide). */
    pixelSize?: number;
    /** Tallest the panel gets, in uikit pixels; longer answers scroll inside it. */
    maxHeight?: number;
    /** Tools for Query() and Mutation(): a function map or an MCP client. */
    toolProvider?: ToolProviderInput | null;
    /** State to restore: `$`-keys are bindings, other keys forms. */
    initialState?: Record<string, unknown>;
    onAction?: (event: ActionEvent) => void;
    onStateUpdate?: (state: Record<string, unknown>) => void;
    onError?: (errors: OpenUIError[]) => void;
    onParseResult?: (result: ParseResult | null) => void;
}
export interface XRRenderer {
    /** Add this to your scene and place it (position, rotation, scale); the panel hangs from its top edge. */
    readonly object: Group;
    /** The uikit root panel inside `object` (keep it at the group's origin). */
    readonly panel: Container;
    /** Render the response so far. Call on every chunk, then once with isStreaming false. */
    update(response: string | null, isStreaming: boolean): void;
    /**
     * Apply an edit-mode reply (a patch of changed statements) to the program on screen. Call on
     * every chunk of the reply, then once with isStreaming false. Statements merge by name
     * (lang-core's mergeStatements): same name replaces, a new name appends, \`name = null\` deletes,
     * and what root no longer reaches is dropped. While streaming only whole lines of the patch are
     * merged, so a statement is replaced once its new text is complete. Returns the merged program
     * (keep it: it is the program the next edit applies to).
     */
    edit(patch: string, isStreaming: boolean): string;
    /** The program on screen (after edits, the merged program). */
    program(): string | null;
    /** The last rendered element tree. */
    tree(): RendererTree | null;
    /** The last rendered view: the state store, form values and query results. */
    view(): RendererView;
    /** Change the tool provider (a new query manager is built when it switches to or from null). */
    setToolProvider(toolProvider: ToolProviderInput | null): void;
    /** Advance layout and animations; call every frame with the time since the last one (ms). */
    tick(deltaMs: number): void;
    /** Refetch failed queries. */
    retry(): void;
    dispose(): void;
}
export declare function createXRRenderer(options: XRRendererOptions): XRRenderer;
