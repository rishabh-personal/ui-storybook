<script setup lang="ts">
import { TimePickerComponent as EjsTimepicker } from "@syncfusion/ej2-vue-calendars";

const props = withDefaults(
  defineProps<{
    modelValue?: string | null;
    placeholder?: string;
    /** Time format e.g. "HH:mm" or "hh:mm a" */
    format?: string;
    min?: string;
    max?: string;
    /** Step interval in minutes */
    step?: number;
    disabled?: boolean;
    label?: string;
    error?: string;
  }>(),
  {
    placeholder: "Select time",
    format: "HH:mm",
    step: 30,
    disabled: false,
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: string | null];
  change: [value: string | null];
}>();

function handleChange(args: { text: string | null }) {
  emit("update:modelValue", args.text);
  emit("change", args.text);
}
</script>

<template>
  <div class="zwing-field flex flex-col gap-1">
    <label v-if="label" class="text-sm font-medium text-[#212529]">
      {{ label }}
    </label>
    <ejs-timepicker
      :value="modelValue"
      :placeholder="placeholder"
      :format="format"
      :min="min"
      :max="max"
      :step="step"
      :enabled="!disabled"
      :class="error ? 'e-error' : ''"
      @change="handleChange"
    />
    <p v-if="error" class="text-xs text-[#dc3545] mt-0.5">{{ error }}</p>
  </div>
</template>
