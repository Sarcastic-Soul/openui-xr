// The charts, drawn as real 3D geometry inside a uikit Content box:
//   BarChart, HorizontalBarChart, LineChart, AreaChart, RadarChart (+ Series)
//   PieChart, RadialChart, SingleStackedBarChart (+ Slice)
//   ScatterChart (+ ScatterSeries, Point)
// Bars grow, lines draw along their path, areas rise, slices sweep open, points pop in; meshes
// are kept per data point, so a streaming answer animates from the last values to the new ones.
// Axes, labels and legends are ordinary uikit text around the plot.
// The parts, one file per chart family:
export * from "./plot";
export * from "./bars";
export * from "./lines";
export * from "./radar";
export * from "./slices";
export * from "./scatter";
