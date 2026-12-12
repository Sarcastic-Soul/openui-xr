/// <reference types="vite/client" />
// Saved answers for replay mode (no model call), in the standard library's OpenUI Lang.
// The bigger programs live in ../../fixtures (the tests stream the same files).
const files = import.meta.glob("../../fixtures/*.oui", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
const fixture = (name: string) => files[`../../fixtures/${name}.oui`] ?? "";

export const SAMPLES: Record<string, string> = {
  "Dashboard (charts)": fixture("dashboard"),
  "Trip plan (tabs, tables)": fixture("trip"),
  "Booking form": fixture("booking"),
  "Shop (cards)": fixture("shop"),
  // A real google/gemini-4-hydrogen-free answer, saved from the live mode.
  "Bike comparison (recorded model answer)": fixture("bikes-live"),
  "Welcome card": `root = Stack([card])
card = Card([header, intro, sep, how, btns])
header = CardHeader("OpenUI XR", "OpenUI Lang, drawn natively in 3D")
intro = TextContent("Every line the model writes becomes a real Three.js panel, built while the answer streams.", "large")
sep = Separator()
how = TextContent("Cards stand off the page, so in a headset the answer has real depth.")
btns = Buttons([Button("Try a chart", @ToAssistant("Show me a chart"), "primary"), Button("Read the code", @ToAssistant("How does it work?"), "secondary")])`,

};

// Saved edit-mode replies (patches), applied with renderer.edit() and no model call.
const edits = import.meta.glob("../../fixtures/edits/*.oui", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
export const EDITS: Record<string, string> = {
  "Dashboard (charts)": edits["../../fixtures/edits/dashboard.oui"] ?? "",
};
