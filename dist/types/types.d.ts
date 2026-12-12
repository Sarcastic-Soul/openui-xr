import type { StateField } from "@openuidev/lang-core";
import type { FieldValidator, RendererView } from "@openuidev/lang-core/runtime";
import type { Component } from "@pmndrs/uikit";
import type { XRTheme } from "./theme";
/** What a component passes down to the elements it renders (React's context, for 3D). */
export interface XRScope {
    /** The enclosing Form's name: form fields store their values under it. */
    formName?: string;
    /** The enclosing Form's validation. */
    validator?: FieldValidator;
    /** Anything else a component wants its descendants to see. */
    [key: string]: unknown;
}
/** Renders a value (an element, text, or an array of them) into one container, in order. */
export interface Slot {
    /** Reconcile `value` into the container: same positions keep their 3D objects. */
    set(value: unknown, scope?: Partial<XRScope>): void;
    /** Remove and dispose everything rendered so far. */
    clear(): void;
    /** Number of items currently rendered. */
    readonly size: number;
}
/** What a 3D component gets: stable for the element's life, values read live. */
export interface XRContext {
    readonly theme: XRTheme;
    readonly view: RendererView;
    /** This element's own call is still being written (its props may be cut off mid-value). */
    readonly partial: boolean;
    /** Streaming (or a framed response not finished yet): inputs must not take changes. */
    readonly isStreaming: boolean;
    readonly scope: XRScope;
    /** The statement that created this element (e.g. "header"), if it has its own line. */
    readonly statementId: string | undefined;
    /** A slot that renders child values into `parent`. Create slots once, in the factory. */
    slot(parent: Component): Slot;
    /** A form field or $binding by name, as react-lang's useStateField resolves it. */
    stateField<T = unknown>(name: string, value: unknown): StateField<T>;
    /** Fire an action (an ActionPlan, a legacy config, or nothing: send the label). */
    triggerAction(label: string, action?: unknown): void;
    /** Persist a field's default once streaming is over, unless the user set one. */
    applyDefault(name: string, existingValue: unknown, defaultValue: unknown, componentType?: string): void;
    /** Run update() again with the last props (local state such as an open tab changed). */
    invalidate(): void;
    /** Every element reads its state again (e.g. a form's errors changed). */
    refresh(): void;
    /** Show `object` over the whole panel (dialogs); returns a function that takes it away. */
    portal(object: Component): () => void;
    /** Call `fn` every frame with the time since the last one (ms) until it returns false or the element goes. */
    onFrame(fn: (deltaMs: number) => boolean | void): void;
}
export interface XRComponentInstance<P = Record<string, unknown>> {
    /** The component's root object, placed by its parent's slot. */
    readonly object: Component;
    /** Called with the evaluated props on creation and whenever they (or the store) change. */
    update(props: P): void;
    dispose?(): void;
}
/** A 3D component: a factory called once per element. */
export type XRComponent<P = any> = (ctx: XRContext) => XRComponentInstance<P>;
/** Typed helper for writing a component. */
export declare function defineXRComponent<P = Record<string, unknown>>(factory: XRComponent<P>): XRComponent<P>;
