// Turns the runtime's evaluated element tree into uikit objects and keeps them across chunks.
//
// Every element gets an ElementHost holding its component instance. A Slot renders a value
// (element, text, array) into one container, keyed by statement (see elementKey): the same key
// and component type keep their 3D objects wherever they move, so an edit that inserts or
// deletes a sibling leaves the others alone. A host whose element renders the same
// (rendersSame), with nothing else changed, is skipped, so a streaming reply only touches the
// elements that changed.
import { isElementNode, resolveStateField, type ElementNode } from "@openuidev/lang-core";
import { rendersSame, type RendererRuntime, type RendererView } from "@openuidev/lang-core/runtime";
import { Component, Container, Text } from "@pmndrs/uikit";
import type { XRTheme } from "./theme";
import type { Slot, XRComponent, XRComponentInstance, XRContext, XRScope } from "./types";

/** What hosts read from the renderer for the current pass. */
export interface RenderCore {
  readonly runtime: RendererRuntime;
  readonly theme: XRTheme;
  readonly components: (typeName: string) => XRComponent | undefined;
  view: RendererView;
  isStreaming: boolean;
  /** Bumped when the store or queries notify: every element reads state again. */
  epoch: number;
  /** Schedule a pass (for invalidate()). */
  requestRender(): void;
  /** Per-frame callbacks (animations), run by the renderer's tick(). */
  frames: Set<(deltaMs: number) => boolean | void>;
  /** The panel (for portals). */
  root: Container;
}

type Item = ElementHost | TextHost;

/**
 * Who an element is, across chunks and edits: its statement (\`chart = BarChart(...)\`), else its
 * call inside a statement (lang-core's componentId), else just its type. A slot adds the
 * occurrence count, so \`[a, a]\` gets two hosts.
 */
function elementKey(node: ElementNode): string {
  if (node.statementId) return `s:${node.statementId}`;
  if (node.componentId) return `c:${node.componentId}`;
  return `t:${node.typeName}`;
}

const sameScope = (a: XRScope, b: XRScope) => {
  const ka = Object.keys(a);
  return ka.length === Object.keys(b).length && ka.every((k) => a[k] === b[k]);
};

/** Flatten a value into the items a slot shows: elements and text (nested arrays are spread). */
function flatten(value: unknown, out: unknown[] = []): unknown[] {
  if (value == null || value === false) return out;
  if (Array.isArray(value)) {
    for (const v of value) flatten(v, out);
    return out;
  }
  if (isElementNode(value) || typeof value === "string" || typeof value === "number" || value === true) out.push(value);
  return out;
}

export class ChildSlot implements Slot {
  private items: Item[] = [];
  constructor(
    private readonly core: RenderCore,
    private readonly parent: Component,
    private readonly parentScope: () => XRScope,
  ) {}

  get size() {
    return this.items.length;
  }

  set(value: unknown, extra?: Partial<XRScope>): void {
    const scope = extra ? { ...this.parentScope(), ...extra } : this.parentScope();
    const values = flatten(value);
    // Reuse by key, not by position, so inserting or deleting a sibling keeps the others' objects.
    const old = new Map<string, Item>();
    for (const it of this.items) old.set(it.key, it);
    const seen = new Map<string, number>();
    const next: Item[] = [];
    let changed = values.length !== this.items.length;
    for (const v of values) {
      const base = isElementNode(v) ? elementKey(v) : "text";
      const n = seen.get(base) ?? 0;
      seen.set(base, n + 1);
      const key = `${base}#${n}`;
      const prev = old.get(key);
      if (isElementNode(v)) {
        if (prev instanceof ElementHost && prev.typeName === v.typeName) {
          old.delete(key);
          prev.sync(v, scope);
          next.push(prev);
          continue;
        }
        // A host with no component (unknown type) keeps its place but draws nothing.
        next.push(new ElementHost(this.core, v, scope, key));
        changed = true;
        continue;
      }
      const text = String(v);
      if (prev instanceof TextHost) {
        old.delete(key);
        prev.set(text);
        next.push(prev);
        continue;
      }
      next.push(new TextHost(this.core, text, key));
      changed = true;
    }
    for (const it of old.values()) {
      it.dispose();
      changed = true;
    }
    if (!changed) changed = next.some((it, i) => it !== this.items[i]);
    this.items = next;
    if (changed) this.order();
  }

  /** Put the items' objects in the container in slot order (yoga lays out in child order). */
  private order() {
    const wanted = this.items.map((it) => it.object).filter((o): o is Component => !!o);
    const current = this.parent.children.filter((c) => wanted.includes(c as Component));
    if (current.length === wanted.length && current.every((c, i) => c === wanted[i])) return;
    for (const o of wanted) if (o.parent === this.parent) this.parent.remove(o);
    for (const o of wanted) this.parent.add(o);
  }

  clear(): void {
    for (const it of this.items) it.dispose();
    this.items = [];
  }
}

class TextHost {
  readonly object: Text;
  private text: string;
  constructor(
    core: RenderCore,
    text: string,
    readonly key = "",
  ) {
    this.text = text;
    this.object = new Text({ text, color: core.theme.color.text, fontSize: core.theme.font.m, wordBreak: "break-word" });
  }
  set(text: string) {
    if (text !== this.text) this.object.setProperties({ text: (this.text = text) });
  }
  dispose() {
    disposeObject(this.object);
  }
}

