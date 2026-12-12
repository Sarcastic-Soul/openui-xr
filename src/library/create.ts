import { createLibrary, defineComponent, type Library } from "@openuidev/lang-core";
import { fallbackComponent } from "../components/fallback";
import { standardComponents } from "../components";
import type { XRComponent } from "../types";
import { openuiComponentGroups, xrSchemaLibrary } from "./index";

export type XRLibrary = Library<XRComponent>;

/**
 * The OpenUI standard library with 3D components: the same names, props, descriptions and
 * prompt as @openuidev/react-ui's openuiLibrary. Pass `overrides` to swap in your own
 * components by name.
 */
export function createXRLibrary(overrides: Record<string, XRComponent> = {}): XRLibrary {
  const components = Object.values(xrSchemaLibrary.components).map((c) =>
    defineComponent({
      name: c.name,
      props: c.props,
      description: c.description,
      component: overrides[c.name] ?? standardComponents[c.name] ?? fallbackComponent(c.name),
    }),
  );
  return createLibrary({ root: xrSchemaLibrary.root, componentGroups: openuiComponentGroups, components });
}

/** Names of the standard components that have a real 3D version (the rest use the fallback). */
export const implementedComponents = (): string[] =>
  Object.keys(xrSchemaLibrary.components).filter((name) => name in standardComponents);
