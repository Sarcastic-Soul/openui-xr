// Stack, Card, CardHeader, TextContent, Button, Buttons, Separator.
import { Container } from "@pmndrs/uikit";
import { flexProps } from "../theme";
import { defineXRComponent } from "../types";
import { Label, buttonStyle, clickWhen, surface, surfaceStyle, type ButtonSize, type ButtonVariant, type TextRole } from "./kit";
import { needsValidation } from "./actions";
import { MarkdownView } from "./markdown";

type Flex = { direction?: string; gap?: string; align?: string; justify?: string; wrap?: boolean };

export const Stack = defineXRComponent<Flex & { children?: unknown }>((ctx) => {
  // No width: a column parent stretches it, and in a row it takes only what it needs (as on the web).
  const object = new Container({ flexDirection: "column" });
  const children = ctx.slot(object);
  return {
    object,
    update(props) {
      // react-ui: wrapped rows ignore justify "between" (it would leave big gutters).
      const justify = props.wrap && props.justify === "between" ? "start" : props.justify;
      object.setProperties(flexProps(ctx.theme, { ...props, justify }));
      children.set(props.children);
    },
  };
});

export const Card = defineXRComponent<Flex & { children?: unknown; variant?: "card" | "sunk" | "clear" }>((ctx) => {
  // Cards share space in row layouts (flex: 1) and are full width in columns, like react-ui.
  const object = surface(ctx.theme, "card", { flexGrow: 1, flexShrink: 1, flexBasis: 0, minWidth: 0 });
  const children = ctx.slot(object);
  return {
    object,
    update(props) {
      object.setProperties({ ...surfaceStyle(ctx.theme, props.variant ?? "card"), ...flexProps(ctx.theme, props) });
      children.set(props.children);
    },
  };
});

export const CardHeader = defineXRComponent<{ title?: string; subtitle?: string }>((ctx) => {
  const object = new Container({ flexDirection: "column", gap: 4 });
  const title = new Label(ctx.theme, "title");
  const subtitle = new Label(ctx.theme, "subtitle");
  object.add(title.object, subtitle.object);
  return {
    object,
    update(props) {
      title.set(props.title);
      subtitle.set(props.subtitle);
    },
  };
});

const TEXT_ROLES: Record<string, TextRole> = {
  small: "small",
  default: "body",
  large: "large",
  "small-heavy": "small-heavy",
  "large-heavy": "large-heavy",
};

export const TextContent = defineXRComponent<{ text: string; size?: string }>((ctx) => {
  // "Supports markdown": the same view as MarkDownRenderer, in the size's text style.
  const md = new MarkdownView(ctx.theme, "body");
  return {
    object: md.object,
    update(props) {
      md.set(props.text, TEXT_ROLES[props.size ?? "default"] ?? "body");
    },
  };
});

export const Button = defineXRComponent<{
  label: string;
  action?: unknown;
  variant?: ButtonVariant;
  type?: "normal" | "destructive";
  size?: ButtonSize;
}>((ctx) => {
  let props: Parameters<ReturnType<typeof Button>["update"]>[0] = { label: "" };
  const label = new Label(ctx.theme, "label", "", { color: undefined, fontSize: undefined, fontWeight: undefined });
  const object = new Container({});
  object.add(label.object);
  object.setProperties({
    onClick: clickWhen(
      () => !ctx.isStreaming,
      () => {
        const variant = props.variant ?? "primary";
        // Primary buttons in a form validate first, as react-ui's Button does.
        if (ctx.scope.validator && variant === "primary" && needsValidation(props.action) && !ctx.scope.validator.validateForm()) {
          return;
        }
        ctx.triggerAction(props.label, props.action);
      },
    ),
  });
  return {
    object,
    update(next) {
      props = next;
      object.setProperties(
        buttonStyle(ctx.theme, next.variant ?? "primary", next.type === "destructive", next.size ?? "medium", ctx.isStreaming),
      );
      label.set(next.label);
    },
  };
});

export const Buttons = defineXRComponent<{ buttons?: unknown; direction?: "row" | "column" }>((ctx) => {
  const object = new Container({ flexWrap: "wrap", gap: ctx.theme.space.s });
  const buttons = ctx.slot(object);
  return {
    object,
    update(props) {
      const column = props.direction === "column";
      object.setProperties({ flexDirection: column ? "column" : "row", alignItems: column ? "stretch" : "center" });
      buttons.set(props.buttons);
    },
  };
});

export const Separator = defineXRComponent<{ orientation?: "horizontal" | "vertical" }>((ctx) => {
  const object = new Container({ backgroundColor: ctx.theme.color.border, flexShrink: 0 });
  return {
    object,
    update(props) {
      const vertical = props.orientation === "vertical";
      object.setProperties(vertical ? { width: 1, height: "100%", alignSelf: "stretch" } : { height: 1, width: "100%" });
    },
  };
});