export class ElementHost {
  readonly typeName: string;
  readonly object: Component | undefined;
  private instance: XRComponentInstance | undefined;
  node: ElementNode;
  private good: ElementNode | null = null;
  private scope: XRScope;
  private seenEpoch = -1;
  private seenStreaming: boolean | undefined;
  private readonly ctx: XRContext;
  disposed = false;
  pending = false;

  constructor(
    private readonly core: RenderCore,
    node: ElementNode,
    scope: XRScope,
    readonly key = "",
  ) {
    this.typeName = node.typeName;
    this.node = node;
    this.scope = scope;
    this.ctx = this.makeContext();
    const factory = core.components(node.typeName);
    if (!factory) return;
    try {
      this.instance = factory(this.ctx);
      this.object = this.instance.object;
    } catch (error) {
      this.report(error);
      return;
    }
    this.run(node);
  }

  /** A new chunk or pass: update unless nothing this element reads has changed. */
  sync(node: ElementNode, scope: XRScope) {
    if (this.disposed) return;
    const same =
      rendersSame(this.node, node) &&
      // An element that just got its closing paren updates too (images wait for it, see imageSrc).
      this.node.partial === node.partial &&
      sameScope(this.scope, scope) &&
      this.seenEpoch === this.core.epoch &&
      this.seenStreaming === this.core.isStreaming;
    this.scope = scope;
    if (!rendersSame(this.node, node) || this.node.partial !== node.partial) this.node = node;
    if (same) return;
    this.run(this.node);
  }

  /** Update the instance; on a throw keep showing the last good element (React's boundary). */
  run(node: ElementNode) {
    // Hosts and tests find an element's object by its statement (\`name = Button(...)\`).
    if (this.object) this.object.userData.statementId = node.statementId;
    if (!this.instance) return;
    this.seenEpoch = this.core.epoch;
    this.seenStreaming = this.core.isStreaming;
    try {
      this.instance.update(node.props as Record<string, unknown>);
      this.good = node;
      this.core.runtime.setRenderError(this, null);
    } catch (error) {
      this.report(error);
      if (this.good && this.good !== node) {
        try {
          this.instance.update(this.good.props as Record<string, unknown>);
        } catch {
          // The last good element fails too now (its state changed): leave what is drawn.
        }
      }
    }
  }

  private report(error: unknown) {
    this.core.runtime.setRenderError(this, { component: this.typeName, error });
  }

  private makeContext(): XRContext {
    const host = this;
    const core = this.core;
    return {
      get theme() {
        return core.theme;
      },
      get view() {
        return core.view;
      },
      get isStreaming() {
        return core.isStreaming;
      },
      get partial() {
        return host.node.partial === true;
      },
      get scope() {
        return host.scope;
      },
      get statementId() {
        return host.node.statementId;
      },
      slot: (parent) => new ChildSlot(core, parent, () => host.scope),
      stateField: (name, value) =>
        resolveStateField(
          name,
          value,
          core.view.store,
          core.view.evaluationContext,
          (field) => core.view.getFieldValue(host.scope.formName, field),
          // As react-lang's useStateField: no componentType.
          (field, next) => core.view.setFieldValue(host.scope.formName, undefined, field, next, true),
        ),
      triggerAction: (label, action) => {
        void core.view.triggerAction(label, host.scope.formName, action as never);
      },
      applyDefault: (name, existingValue, defaultValue, componentType) =>
        core.view.applyDefault({
          formName: host.scope.formName,
          componentType: componentType ?? host.typeName,
          name,
          existingValue,
          defaultValue,
        }),
      // Run this element's update again on its own: a render pass from the root would stop at
      // the first unchanged ancestor and never reach it.
      invalidate: () => {
        if (host.pending || host.disposed) return;
        host.pending = true;
        queueMicrotask(() => {
          host.pending = false;
          if (!host.disposed) host.run(host.node);
        });
      },
      refresh: () => {
        core.epoch++;
        core.requestRender();
      },
      portal: (object) => {
        object.setProperties({ positionType: "absolute", inset: 0 });
        core.root.add(object);
        return () => object.removeFromParent();
      },
      onFrame: (fn) => {
        const wrapped = (delta: number) => (host.disposed ? false : fn(delta));
        core.frames.add(wrapped);
      },
    };
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.core.runtime.setRenderError(this, null);
    try {
      this.instance?.dispose?.();
    } finally {
      if (this.object) disposeObject(this.object);
    }
  }
}

/** Detach a uikit object and release it and every uikit object inside it. */
export function disposeObject(object: Component) {
  object.removeFromParent();
  // Collect first: dispose() changes the children lists traverse() walks.
  const all: Component<any>[] = [];
  object.traverse((o) => {
    if (o instanceof Component) all.push(o);
  });
  for (const c of all.reverse()) c.dispose();
}

/** A plain column container (for components that need a dedicated slot container). */
export const column = (props: ConstructorParameters<typeof Container>[0] = {}) =>
  new Container({ flexDirection: "column", ...props });
