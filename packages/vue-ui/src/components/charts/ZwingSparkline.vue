<script setup lang="ts">
import { provide } from "vue";
import {
  SparklineComponent,
  SparklineTooltip,
} from "@syncfusion/ej2-vue-charts";

provide("sparkline", [SparklineTooltip]);

export type SparklineType = "Line" | "Column" | "WinLoss" | "Pie" | "Area";

const props = withDefaults(
  defineProps<{
    /** Data source array */
    dataSource: Record<string, unknown>[];
    /** X axis field name */
    xName?: string;
    /** Y axis field name */
    yName: string;
    /** Sparkline type */
    type?: SparklineType;
    /** Fill color (defaults to Zwing purple) */
    fill?: string;
    /** Line width for Line type */
    lineWidth?: number;
    /** Chart height */
    height?: string;
    /** Chart width */
    width?: string;
    /** Show tooltip */
    showTooltip?: boolean;
  }>(),
  {
    type: "Line",
    fill: "#8540f5",
    lineWidth: 2,
    height: "50px",
    width: "150px",
    showTooltip: true,
  }
);
</script>

<template>
  <ejs-sparkline
    :data-source="dataSource"
    :x-name="xName"
    :y-name="yName"
    :type="type"
    :fill="fill"
    :line-width="lineWidth"
    :height="height"
    :width="width"
    :tooltip-settings="{ visible: showTooltip }"
  />
</template>
