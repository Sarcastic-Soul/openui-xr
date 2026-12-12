// Clicks on the real standard components, through the uikit handlers a pointer would call.
import { describe, expect, it } from "vitest";
import type { ActionEvent } from "@openuidev/lang-core";
import { Component, Text } from "@pmndrs/uikit";
import type { Object3D } from "three";
import { createXRLibrary, createXRRenderer } from "../src";

const settle = async () => {
  for (let k = 0; k < 5; k++) await new Promise((r) => setTimeout(r, 0));
};

/** Shown: attached to the panel and no ancestor has display "none" (a headless run has no layout). */
function shown(o: Object3D) {
  for (let p: Object3D | null = o; p; p = p.parent)
    if (p instanceof Component && p.properties.peek().display === "none") return false;
  return true;
}

function texts(root: Object3D) {
  const out: string[] = [];
  root.traverse((o) => {
    if (o instanceof Text && shown(o)) out.push(String(o.properties.peek().text ?? ""));
  });
  return out;
}

/** Click the nearest clickable ancestor of the (first visible) text `label`. */
function click(root: Object3D, label: string) {
  let target: Object3D | undefined;
  root.traverse((o) => {
    if (!target && o instanceof Text && shown(o) && o.properties.peek().text === label) target = o;
  });
  if (!target) throw new Error(`no text "${label}"`);
  for (let o: Object3D | null = target; o; o = o.parent) {
    const onClick = o instanceof Component ? o.handlers.peek().onClick : undefined;
    if (onClick) return void onClick({ stopPropagation() {} } as never);
  }
  throw new Error(`"${label}" is not clickable`);
}

function setup(program: string) {
  const events: ActionEvent[] = [];
  const errors: string[] = [];
  const r = createXRRenderer({
    library: createXRLibrary(),
    onAction: (e) => events.push(e),
    onError: (list) => errors.push(...list.filter((e) => e.code === "render-error").map((e) => e.message)),
  });
  r.update(program, false);
  return { r, events, errors };
}

