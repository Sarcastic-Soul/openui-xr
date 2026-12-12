import { isElementNode } from "@openuidev/lang-core";
import { Container } from "@pmndrs/uikit";
import { defineXRComponent, type XRComponent } from "../types";
import { Label } from "./kit";

/**
 * For a component with no 3D version: its name, its text props, and any nested elements
 * rendered below, so the rest of the answer still shows.
 */
export function fallbackComponent(name: string): XRComponent {
  return defineXRComponent<Record<string, unknown>>((ctx) => {
    const object = new Container({
      flexDirection: "column",
      gap: ctx.theme.space.s,
      padding: ctx.theme.space.m,
      borderWidth: 1,
      borderColor: ctx.theme.color.border,
      borderRadius: ctx.theme.radius.s,
    });
    const title = new Label(ctx.theme, "small", name);
    const body = new Label(ctx.theme, "body");
    const children = new Container({ flexDirection: "column", gap: ctx.theme.space.s });
    object.add(title.object, body.object, children);
    const slot = ctx.slot(children);
    return {
      object,
      update(props) {
        const texts: string[] = [];
        const nested: unknown[] = [];
        for (const value of Object.values(props)) {
          if (typeof value === "string" || typeof value === "number") texts.push(String(value));
          else if (isElementNode(value) || (Array.isArray(value) && value.some((v) => isElementNode(v) || Array.isArray(v)))) nested.push(value);
        }
        body.set(texts.join(" · "));
        slot.set(nested);
      },
    };
  });
}
