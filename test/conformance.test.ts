// The interaction cases of the OpenUI spec (spec/fixtures/1.0), run through createXRRenderer.
// Same steps and checks as lang-core's conformance.interactions.test.ts (its headless driver) and
// react-lang's version (its <Renderer>): here the program is drawn as uikit objects, and clicks and
// typing go to the handlers of the objects the renderer actually built.
import fs from "node:fs";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { describe, expect, it } from "vitest";
import * as z from "zod/v4";
import { createLibrary, defineAction, defineComponent, markReactive, type ActionEvent, type Library } from "@openuidev/lang-core";
import { Container, Text } from "@pmndrs/uikit";
import type { Object3D } from "three";
import { createXRRenderer, defineXRComponent, type XRComponent } from "../src";

type Dict = Record<string, unknown>;
type Params = { properties?: Dict };

const FIXTURES = path.join(__dirname, "conformance/1.0");
const read = (...p: string[]) => fs.readFileSync(path.join(FIXTURES, ...p), "utf8");
const dirs = (...p: string[]) =>
  fs
    .readdirSync(path.join(FIXTURES, ...p), { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
const spec = JSON.parse(read("library.json")) as {
  root: string;
  schema: { $defs: Record<string, Params>; actions?: Record<string, { params: Params }> };
  components: Record<string, { signature: string; description: string }>;
};

// ─── XR components for the spec's test library ───

// Handlers the test can reach, on the object each element built.
interface Handle {
  id: string | undefined;
  click?: () => void;
  type?: (text: string) => void;
}
const handle = (object: Object3D, h: Handle) => void (object.userData.oui = h);

// As react-lang's test renderers: Form renders its children under its name, Input and Button
// take events, any other component renders all its props.
const generic: XRComponent = defineXRComponent((ctx) => {
  const object = new Container({ flexDirection: "column" });
  const children = ctx.slot(object);
  return { object, update: (p) => children.set(Object.values(p)) };
});

const Form = defineXRComponent((ctx) => {
  const object = new Container({ flexDirection: "column" });
  const children = ctx.slot(object);
  return { object, update: (p) => children.set(p.children, { formName: p.name as string }) };
});

const Input = defineXRComponent((ctx) => {
  const object = new Text({ text: "" });
  return {
    object,
    update(p) {
      const name = p.name as string;
      // useStateField: a bound $variable takes the plain value, a form field its componentType.
      const field = ctx.stateField<string>(name, p.value);
      object.setProperties({ text: String(field.value ?? p.placeholder ?? "") });
      handle(object, {
        id: ctx.statementId,
        type: (text) =>
          field.isReactive ? field.setValue(text) : ctx.view.setFieldValue(ctx.scope.formName, "input", name, text),
      });
    },
  };
});

const Button = defineXRComponent((ctx) => {
  const object = new Container({});
  const label = new Text({ text: "" });
  object.add(label);
  return {
    object,
    update(p) {
      label.setProperties({ text: String(p.label ?? "") });
      handle(object, { id: ctx.statementId, click: () => ctx.triggerAction(String(p.label), p.action) });
    },
  };
});

const xrComponents: Record<string, XRComponent> = { Form, Input, Button };

function props({ properties = {} }: Params, bindable = new Set<string>()) {
  const shape = Object.keys(properties).map((key) => {
    const s = z.any();
    if (bindable.has(key)) markReactive(s);
    return [key, s];
  });
  return z.object(Object.fromEntries(shape));
}

const library = {
  ...createLibrary({
    components: Object.entries(spec.components).map(([name, { signature, description }]) =>
      defineComponent({
        name,
        description,
        props: props(spec.schema.$defs[name], new Set([...signature.matchAll(/(\w+)\??: \$binding</g)].map((m) => m[1]))),
        component: (xrComponents[name] ?? generic) as never,
      }),
    ),
    actions: Object.entries(spec.schema.actions ?? {}).map(([name, a]) =>
      defineAction({ name, description: "", params: props(a.params) }),
    ) as never,
    root: spec.root,
  }),
  toJSONSchema: () => spec.schema,
} as unknown as Library<XRComponent | null>;

// ─── Running a case ───

function handles(root: Object3D) {
  const out = new Map<string, Handle>();
  root.traverse((o) => {
    const h = o.userData.oui as Handle | undefined;
    if (h?.id) out.set(h.id, h);
  });
  return out;
}

const json = (v: unknown) => (v === undefined ? null : JSON.parse(JSON.stringify(v)));
const same = (a: unknown, b: unknown) => isDeepStrictEqual(json(a), json(b));
const str = JSON.stringify;

async function runInteractions(program: string, { interactions: steps, expected }: { interactions: Dict[]; expected: Dict }) {
  const events: Dict[] = [];
  const toolCalls: Dict[] = [];
  const tools: Record<string, (args: Dict) => Promise<unknown>> = {};
  const setTool = (name: string, result: unknown) => {
    tools[name] = async (args) => (toolCalls.push({ tool: name, args: json(args) }), json(result));
  };
  // Tool steps before the first user step apply before the program mounts.
  let i = 0;
  for (; i < steps.length && "tool" in steps[i]; i++) setTool(steps[i].tool as string, steps[i].result);

  const errors: string[] = [];
  const renderer = createXRRenderer({
    library,
    toolProvider: tools,
    onAction: (e: ActionEvent) => events.push(e as unknown as Dict),
    onError: (list) => errors.push(...list.filter((e) => e.code === "render-error").map((e) => e.message)),
  });
  // A few macrotask turns, each followed by the re-render it scheduled (a microtask here).
  const settle = async () => {
    for (let k = 0; k < 5; k++) await new Promise((r) => setTimeout(r, 0));
  };
  const diffs: string[] = [];
  try {
    renderer.update(program, false);
    await settle();
    for (; i < steps.length; i++) {
      const s = steps[i];
      if ("tool" in s) {
        setTool(s.tool as string, s.result);
        continue;
      }
      const [id, text] = "type" in s ? (s.type as [string, string]) : [s.click as string, ""];
      const h = handles(renderer.object).get(id);
      const handler = "type" in s ? h?.type : h?.click;
      if (!handler) {
        diffs.push(`step ${i}: nothing rendered for ${id}`);
        break;
      }
      handler(text);
      await settle();
    }

    // Each expected event is compared on the keys it lists; null means absent or null.
    const want = (expected.events as Dict[]) ?? [];
    const eventsOk =
      want.length === events.length && want.every((w, k) => Object.entries(w).every(([key, v]) => same(v, events[k][key])));
    if (!eventsOk) diffs.push(`events: expected ${str(want)}, got ${str(json(events))}`);
    for (const [key, v] of Object.entries((expected.state as Dict) ?? {})) {
      const got = renderer.view().store.get(key);
      if (!same(v, got)) diffs.push(`state ${key}: expected ${str(v)}, got ${str(got)}`);
    }
    // Consecutive identical calls count once.
    const calls = toolCalls.filter((c, k) => k === 0 || !same(c, toolCalls[k - 1]));
    if (expected.toolCalls && !same(expected.toolCalls, calls))
      diffs.push(`toolCalls: expected ${str(expected.toolCalls)}, got ${str(calls)}`);
    if (errors.length) diffs.push(`render errors: ${errors.join("; ")}`);
  } finally {
    renderer.dispose();
  }
  return diffs;
}

// ─── Registration ───

const cases = dirs().flatMap((area) =>
  dirs(area)
    .filter((name) => fs.existsSync(path.join(FIXTURES, area, name, "interactions.json")))
    .map((name) => [area, name] as const),
);

describe("OpenUI conformance fixtures (interactions), XR renderer", () => {
  it("finds the interaction cases", () => {
    expect(cases.length).toBe(12);
  });

  for (const [area, name] of cases) {
    const id = `${area}/${name}#interactions`;
    it(id, async () => {
      const diffs = await runInteractions(read(area, name, "input.oui"), JSON.parse(read(area, name, "interactions.json")));
      if (diffs.length) expect.fail(`${id}\n  ${diffs.join("\n  ")}`);
    });
  }
});