describe("standard components, interactions", () => {
  it("sends form values picked with cards, chips, checkboxes and radios", async () => {
    const { r, events, errors } = setup(`root = Stack([form])
form = Form("prefs", btns, [fSeat, fTags, fDiet, fPay])
fSeat = FormControl("Seating", OptionCards("seating", "single", [OptionCard("inside", "Inside", "Warm"), OptionCard("terrace", "Terrace", "River view")], null, "inside"))
fTags = FormControl("Occasion", Chips("occasion", "multiple", [ChipItem("birthday", "Birthday"), ChipItem("work", "Work dinner")]))
fDiet = FormControl("Diet", CheckBoxGroup("diet", [CheckBoxItem("Vegetarian", "No meat", "veg"), CheckBoxItem("Gluten free", "No wheat", "gf", true)]))
fPay = FormControl("Payment", RadioGroup("pay", [RadioItem("At the table", "Card", "table"), RadioItem("Deposit now", "Holds it", "now")], "table"))
btns = Buttons([Button("Book", Action([@ToAssistant("Book")]), "primary")])`);
    await settle();
    for (const label of ["Terrace", "Work dinner", "Birthday", "Vegetarian", "Gluten free", "Deposit now"]) {
      click(r.object, label);
      await settle();
    }
    click(r.object, "Book");
    await settle();
    expect(errors).toEqual([]);
    expect(events).toHaveLength(1);
    // formState is keyed by form name, then field.
    const state = (events[0].formState as Record<string, Record<string, { value: unknown }>>).prefs;
    expect(events[0]).toMatchObject({ type: "continue_conversation", humanFriendlyMessage: "Book", formName: "prefs" });
    expect(state.seating.value).toBe("terrace");
    expect(state.occasion.value).toEqual(["work", "birthday"]);
    expect(state.diet.value).toEqual({ veg: true, gf: false });
    expect(state.pay.value).toBe("now");
    r.dispose();
  });

  it("stops a submit while a required field is empty", async () => {
    const { r, events } = setup(`root = Stack([form])
form = Form("f", Buttons([Button("Send", Action([@ToAssistant("Send")]), "primary")]), [FormControl("Time", Select("time", [SelectItem("18", "6 pm"), SelectItem("19", "7 pm")], "Pick a time", {required: true}))])`);
    await settle();
    click(r.object, "Send");
    await settle();
    expect(events).toHaveLength(0);
    click(r.object, "Pick a time");
    await settle();
    click(r.object, "7 pm");
    await settle();
    click(r.object, "Send");
    await settle();
    expect(events).toHaveLength(1);
    expect((events[0].formState as Record<string, Record<string, { value: unknown }>>).f.time.value).toBe("19");
    r.dispose();
  });

  it("accepts a required DatePicker and a required Select, single and range", async () => {
    const { r, events, errors } = setup(`root = Stack([form])
form = Form("book", Buttons([Button("Book", Action([@ToAssistant("Book")]), "primary")]), [fDate, fStay, fTime])
fDate = FormControl("Date", DatePicker("date", "single", {required: true}))
fStay = FormControl("Stay", DatePicker("stay", "range", {required: true}))
fTime = FormControl("Time", Select("time", [SelectItem("18", "6 pm"), SelectItem("19", "7 pm")], "Pick a time", {required: true}))`);
    await settle();
    click(r.object, "Book");
    await settle();
    expect(events).toHaveLength(0);
    const days = (label: string) => {
      const out: Object3D[] = [];
      r.object.traverse((o) => {
        if (o instanceof Text && shown(o) && o.properties.peek().text === label) out.push(o);
      });
      return out;
    };
    const press = (o: Object3D) => {
      for (let p: Object3D | null = o; p; p = p.parent) {
        const onClick = p instanceof Component ? p.handlers.peek().onClick : undefined;
        if (onClick) return void onClick({ stopPropagation() {} } as never);
      }
    };
    // Two calendars: the first is "date", the second "stay".
    press(days("15")[0]);
    await settle();
    press(days("10")[1]);
    await settle();
    press(days("12")[1]);
    await settle();
    click(r.object, "Pick a time");
    await settle();
    click(r.object, "6 pm");
    await settle();
    click(r.object, "Book");
    await settle();
    expect(errors).toEqual([]);
    expect(events).toHaveLength(1);
    const state = (events[0].formState as Record<string, Record<string, { value: unknown }>>).book;
    const now = new Date();
    const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    expect(state.date.value).toBe(`${month}-15`);
    expect(state.stay.value).toEqual({ from: `${month}-10`, to: `${month}-12` });
    expect(state.time.value).toBe("18");
    r.dispose();
  });

  it("opens and closes a Modal through a $binding, and switches tabs", async () => {
    const { r, errors } = setup(`root = Stack([open, tabs, policy])
$show = false
open = Buttons([Button("Policy", @Set($show, true))])
tabs = Tabs([TabItem("a", "First", [TextContent("Alpha body")]), TabItem("b", "Second", [TextContent("Beta body")])])
policy = Modal("Booking policy", $show, [TextContent("Held for 15 minutes."), Buttons([Button("Got it", @Set($show, false), "primary")])])`);
    await settle();
    expect(texts(r.object)).not.toContain("Held for 15 minutes.");
    click(r.object, "Policy");
    await settle();
    expect(r.view().store.get("$show")).toBe(true);
    expect(texts(r.object)).toContain("Held for 15 minutes.");
    click(r.object, "Got it");
    await settle();
    expect(r.view().store.get("$show")).toBe(false);
    expect(texts(r.object)).not.toContain("Held for 15 minutes.");

    expect(texts(r.object)).toContain("Alpha body");
    expect(texts(r.object)).not.toContain("Beta body");
    click(r.object, "Second");
    await settle();
    expect(texts(r.object)).toContain("Beta body");
    expect(texts(r.object)).not.toContain("Alpha body");
    expect(errors).toEqual([]);
    r.dispose();
  });
});
