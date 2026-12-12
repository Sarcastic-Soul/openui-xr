import type { XRComponent } from "../types";
import * as cards from "./cards";
import * as charts from "./charts";
import * as content from "./content";
import * as data from "./data";
import * as forms from "./forms";
import * as icon from "./icon";
import * as layout from "./layout";
import * as nav from "./navigation";
import * as tables from "./tables";

/**
 * The 3D versions of the standard components, by library name. Item types that only carry data
 * for their parent (TabItem, Series, Slice, SelectItem, ...) are drawn by that parent, as in
 * react-ui; on their own they draw nothing.
 */
export const standardComponents: Record<string, XRComponent> = {
  // Layout
  Stack: layout.Stack,
  Tabs: nav.Tabs,
  TabItem: nav.dataOnly,
  Accordion: nav.Accordion,
  AccordionItem: nav.dataOnly,
  Steps: content.Steps,
  StepsItem: nav.dataOnly,
  Carousel: nav.Carousel,
  Separator: layout.Separator,
  Modal: nav.Modal,
  // Content
  Card: layout.Card,
  CardHeader: layout.CardHeader,
  TextContent: layout.TextContent,
  MarkDownRenderer: content.MarkDownRenderer,
  Callout: content.Callout,
  TextCallout: content.TextCallout,
  Image: content.Image,
  ImageBlock: content.ImageBlock,
  ImageGallery: content.ImageGallery,
  CodeBlock: content.CodeBlock,
  InlineHeader: content.InlineHeader,
  // Tables
  Table: tables.Table,
  Col: nav.dataOnly,
  EditableTable: tables.EditableTable,
  // Charts
  BarChart: charts.BarChart,
  LineChart: charts.LineChart,
  AreaChart: charts.AreaChart,
  RadarChart: charts.RadarChart,
  HorizontalBarChart: charts.HorizontalBarChart,
  Series: nav.dataOnly,
  PieChart: charts.PieChart,
  RadialChart: charts.RadialChart,
  SingleStackedBarChart: charts.SingleStackedBarChart,
  Slice: nav.dataOnly,
  ScatterChart: charts.ScatterChart,
  ScatterSeries: nav.dataOnly,
  Point: nav.dataOnly,
  // Forms
  Form: forms.Form,
  FormControl: forms.FormControl,
  Label: content.Label,
  Input: forms.Input,
  TextArea: forms.TextArea,
  Select: forms.Select,
  SelectItem: nav.dataOnly,
  DatePicker: forms.DatePicker,
  Slider: forms.Slider,
  CheckBoxGroup: forms.CheckBoxGroup,
  CheckBoxItem: nav.dataOnly,
  RadioGroup: forms.RadioGroup,
  RadioItem: nav.dataOnly,
  SwitchGroup: forms.SwitchGroup,
  SwitchItem: nav.dataOnly,
  Chips: forms.Chips,
  ChipItem: nav.dataOnly,
  OptionCards: forms.OptionCards,
  OptionCard: nav.dataOnly,
  // Buttons
  Button: layout.Button,
  Buttons: layout.Buttons,
  IconButton: icon.IconButton,
  // Data display
  TagBlock: data.TagBlock,
  Tag: data.Tag,
  Icon: icon.Icon,
  EntityList: data.EntityList,
  ListBlock: data.ListBlock,
  ListItem: data.ListItem,
  // Cards
  SnippetCardBlock: cards.SnippetCardBlock,
  SnippetCardItem: cards.SnippetCardItem,
  OverviewCardBlock: cards.OverviewCardBlock,
  OverviewCardItem: cards.OverviewCardItem,
  ContextCardBlock: cards.ContextCardBlock,
  ContextCardItem: cards.ContextCardItem,
  CompositeCardBlock: cards.CompositeCardBlock,
  CompositeCardItem: cards.CompositeCardItem,
  VisualCardBlock: cards.VisualCardBlock,
  VisualCardItem: cards.VisualCardItem,
  Text: cards.TextAtom,
  BoldText: cards.BoldText,
  IconText: cards.IconText,
  ImageText: cards.ImageText,
  ImageTextLarge: cards.ImageTextLarge,
  MetricIndicatorInline: cards.MetricIndicatorInline,
  MetricIndicatorWithStrikethrough: cards.MetricIndicatorWithStrikethrough,
};

/** Item types drawn by their parent component. */
export const parentDrawn = new Set(Object.entries(standardComponents).filter(([, c]) => c === nav.dataOnly).map(([n]) => n));
