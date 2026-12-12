import type { XRComponent } from "../types";
import * as layout from "./layout";

/** The 3D versions of the standard components, by library name. */
export const standardComponents: Record<string, XRComponent> = {
  Stack: layout.Stack,
  Card: layout.Card,
  CardHeader: layout.CardHeader,
  TextContent: layout.TextContent,
  Button: layout.Button,
  Buttons: layout.Buttons,
  Separator: layout.Separator,
};
