// Saved answers for replay mode (no model call). Written in the standard library's OpenUI Lang.
export const SAMPLES: Record<string, string> = {
  "Welcome card": `root = Stack([card])
card = Card([header, intro, sep, how, btns])
header = CardHeader("OpenUI XR", "OpenUI Lang, drawn natively in 3D")
intro = TextContent("Every line the model writes becomes a real Three.js panel, built while the answer streams.", "large")
sep = Separator()
how = TextContent("Cards stand off the page, so in a headset the answer has real depth.")
btns = Buttons([Button("Try a chart", @ToAssistant("Show me a chart"), "primary"), Button("Read the code", @ToAssistant("How does it work?"), "secondary")])`,

  "Trip plan": `root = Stack([title, days, actions])
title = TextContent("3 days in Lisbon", "large-heavy")
days = Stack([d1, d2, d3], "row", "m")
d1 = Card([CardHeader("Day 1", "Alfama"), TextContent("Castle at sunrise, tram 28, fado dinner.")])
d2 = Card([CardHeader("Day 2", "Belém"), TextContent("Tower, monastery, the custard tarts.")])
d3 = Card([CardHeader("Day 3", "Sintra"), TextContent("Pena Palace and the Moorish castle.")])
actions = Buttons([Button("Book hotels", @ToAssistant("Find hotels"), "primary"), Button("Change dates", @ToAssistant("Change dates"), "secondary")])`,
};
