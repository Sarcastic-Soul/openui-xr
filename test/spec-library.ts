// The OpenUI spec's test library (test/conformance/1.0/library.json) as XR libraries, for the
// conformance tests. Two variants:
// - "stub": Form, Input and Button as react-lang's own conformance test renders them.
// - "real": this package's standard Form, Input and Button (the spec's Form takes `children`, the
//   standard one `fields`, so a thin adapter maps the prop).
// Any other component renders all its props as children.
import fs from "node:fs";
import path from "node:path";
import * as z from "zod/v4";
import { createLibrary, defineAction, defineComponent, defineFunction, markReactive, type Library } from "@openuidev/lang-core";
import { Container, Text } from "@pmndrs/uikit";
import { defineXRComponent, standardComponents, type XRComponent } from "../src";

type Dict = Record<string, unknown>;
type Params = { properties?: Dict };

export const FIXTURES = path.join(__dirname, "conformance/1.0");
export const read = (...p: string[]) => fs.readFileSync(path.join(FIXTURES, ...p), "utf8");
export const dirs = (...p: string[]) =>
  fs
    .readdirSync(path.join(FIXTURES, ...p), { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

export const spec = JSON.parse(read("library.json")) as {
  root: string;
  schema: { $defs: Record<string, Params>; actions?: Record<string, { params: Params }>; functions?: Record<string, { description: string; params: Params }> };
  components: Record<string, { signature: string; description: string }>;
};

/** Handlers the stub components leave on their objects. */
export interface StubHandle {
  click?: () => void;
  type?: (text: string) => void;
}

const generic: XRComponent = defineXRComponent((ctx) => {
  const object = new Container({ flexDirection: "column" });
  const children = ctx.slot(object);
  return { object, update: (p) => children.set(Object.values(p)) };
});

const stubForm = defineXRComponent((ctx) => {
  const object = new Container({ flexDirection: "column" });
  const children = ctx.slot(object);
  return { object, update: (p) => children.set(p.children, { formName: p.name as string }) };
});

const stubInput = defineXRComponent((ctx) => {
  const object = new Text({ text: "" });
  return {
    object,
    update(p) {
      const name = p.name as string;
      // react-lang's test Input: a bound $variable takes the plain value, a form field "input".
      const field = ctx.stateField<string>(name, p.value);
      object.setProperties({ text: String(field.value ?? p.placeholder ?? "") });
      object.userData.stub = {
        type: (text: string) =>
          field.isReactive ? field.setValue(text) : ctx.view.setFieldValue(ctx.scope.formName, "input", name, text),
      } satisfies StubHandle;
    },
  };
});

const stubButton = defineXRComponent((ctx) => {
  const object = new Container({});
  const label = new Text({ text: "" });
  object.add(label);
  return {
    object,
    update(p) {
      label.setProperties({ text: String(p.label ?? "") });
      object.userData.stub = { click: () => ctx.triggerAction(String(p.label), p.action) } satisfies StubHandle;
    },
  };
});

// The standard Form with the spec's `children` as its fields.
const realForm = defineXRComponent((ctx) => {
  const inner = standardComponents.Form(ctx);
  return { ...inner, update: (p) => inner.update({ name: p.name, fields: p.children }) };
});

const variants: Record<"stub" | "real", Record<string, XRComponent>> = {
  stub: { Form: stubForm, Input: stubInput, Button: stubButton },
  real: { Form: realForm, Input: standardComponents.Input, Button: standardComponents.Button },
};

function props({ properties = {} }: Params, bindable = new Set<string>()) {
  const shape = Object.keys(properties).map((key) => {
    const s = z.any();
    if (bindable.has(key)) markReactive(s);
    return [key, s];
  });
  return z.object(Object.fromEntries(shape));
}

/** library.json's one function, which a client supplies. */
const FUNCTIONS: Record<string, (args: Dict) => unknown> = { Upper: ({ text }) => String(text ?? "").toUpperCase() };

export function specLibrary(variant: "stub" | "real"): Library<XRComponent | null> {
  const components = variants[variant];
  return {
    ...createLibrary({
      components: Object.entries(spec.components).map(([name, { signature, description }]) =>
        defineComponent({
          name,
          description,
          props: props(spec.schema.$defs[name], new Set([...signature.matchAll(/(\w+)\??: \$binding</g)].map((m) => m[1]))),
          component: (components[name] ?? generic) as never,
        }),
      ),
      functions: Object.entries(spec.schema.functions ?? {}).map(([name, f]) =>
        defineFunction({ name, description: f.description, params: props(f.params), fn: FUNCTIONS[name] as never }),
      ),
      actions: Object.entries(spec.schema.actions ?? {}).map(([name, a]) => defineAction({ name, description: "", params: props(a.params) })) as never,
      root: spec.root,
    }),
    toJSONSchema: () => spec.schema,
  } as unknown as Library<XRComponent | null>;
}
