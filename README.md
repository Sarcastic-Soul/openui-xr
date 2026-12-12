# OpenUI XR

**Render streamed OpenUI Lang as real 3D UI in any Three.js scene, on a desktop browser or in a WebXR headset.**

A renderer for [OpenUI](https://github.com/thesysdev/openui). The model writes the same OpenUI Lang it writes for `@openuidev/react-ui`, with the same system prompt, and OpenUI XR draws it as native [uikit](https://github.com/pmndrs/uikit) panels: cards lift off the page, bar charts are boxes that grow as the numbers stream in, pies are extruded slices, and every button, tab and form field works with a mouse or a controller ray. No React and no DOM overlay at runtime.

![The dashboard sample: KPI cards, a 3D grouped bar chart, an extruded donut and radial rings](docs/dashboard.png)

| Charts | Forms | Cards | Real model answer | Emulated headset |
|---|---|---|---|---|
| ![Line, area, stacked bar, horizontal bar and radar charts](docs/charts.png) | ![A booking form with a date picker, slider, option cards, chips and checkboxes](docs/form.png) | ![Product cards, metric cards and images](docs/cards.png) | ![A live answer from google/gemini-4-hydrogen-free](docs/live-model.png) | ![The dashboard inside an IWER WebXR session with two controller rays](docs/webxr-emulated.png) |

## What it does

- **All 82 components of the OpenUI standard library** (`@openuidev/react-ui@0.20.3`), with the same names, props and descriptions. 68 have their own 3D component. The other 14 (`TabItem`, `Series`, `SelectItem` and so on) are data that their parent draws.
- **Same prompt as react-ui.** The component schemas are copied from react-ui by a script (`npm run vendor`), and a test checks that `xrSchemaLibrary.toSpec()` and the prompt options deep-equal react-ui's. Your backend does not change.
- **Streams.** Built on `createRendererRuntime` from `@openuidev/lang-core/runtime`. Each chunk updates the existing objects in place (keyed by position and type, skipped when `rendersSame`), so nothing flickers or rebuilds. Inputs stay disabled until streaming ends.
- **Interactive.** Buttons run actions (`@ToAssistant`, `@OpenUrl`, `@Set`, `@Run`, `@Reset`), forms keep values in the runtime's form state and validate with OpenUI's rules, `$variables` bind both ways, and `Query()` and `Mutation()` call your tool provider.
- **Charts in 3D.** Bar, horizontal bar, line, area, radar, pie, radial, single stacked bar and scatter charts are real geometry with hover readouts. In a scatter chart the `z` value becomes depth.
- **Desktop and WebXR.** Pointer events come from `@pmndrs/pointer-events`, so mouse, touch and controller rays all work. The demo starts Meta's IWER emulator when there is no headset.
- **Each element fails on its own.** If a component throws, it keeps showing its last good state and reports a `render-error`, like a React error boundary.
- **Phosphor icons.** OpenUI's Lucide icon names map to Phosphor (2,098 of 2,509 names, about 84%, with category fallbacks for the rest).

## Install

The package is not on npm yet. Install it from GitHub, or from a local clone:

```bash
npm install github:Sarcastic-Soul/openui-xr three @pmndrs/pointer-events
# or, from a clone:
git clone https://github.com/Sarcastic-Soul/openui-xr && cd openui-xr && npm install && npm pack
npm install /path/to/openui-xr-0.1.0.tgz three @pmndrs/pointer-events
```

`three` is a peer dependency. `@pmndrs/pointer-events` is only needed for clicks (any uikit event setup works). Installing from git runs `npm run build` through the `prepare` script.

## Usage

```ts
import * as THREE from "three";
import { reversePainterSortStable } from "@pmndrs/uikit";
import { forwardHtmlEvents } from "@pmndrs/pointer-events";
import { createXRLibrary, createXRRenderer } from "openui-xr";

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.localClippingEnabled = true; // uikit clips scrolling content
renderer.setTransparentSort(reversePainterSortStable);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.01, 50);

const ui = createXRRenderer({
  library: createXRLibrary(),
  maxHeight: 1100, // uikit pixels; longer answers scroll inside the panel
  onAction: (event) => sendToYourChat(event), // e.g. continue_conversation with formState
  toolProvider: { getWeather: async (args) => fetchWeather(args) }, // for Query() / Mutation()
});
ui.object.position.set(0, 1.6, -1); // meters; the panel hangs from its top edge
scene.add(ui.object);

const pointers = forwardHtmlEvents(renderer.domElement, () => camera, scene);

// Feed it the response as it streams.
let text = "";
for await (const chunk of streamFromYourBackend()) {
  text += chunk;
  ui.update(text, true);
}
ui.update(text, false);

let last = performance.now();
renderer.setAnimationLoop((time) => {
  pointers.update();
  ui.tick(time - last); // layout and animations
  last = time;
  renderer.render(scene, camera);
});
```

The backend uses the standard OpenUI prompt. Either keep `openuiLibrary` from `@openuidev/react-ui` on the server, or use the copy in this package, which is equal to it:

```ts
import { generateSystemPrompt } from "@openuidev/lang-core";
import { xrPromptOptions, xrSchemaLibrary } from "openui-xr";

const system = generateSystemPrompt({ library: xrSchemaLibrary.toSpec(), promptOptions: xrPromptOptions });
```

### Your own components

A component is a factory that gets a context and returns a uikit object with `update(props)` and an optional `dispose()`. Pass it to `createXRLibrary` to replace a standard one (the schema and the prompt stay the same):

```ts
import { Container, Text } from "@pmndrs/uikit";
import { createXRLibrary, defineXRComponent } from "openui-xr";

const Tag = defineXRComponent<{ text?: string }>((ctx) => {
  const object = new Container({ paddingX: 10, paddingY: 4, borderRadius: 999, backgroundColor: ctx.theme.color.accent });
  const label = new Text({ text: "", fontSize: 12, color: "white" });
  object.add(label);
  return { object, update: (props) => label.setProperties({ text: props.text ?? "" }) };
});

const library = createXRLibrary({ Tag });
```

The context gives `slot(parent)` for child elements, `stateField(name, value)` for form fields and `$bindings`, `triggerAction(label, action)`, `invalidate()` to run your `update` again after local changes, `portal(object)` for dialogs, `onFrame(fn)` for animations, plus `theme`, `view`, `isStreaming` and the form `scope`.

## Components

| Group | Components | Notes |
|---|---|---|
| Layout | Stack, Card, CardHeader, Separator, Tabs (TabItem), Accordion (AccordionItem), Carousel, Modal, Steps (StepsItem) | Cards are lifted in z; tabs follow the tab the model is writing into; Modal is bound to a `$variable` |
| Text | TextContent, MarkDownRenderer, Callout, TextCallout, CodeBlock, InlineHeader, Label | Markdown headings, lists, quotes, code and rules; Callout hides itself after 3 s when bound |
| Media | Image, ImageBlock, ImageGallery, Icon, IconButton | Gallery opens a preview; Lucide names map to Phosphor |
| Data | Table (Col), EditableTable, EntityList, ListBlock, ListItem, TagBlock, Tag | Tables page by 10; EditableTable saves through the form state like react-ui |
| Charts | BarChart, HorizontalBarChart, LineChart, AreaChart, RadarChart (Series), PieChart, RadialChart, SingleStackedBarChart (Slice), ScatterChart (ScatterSeries, Point) | Real 3D geometry with grow and draw-in animations and hover readouts |
| Forms | Form, FormControl, Input, TextArea, Select (SelectItem), DatePicker, Slider, CheckBoxGroup (CheckBoxItem), RadioGroup (RadioItem), SwitchGroup (SwitchItem), Chips (ChipItem), OptionCards (OptionCard), Button, Buttons | OpenUI validation rules, required marks, error text |
| Card atoms | SnippetCardBlock/Item, OverviewCardBlock/Item, ContextCardBlock/Item, CompositeCardBlock/Item, VisualCardBlock/Item, Text, BoldText, IconText, ImageText, ImageTextLarge, MetricIndicatorInline, MetricIndicatorWithStrikethrough | Clicking an item sends its details with the action, like react-ui |

**Coverage: 82 of 82.** Names in brackets are the 14 data-only types their parent draws.

## Tests and conformance

```bash
npm test          # vitest, no browser needed
npm run typecheck
npm run build     # the library, into dist/
```

28 tests, all passing:

- **Spec equality (4).** The copied schemas, component names and prompt options deep-equal those in the installed `@openuidev/react-ui@0.20.3`.
- **OpenUI conformance (13).** The 12 interaction cases from the OpenUI spec (`spec/fixtures/1.0`, copied into `test/conformance/1.0`) run through `createXRRenderer`, with the same steps and checks as lang-core's own `conformance.interactions.test.ts`: typing, clicks, action events, form state, `$variable` state and tool calls. **12 of 12 pass.** Clicks and typing go to the handlers of the uikit objects the renderer built.
- **Standard components (3).** Clicks through the real uikit handlers on option cards, chips, checkboxes, radios, a required Select (the submit is blocked until it has a value), a Modal bound to `$show`, and Tabs.
- **Fixtures (6).** Each of the 5 programs in `fixtures/` streams in 37-character chunks with no parse, validation or render errors at any point, and one more test checks that together they use every component.
- **Rendering and axes (2).** Objects are kept across chunks; chart axes use round steps.

## Demo

```bash
npm install
npm run dev            # http://localhost:5301
```

- **Replay** streams a saved program with no model call. Pick one of the samples (dashboard, trip plan, booking form, shop, a recorded real model answer, a welcome card) and press Replay.
- **Ask (live)** sends your prompt to the OpenUI Gateway (`https://api.thesys.dev/v1`, model `google/gemini-4-hydrogen-free`) through a small route in the Vite dev server. The key stays in that server process and never reaches the browser. Put `THESYS_API_KEY=...` in `.env.local`, or point at another env file:

  ```bash
  OPENUI_XR_ENV=../app/.env npm run dev
  ```

  `OPENUI_XR_MODEL` picks another model.
- **Enter VR (emulated)** starts a WebXR session. Without a headset it uses Meta's [IWER](https://github.com/meta-quest/immersive-web-emulator) with its DevUI, so you can move the head and the controllers; pull the trigger to click.
- Drag to orbit and scroll to zoom. Add `?full` to the URL to show the whole panel without inner scrolling.

### Scenario for a screen recording

Deep links make the recording repeatable: `?sample=<name>&autoplay` streams a sample as soon as the page loads.

1. `http://localhost:5301/?sample=Dashboard%20(charts)&autoplay`: the KPI cards appear, then the bars grow while the numbers stream in. Hover a bar to see its value; orbit to show the depth.
2. `?sample=Booking%20form&autoplay`: pick a date, drag the guests slider, choose Terrace and two chips, press Book (the form stops you until Name and Email are filled), then open Booking policy and close it.
3. `?sample=Trip%20plan%20(tabs%2C%20tables)&autoplay`: switch tabs, open an accordion row, page the carousel.
4. `?sample=Bike%20comparison%20(recorded%20model%20answer)&autoplay`: a real model answer, replayed.
5. Press **Enter VR (emulated)** and click a button with the controller ray.

`node scripts/shot.mjs <url> <out.png> [waitMs] [js]` takes a screenshot with the project's Playwright and the system Chrome.

## Limits

- Text input uses uikit's `Input`, which relies on a hidden HTML input. It works in desktop browsers; on a headset it depends on the browser's keyboard. Not tested on a real headset (there was none); tested with IWER only.
- The bundled font is Inter with Latin, Latin Extended-A and common punctuation (354 glyphs). Other scripts need your own MSDF font through uikit's `fontFamilies`.
- Remote images must allow CORS.
- Icon names with no Phosphor match fall back by category, then to a neutral dot.

## How it is built

- `scripts/vendor-library.ts` copies the component schemas and descriptions from react-ui's `genui-lib` (ts-morph), drops React, and writes `src/library/generated/` with an MIT notice.
- `src/renderer.ts` drives the OpenUI runtime (render, mount, commit, subscribe) and `src/reconcile.ts` turns the element tree into uikit objects.
- `src/components/` holds the 3D components; `src/icons/` the Phosphor map (`npm run icons`); `src/fonts/` the MSDF font (`scripts/build-font.sh`).

## License

MIT. The component schemas and descriptions come from [OpenUI](https://github.com/thesysdev/openui) (MIT, Thesys Inc.), icons from [Phosphor](https://github.com/phosphor-icons/core) (MIT), and the font from [Inter](https://github.com/rsms/inter) (SIL Open Font License 1.1).
