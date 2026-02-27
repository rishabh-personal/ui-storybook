<script setup lang="ts">
import { provide } from "vue";
import {
  ChartComponent,
  SeriesCollectionDirective,
  SeriesDirective,
  Category,
  ColumnSeries,
  LineSeries,
  AreaSeries,
  SplineSeries,
  BarSeries,
  PieSeries,
  Legend,
  Tooltip,
  DataLabel,
  Zoom,
  Crosshair,
} from "@syncfusion/ej2-vue-charts";

// Register all Syncfusion chart services
provide("chart", [
  Category,
  ColumnSeries,
  LineSeries,
  AreaSeries,
  SplineSeries,
  BarSeries,
  PieSeries,
  Legend,
  Tooltip,
  DataLabel,
  Zoom,
  Crosshair,
]);

export type ChartType = "Line" | "Column" | "Bar" | "Area" | "Spline";
export type LegendPosition = "Top" | "Bottom" | "Left" | "Right" | "Auto";

export interface SeriesConfig {
  dataSource: Record<string, unknown>[];
  xName: string;
  yName: string;
  name?: string;
  type?: ChartType;
  fill?: string;
  width?: number;
}

export interface AxisConfig {
  title?: string;
  valueType?: "Category" | "Double" | "DateTime";
  labelFormat?: string;
}

const props = withDefaults(
  defineProps<{
    /** Array of series configurations */
    series: SeriesConfig[];
    /** Primary X axis configuration */
    xAxis?: AxisConfig;
    /** Primary Y axis configuration */
    yAxis?: AxisConfig;
    /** Chart title */
    title?: string;
    /** Chart height (px or %) */
    height?: string;
    /** Chart width (px or %) */
    width?: string;
    /** Show legend */
    showLegend?: boolean;
    /** Legend position */
    legendPosition?: LegendPosition;
    /** Show tooltip on hover */
    showTooltip?: boolean;
    /** Custom color palette (defaults to Zwing palette) */
    palette?: string[];
  }>(),
  {
    height: "350px",
    width: "100%",
    showLegend: true,
    legendPosition: "Bottom",
    showTooltip: true,
    // Zwing brand palette: purple, cyan, green, yellow, danger, teal, mint
    palette: () => ["#8540f5", "#0dcaf0", "#28a745", "#ffda6a", "#dc3545", "#087990", "#d2f4ea"],
    xAxis: () => ({ valueType: "Category" }),
    yAxis: () => ({}),
  }
);
</script>

<template>
  <ejs-chart
    :title="title"
    :height="height"
    :width="width"
    :palettes="palette"
    :legend-settings="{ visible: showLegend, position: legendPosition }"
    :tooltip="{ enable: showTooltip }"
    :primary-x-axis="{
      valueType: xAxis?.valueType ?? 'Category',
      title: xAxis?.title,
    }"
    :primary-y-axis="{
      title: yAxis?.title,
      labelFormat: yAxis?.labelFormat,
    }"
  >
    <e-series-collection>
      <e-series
        v-for="(s, i) in series"
        :key="i"
        :data-source="s.dataSource"
        :x-name="s.xName"
        :y-name="s.yName"
        :name="s.name"
        :type="s.type ?? 'Column'"
        :fill="s.fill"
        :width="s.width"
      />
    </e-series-collection>
  </ejs-chart>
</template>
