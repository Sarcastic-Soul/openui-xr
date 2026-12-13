# OpenUI XR

**Render streamed OpenUI Lang as real 3D UI in any Three.js scene, on a desktop browser or in a WebXR headset.**

Demo video (1 min): https://youtu.be/QMk2p4nuNfE

A renderer for [OpenUI](https://github.com/thesysdev/openui). The model writes the same OpenUI Lang it writes for `@openuidev/react-ui`, with the same system prompt, and OpenUI XR draws it as native [uikit](https://github.com/pmndrs/uikit) panels: cards lift off the page, bar charts are boxes that grow as the numbers stream in, pies are extruded slices, and every button, tab and form field works with a mouse or a controller ray. No React and no DOM overlay at runtime.

![The dashboard sample: KPI cards, a 3D grouped bar chart, an extruded donut and radial rings](docs/dashboard.png)

| Charts | Forms | Cards | Real model answer | Edited in place | Emulated headset |
|---|---|---|---|---|---|
| ![Line, area, stacked bar, horizontal bar and radar charts](docs/charts.png) | ![A booking form with a date picker, slider, option cards, chips and checkboxes](docs/form.png) | ![Product cards, metric cards and images](docs/cards.png) | ![A live answer from google/gemini-4-hydrogen-free](docs/live-model.png) | ![The dashboard after a streamed edit: new title, a note, stacked bars](docs/edit.png) | ![The dashboard inside an IWER WebXR session with two controller rays](docs/webxr-emulated.png) |

## What it does

- **All 82 components of the OpenUI standard library** (`@openuidev/react-ui@0.20.3`), with the same names, props and descriptions. 68 have their own 3D component. The other 14 (`TabItem`, `Series`, `SelectItem` and so on) are data that their parent draws.
- **Same prompt as react-ui.** The component schemas are copied from react-ui by a script (`npm run vendor`), and a test checks that `xrSchemaLibrary.toSpec()` and the prompt options deep-equal react-ui's. Your backend does not change.
- **Edits in place.** `renderer.edit(patch, isStreaming)` merges an edit-mode reply (only the statements that changed) into the answer on screen, with lang-core's `mergeStatements`. Only the changed statements and their parents run again; inserting, deleting or moving a statement keeps every other object.
- **Streams.** Built on `createRendererRuntime` from `@openuidev/lang-core/runtime`. Each chunk updates the existing objects in place (keyed by statement name, skipped when `rendersSame`), so nothing flickers or rebuilds. Inputs stay disabled until streaming ends.
- **Interactive.** Buttons run actions (`@ToAssistant`, `@OpenUrl`, `@Set`, `@Run`, `@Reset`), forms keep values in the runtime's form state and validate with OpenUI's rules, `$variables` bind both ways, and `Query()` and `Mutation()` call your tool provider.
- **Charts in 3D.** Bar, horizontal bar, line, area, radar, pie, radial, single stacked bar and scatter charts are real geometry with hover readouts. In a scatter chart the `z` value becomes depth.
- **Desktop and WebXR.** Pointer events come from `@pmndrs/pointer-events`, so mouse, touch and controller rays all work. The demo starts Meta's IWER emulator when there is no headset.
- **Each element fails on its own.** If a component throws, it keeps showing its last good state and reports a `render-error`, like a React error boundary.
- **Phosphor icons.** OpenUI's Lucide icon names map to Phosphor (2,098 of 2,509 names, about 84%, with category fallbacks for the rest).

## Install

The package is not on npm yet. Download GitHub's source tarball, then install the file:

```bash
curl -L -o openui-xr.tgz https://codeload.github.com/Sarcastic-Soul/openui-xr/tar.gz/refs/heads/master
npm install ./openui-xr.tgz three @pmndrs/pointer-events
```

Or in one step: `npm install --allow-remote=root https://codeload.github.com/Sarcastic-Soul/openui-xr/tar.gz/refs/heads/master three @pmndrs/pointer-events`. npm 12 refuses plain URL installs (`EALLOWREMOTE`) and `npm install github:...` (`EALLOWGIT`) unless you allow them.

The built library (`dist/`) is committed, so this needs no git, no build and no install scripts (npm 12 blocks install scripts by default). The tarball holds only `dist/`, the licenses, this README and `package.json`. From a clone, `npm pack` makes the same package.

`three` is a peer dependency. `@pmndrs/pointer-events` is only needed for clicks (any uikit event setup works).

Two things you may see while installing or type-checking:

- npm 12 lists `@openuidev/lang-core` under blocked install scripts. That script only sends OpenUI's install telemetry (it turns off with `DO_NOT_TRACK=1` or `OPENUI_TELEMETRY_DISABLED=1`); nothing here needs it, so leaving it blocked is fine.
- `@pmndrs/pointer-events` declares its own types for three's pointer events, which clash with recent `@types/three` (`TS2717` in `node_modules/@pmndrs/pointer-events/dist/index.d.ts`). Set `"skipLibCheck": true` in `tsconfig.json`, as this repo does.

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
  onAction: (event) => sendToYourChat(event), // e.g. continue_conversation with formState (below)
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

`event.formState` is keyed by form name, then field: `{ booking: { name: { value: "Ana" } } }`. Like react-ui, a field the user never touched is not in it, even when it shows a default (a Slider's start value, an unticked CheckBox, a Radio, Switch or Chips default). Read missing fields as their defaults.

The backend uses the standard OpenUI prompt. Either keep `openuiLibrary` from `@openuidev/react-ui` on the server, or use the copy in this package, which is equal to it:

```ts
import { generateSystemPrompt } from "@openuidev/lang-core";
import { xrPromptOptions, xrSchemaLibrary } from "openui-xr";

const system = generateSystemPrompt({ library: xrSchemaLibrary.toSpec(), promptOptions: xrPromptOptions });
```

### Editing an answer

For a follow-up like "make the chart stacked", ask the model for an edit instead of a new answer: add `editMode: true` to the prompt options, and send the program on screen (`ui.program()`, which is `null` before the first answer) with the request. The reply holds only the statements that changed. Stream it into `edit()`:

```ts
const system = generateSystemPrompt({ library: xrSchemaLibrary.toSpec(), promptOptions: { ...xrPromptOptions, editMode: true } });
// user message: the current program in an openui fence, then the request

let patch = "";
const current = ui.program();
if (current === null) throw new Error("nothing to edit yet: send a normal request first");
for await (const chunk of streamEdit(current, "Make the chart stacked")) {
  patch += chunk;
  ui.edit(patch, true); // merges whole lines while streaming
}
const merged = ui.edit(patch, false); // the full program now on screen; save it as the new answer
```

Statements with the same name replace the old ones, new names are added, `name = null` deletes, and anything `root` no longer reaches is dropped. While streaming, a statement replaces the old one only once its line is complete. Objects are keyed by statement name, so only changed statements (and the parents that list them) are built again. On the demo dashboard, the saved edit adds a note near the top, retitles and restacks the chart: 413 of the 426 Three.js objects stay the same objects. The other 13 are the new title's glyphs and the icon meshes of the moved KPI cards, which uikit's Svg rebuilds itself.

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

The context gives `slot(parent)` for child elements, `stateField(name, value)` for form fields and `$bindings`, `triggerAction(label, action)`, `invalidate()` to run your `update` again after local changes, `portal(object)` for dialogs, `onFrame(fn)` for animations, plus `theme`, `view`, `isStreaming`, `partial` (this element's call is still being written) and the form `scope`.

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

108 tests, all passing. The OpenUI spec's whole conformance suite (`spec/fixtures/1.0`, copied into `test/conformance/1.0`) runs through `createXRRenderer`:

| Spec cases | Through | Result |
|---|---|---|
| Program cases (level 1): grammar, entry, streaming, evaluation, errors, editing, state | `update()` chunk by chunk and as one batch; editing cases through `edit()` in three pieces. The drawn tree, errors, unresolved names, orphans, state and merged statements are compared with `expected.json` | **58 of 58** |
| Validation rules | lang-core's `validate`, which the Form uses | **1 of 1** |
| Interactions (level 2) with react-lang's test Form, Input and Button | clicks and typing on the objects the renderer built; events, state and tool calls compared | **12 of 12** |
| The same interactions with this package's real Form, Input and Button | the real uikit click handlers and text boxes | **12 of 12**\* |

\* The real Input, like react-ui's, stores a field without the `componentType: "input"` that the spec's test Input sets, so that one key is not compared in this run.

The other tests:

- **Spec equality (4).** The copied schemas, component names and prompt options deep-equal those in the installed `@openuidev/react-ui@0.20.3`.
- **Standard components (4).** Clicks through the real uikit handlers on option cards, chips, checkboxes, radios, a required Select and required single and range DatePickers (the submit is blocked until they have values), a Modal bound to `$show`, and Tabs.
- **Fixtures (7).** Each of the 5 programs in `fixtures/` streams in 37-character chunks with no parse, validation or render errors at any point; together they use every component; and the saved dashboard edit streams through `edit()`.
- **Rendering, identity and axes (7).** Objects are kept across chunks; inserting a sibling at the start or in the middle, deleting one, or swapping them keeps every other object (and the order follows); the saved dashboard edit runs only the five hosts it touches; chart axes use round steps.

## Demo

```bash
npm install
npm run dev            # http://localhost:5301 (PORT=... for another port)
```

- **Replay** streams a saved program with no model call. Pick one of the samples (dashboard, trip plan, booking form, shop, a recorded real model answer, a welcome card) and press Replay.
- **Replay edit** (dashboard) streams a saved edit-mode reply into the answer on screen: a new title, a note and a stacked chart. The KPI cards and the other charts keep their objects (they move down; nothing re-grows).
- **Ask (live)** sends your prompt to the OpenUI Gateway (`https://api.thesys.dev/v1`, model `google/gemini-4-hydrogen-free`) through a small route in the Vite dev server. The key stays in that server process and never reaches the browser. Get a key at [console.thesys.dev/keys](https://console.thesys.dev/keys), then either export it or put it in a gitignored env file:

  ```bash
  cp .env.example .env.local   # then fill in THESYS_API_KEY
  # or: THESYS_API_KEY=... npm run dev
  ```

  `OPENUI_XR_MODEL` picks another model.
- **Edit (live)** sends the program on screen and your request in edit mode; the model's patch streams in through `edit()`.
- **Enter VR** starts a WebXR session. Without a headset it uses Meta's [IWER](https://github.com/meta-quest/immersive-web-emulator) with its DevUI, so you can move the head and the controllers; pull the trigger to click. `npm run check:vr` (with the dev server running) proves this path: it aims the emulated right controller at a panel button, pulls the trigger, checks that the button's action arrived, and saves a screenshot with the DevUI ([docs/vr.png](docs/vr.png)).
- Drag empty space to orbit; the wheel zooms over empty space and scrolls the panel when the pointer is over it. Add `?full` to the URL to show the whole panel without inner scrolling. **Hide** folds the dock (it starts folded at 900 px wide or less).

### Scenario for a screen recording

Deep links make the recording repeatable: `?sample=<name>&autoplay` streams a sample as soon as the page loads.

1. `http://localhost:5301/?sample=Dashboard%20(charts)&autoplay&edit`: the KPI cards appear, then the bars grow while the numbers stream in; then a saved edit restacks the bars and adds a note in place. Hover a bar to see its value; orbit to show the depth.
2. `?sample=Booking%20form&autoplay`: press Book first (the form shows what is required), fill Name and Email, pick a date and a time, drag the guests slider, choose Terrace and two chips, press Book again (the status line shows the action), then open Booking policy and close it.
3. `?sample=Trip%20plan%20(tabs%2C%20tables)&autoplay`: switch tabs, open an accordion row, page the carousel.
4. `?sample=Bike%20comparison%20(recorded%20model%20answer)&autoplay`: a real model answer, replayed.
5. Press **Enter VR** and click a button with the controller ray.

`node scripts/shot.mjs <url> <out.png> [waitMs] [js]` takes a screenshot with Playwright. It uses Playwright's own Chromium (`npx playwright install chromium` once); set `CHROME_PATH` to use an installed Chrome instead. A path like `/?sample=...` is resolved against `http://localhost:$PORT` (default 5301).

## Limits

- **Text entry needs a DOM.** Input and TextArea use uikit's `Input`, which types through a hidden HTML input. That works in desktop browsers. Without a DOM (Node, tests) they fall back to plain text you cannot type into; hosts and tests fill them with `object.userData.textBox.type(text)`. On a headset, typing depends on the browser's system keyboard. **None of this is tested on a real headset** (there was none); only with the IWER emulator.
- The bundled font is Inter with Latin, Latin Extended-A and common punctuation (354 glyphs). Other scripts need your own MSDF font through uikit's `fontFamilies`.
- Remote images must allow CORS. An image loads once its element is complete, so a half-streamed URL is never fetched; an image that still fails is logged by uikit.
- Icon names with no Phosphor match fall back by category, then to a neutral dot.

## How it is built

- `scripts/vendor-library.ts` copies the component schemas and descriptions from react-ui's `genui-lib` (ts-morph), drops React, and writes `src/library/generated/` with an MIT notice.
- `src/renderer.ts` drives the OpenUI runtime (render, mount, commit, subscribe) and `src/reconcile.ts` turns the element tree into uikit objects.
- `src/components/` holds the 3D components; `src/icons/` the Phosphor map (`npm run icons`); `src/fonts/` the MSDF font (`scripts/build-font.sh`).

## License

MIT. The component schemas and descriptions come from [OpenUI](https://github.com/thesysdev/openui) (MIT, Thesys Inc.), icons from [Phosphor](https://github.com/phosphor-icons/core) (MIT), and the font from [Inter](https://github.com/rsms/inter) (SIL Open Font License 1.1).
