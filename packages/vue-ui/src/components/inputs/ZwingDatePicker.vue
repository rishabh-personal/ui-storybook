<script setup lang="ts">
import { DatePickerComponent as EjsDatepicker } from "@syncfusion/ej2-vue-calendars";

const props = withDefaults(
  defineProps<{
    modelValue?: Date | null;
    placeholder?: string;
    /** Date format string e.g. "dd/MM/yyyy" */
    format?: string;
    min?: Date;
    max?: Date;
    disabled?: boolean;
    required?: boolean;
    /** Field label shown above the input */
    label?: string;
    /** Error message — shown below the input in red */
    error?: string;
  }>(),
  {
    placeholder: "Select date",
    format: "dd/MM/yyyy",
    disabled: false,
    required: false,
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: Date | null];
  change: [value: Date | null];
}>();

function handleChange(args: { value: Date | null }) {
  emit("update:modelValue", args.value);
  emit("change", args.value);
}
</script>

<template>
  <div class="zwing-field flex flex-col gap-1">
    <label v-if="label" class="text-sm font-medium text-[#212529]">
      {{ label }}
      <span v-if="required" class="text-[#dc3545] ml-0.5">*</span>
    </label>
    <ejs-datepicker
      :value="modelValue"
      :placeholder="placeholder"
      :format="format"
      :min="min"
      :max="max"
      :enabled="!disabled"
      :class="[
        'zwing-datepicker',
        error ? 'e-error' : '',
      ]"
      @change="handleChange"
    />
    <p v-if="error" class="text-xs text-[#dc3545] mt-0.5">{{ error }}</p>
  </div>
</template>
