<script setup lang="ts">
/**
 * ZwingProgressBar — Zwing Console Vue 3
 *
 * Figma: Components → progress-indicator
 * Shows a labelled progress bar with yellow fill on gray track.
 * Wraps Syncfusion ProgressBarComponent.
 */
import { ProgressBarComponent } from "@syncfusion/ej2-vue-progressbar";

const props = withDefaults(
  defineProps<{
    value: number;
    label?: string;
    info?: string;
    min?: number;
    max?: number;
    type?: "Linear" | "Circular";
    showAnimation?: boolean;
    animationDuration?: number;
  }>(),
  {
    label: "",
    info: "",
    min: 0,
    max: 100,
    type: "Linear",
    showAnimation: true,
    animationDuration: 2000,
  }
);
</script>

<template>
  <div class="zwing-progress-wrap">
    <span v-if="label" class="zwing-progress-label">{{ label }}</span>

    <ProgressBarComponent
      :value="value"
      :minimum="min"
      :maximum="max"
      :type="type"
      :animation="showAnimation ? { enable: true, duration: animationDuration } : { enable: false }"
      :trackThickness="6"
      :progressThickness="6"
      trackColor="#dee2e6"
      progressColor="#fcc419"
      cornerRadius="Round"
    />

    <span v-if="info" class="zwing-progress-info">{{ info }}</span>
  </div>
</template>

<style scoped>
.zwing-progress-wrap {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-family: 'IBM Plex Sans', sans-serif;
}

.zwing-progress-label {
  font-size: 13px;
  font-weight: 500;
  color: #212529;
}

.zwing-progress-info {
  font-size: 12px;
  color: #6610f2;
}
</style>
