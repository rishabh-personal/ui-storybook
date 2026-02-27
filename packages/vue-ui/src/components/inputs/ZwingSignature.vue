<script setup lang="ts">
import { SignatureComponent as EjsSignature } from "@syncfusion/ej2-vue-inputs";
import { ref } from "vue";

const props = withDefaults(
  defineProps<{
    /** Background color of the signature canvas */
    backgroundColor?: string;
    /** Stroke color */
    strokeColor?: string;
    /** Min stroke width in px */
    minStrokeWidth?: number;
    /** Max stroke width in px */
    maxStrokeWidth?: number;
    /** Canvas height */
    height?: string;
    /** Canvas width */
    width?: string;
    disabled?: boolean;
    label?: string;
  }>(),
  {
    backgroundColor: "#ffffff",
    strokeColor: "#212529",
    minStrokeWidth: 0.5,
    maxStrokeWidth: 2,
    height: "200px",
    width: "100%",
    disabled: false,
  }
);

const emit = defineEmits<{
  change: [isEmpty: boolean];
}>();

const signatureRef = ref<InstanceType<typeof EjsSignature> | null>(null);

/** Clear the signature canvas */
function clear() {
  signatureRef.value?.clear();
}

/** Get signature as base64 PNG */
function toDataURL(): string {
  return signatureRef.value?.getSignature() ?? "";
}

defineExpose({ clear, toDataURL });
</script>

<template>
  <div class="zwing-field flex flex-col gap-1">
    <div class="flex items-center justify-between">
      <label v-if="label" class="text-sm font-medium text-[#212529]">
        {{ label }}
      </label>
      <button
        type="button"
        class="text-xs text-[#6610f2] hover:underline"
        @click="clear"
      >
        Clear
      </button>
    </div>
    <div
      class="border border-[#adb5bd] rounded"
      :style="{ width, height }"
    >
      <ejs-signature
        ref="signatureRef"
        :background-color="backgroundColor"
        :stroke-color="strokeColor"
        :min-stroke-width="minStrokeWidth"
        :max-stroke-width="maxStrokeWidth"
        :disabled="disabled"
        :style="{ width: '100%', height: '100%' }"
        @change="() => emit('change', signatureRef?.isEmpty() ?? true)"
      />
    </div>
  </div>
</template>
