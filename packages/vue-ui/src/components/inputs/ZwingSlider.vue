<script setup lang="ts">
import { SliderComponent as EjsSlider } from "@syncfusion/ej2-vue-inputs";

export type SliderType = "Default" | "MinRange" | "Range";

const props = withDefaults(
  defineProps<{
    modelValue?: number | [number, number];
    min?: number;
    max?: number;
    step?: number;
    type?: SliderType;
    disabled?: boolean;
    label?: string;
    /** Show tooltip on drag */
    showTooltip?: boolean;
    /** Show tick marks */
    showTicks?: boolean;
    ticksFrequency?: number;
    /** Custom CSS color for the filled range */
    color?: string;
  }>(),
  {
    min: 0,
    max: 100,
    step: 1,
    type: "Default",
    disabled: false,
    showTooltip: true,
    showTicks: false,
    ticksFrequency: 10,
    color: "#8540f5",
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: number | [number, number]];
  change: [value: number | [number, number]];
}>();

function handleChanged(args: { value: number | [number, number] }) {
  emit("update:modelValue", args.value);
  emit("change", args.value);
}
</script>

<template>
  <div class="zwing-field flex flex-col gap-2">
    <label v-if="label" class="text-sm font-medium text-[#212529]">
      {{ label }}
    </label>
    <ejs-slider
      :value="modelValue"
      :min="min"
      :max="max"
      :step="step"
      :type="type"
      :enabled="!disabled"
      :tooltip="{ isVisible: showTooltip, placement: 'Before' }"
      :ticks="showTicks ? { placement: 'After', frequency: ticksFrequency } : { placement: 'None' }"
      :custom-values="undefined"
      @changed="handleChanged"
    />
  </div>
</template>
