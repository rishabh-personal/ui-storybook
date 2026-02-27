<script setup lang="ts">
import { ColorPickerComponent as EjsColorpicker } from "@syncfusion/ej2-vue-inputs";

export type ColorPickerMode = "Picker" | "Palette";

const props = withDefaults(
  defineProps<{
    modelValue?: string;
    /** Display mode: full Picker or simplified Palette */
    mode?: ColorPickerMode;
    /** Show the picker inline (no popup) */
    inline?: boolean;
    disabled?: boolean;
    label?: string;
    /** Custom preset palette of hex colors */
    presets?: Array<{ label: string; colors: string[] }>;
  }>(),
  {
    modelValue: "#8540f5",
    mode: "Picker",
    inline: false,
    disabled: false,
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
  change: [value: string];
}>();

function handleChange(args: { currentValue: { hex: string } }) {
  const hex = args.currentValue.hex;
  emit("update:modelValue", hex);
  emit("change", hex);
}
</script>

<template>
  <div class="zwing-field flex flex-col gap-1">
    <label v-if="label" class="text-sm font-medium text-[#212529]">
      {{ label }}
    </label>
    <ejs-colorpicker
      :value="modelValue"
      :mode="mode"
      :inline="inline"
      :disabled="disabled"
      :preset-colors="presets"
      @change="handleChange"
    />
  </div>
</template>
