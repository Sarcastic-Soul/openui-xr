import { type ElementNode } from "@openuidev/lang-core";
import { type RendererRuntime, type RendererView } from "@openuidev/lang-core/runtime";
import { Component, Container } from "@pmndrs/uikit";
import type { XRTheme } from "./theme";
import type { Slot, XRComponent, XRScope } from "./types";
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
export declare class ChildSlot implements Slot {
    private readonly core;
    private readonly parent;
    private readonly parentScope;
    private items;
    constructor(core: RenderCore, parent: Component, parentScope: () => XRScope);
    get size(): number;
    set(value: unknown, extra?: Partial<XRScope>): void;
    /** Put the items' objects in the container in slot order (yoga lays out in child order). */
    private order;
    clear(): void;
}
export declare class ElementHost {
    private readonly core;
    readonly key: string;
    readonly typeName: string;
    readonly object: Component | undefined;
    private instance;
    node: ElementNode;
    private good;
    private scope;
    private seenEpoch;
    private seenStreaming;
    private readonly ctx;
    disposed: boolean;
    pending: boolean;
    constructor(core: RenderCore, node: ElementNode, scope: XRScope, key?: string);
    /** A new chunk or pass: update unless nothing this element reads has changed. */
    sync(node: ElementNode, scope: XRScope): void;
    /** Update the instance; on a throw keep showing the last good element (React's boundary). */
    run(node: ElementNode): void;
    private report;
    private makeContext;
    dispose(): void;
}
/** Detach a uikit object and release it and every uikit object inside it. */
export declare function disposeObject(object: Component): void;
/** A plain column container (for components that need a dedicated slot container). */
export declare const column: (props?: ConstructorParameters<typeof Container>[0]) => Container<import("@pmndrs/uikit").BaseOutProperties>;
