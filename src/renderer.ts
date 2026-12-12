// createXRRenderer: OpenUI Lang in, a uikit panel out, for any Three.js scene.
//
// The lang-core renderer runtime (@openuidev/lang-core/runtime) does the parsing, streaming,
// evaluation, state, queries and actions, the same code the React, Vue and Svelte renderers use.
// This file only wires its calls, the way packages/vue-lang/src/useRendererRuntime.ts does:
//
//   render     on every update() and after every store or query notification
//   mount      after the first render (subscribe first, like Vue's onMounted)
//   commit     right after each render is drawn
//   unmount    dispose()
import { mergeStatements, type ActionEvent, type Library, type OpenUIError, type ParseResult } from "@openuidev/lang-core";
import { createRendererRuntime, type RendererTree, type RendererView, type ToolProviderInput } from "@openuidev/lang-core/runtime";
import { Container } from "@pmndrs/uikit";
import { Group } from "three";
import { interFull } from "./fonts";
import { ChildSlot, disposeObject, type RenderCore } from "./reconcile";
import { defaultTheme, type XRTheme } from "./theme";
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

export function createXRRenderer(options: XRRendererOptions): XRRenderer {
  const theme = options.theme ?? defaultTheme;
  let toolProvider = options.toolProvider ?? null;
  const runtime = createRendererRuntime({
    library: options.library,
    initialState: () => options.initialState,
    toolProvider: () => toolProvider,
    callbacks: () => ({
      onAction: options.onAction,
      onStateUpdate: options.onStateUpdate,
      onError: options.onError,
      onParseResult: options.onParseResult,
    }),
  });

  const panel = new Container({
    width: options.width ?? 720,
    pixelSize: options.pixelSize ?? 0.0015,
    anchorY: "top",
    flexDirection: "column",
    padding: theme.space.xl,
    gap: theme.space.l,
    backgroundColor: theme.color.page,
    borderRadius: theme.radius.l,
    borderWidth: 1,
    borderColor: theme.color.border,
    // Inter with accents, €, curly quotes and dashes (uikit's default atlas has 104 glyphs).
    fontFamilies: { "inter-full": interFull },
    fontFamily: "inter-full",
    // uikit rounds text measures up to 0.01 px, then yoga stores them as float32, which can land a
    // hair below the true width and break a short label in two. A tiny spacing keeps widths off
    // that 0.01 grid (invisible: 0.0013 px per letter).
    letterSpacing: 0.0013,
    ...(options.maxHeight ? { maxHeight: options.maxHeight, overflow: "scroll" as const, scrollbarColor: theme.color.border } : {}),
  });

  let response: string | null = null;
  let streaming = false;
  // The program an edit in progress applies to (null when no edit is streaming).
  let editBase: string | null = null;
  let lastTree: RendererTree | null = null;
  let mounted = false;
  let disposed = false;
  let scheduled = false;
  let unsubscribe = () => {};

  const first = runtime.render(null, false);
  const core: RenderCore = {
    runtime,
    theme,
    components: (typeName) => (options.library.components[typeName]?.component as XRComponent | null) ?? undefined,
    view: first.view,
    isStreaming: first.view.isStreaming,
    epoch: 0,
    requestRender: () => schedule(),
    frames: new Set(),
    root: panel,
  };
  // Content goes in an inner column that never shrinks: with maxHeight the panel scrolls instead
  // of squeezing its children (uikit, like the web, lets column children shrink).
  const content = new Container({ flexDirection: "column", gap: theme.space.l, flexShrink: 0, width: "100%" });
  panel.add(content);
  // uikit expects its root at the origin of a parent that carries the placement (its scroll
  // clipping for 3D content is computed in the parent's space).
  const object = new Group();
  object.add(panel);
  const slot = new ChildSlot(core, content, () => ({}));

  function draw() {
    if (disposed) return;
    const { view, tree } = runtime.render(response, streaming);
    lastTree = tree;
    core.view = view;
    core.isStreaming = view.isStreaming;
    slot.set(tree.root);
    if (!mounted) {
      mounted = true;
      unsubscribe = runtime.subscribe(() => {
        core.epoch++;
        schedule();
      });
      runtime.mount();
    }
    runtime.commit();
  }

  function schedule() {
    if (scheduled || disposed) return;
    scheduled = true;
    queueMicrotask(() => {
      scheduled = false;
      draw();
    });
  }

  return {
    object,
    panel,
    edit(patch, isStreaming) {
      if (editBase === null) editBase = response ?? "";
      // While streaming, merge whole lines only: a half-written statement would replace a whole one.
      const ready = isStreaming ? patch.slice(0, patch.lastIndexOf("\n") + 1) : patch;
      const merged = ready.trim() ? mergeStatements(editBase, ready) : editBase;
      if (!isStreaming) editBase = null;
      response = merged;
      streaming = isStreaming;
      draw();
      return merged;
    },
    program: () => response,
    tree: () => lastTree,
    update(next, isStreaming) {
      editBase = null;
      response = next;
      streaming = isStreaming;
      draw();
    },
    view: () => core.view,
    setToolProvider(next) {
      toolProvider = next;
      schedule();
    },
    tick(deltaMs) {
      for (const fn of core.frames) if (fn(deltaMs) === false) core.frames.delete(fn);
      panel.update(deltaMs);
    },
    retry() {
      runtime.retry();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      unsubscribe();
      core.frames.clear();
      runtime.unmount();
      slot.clear();
      disposeObject(panel);
      object.removeFromParent();
    },
  };
}
