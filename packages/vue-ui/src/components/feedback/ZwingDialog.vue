<script setup lang="ts">
/**
 * ZwingDialog — Zwing Console Vue 3
 *
 * Figma: Components → modal
 * Variants: confirm | deactivate | activate | delete | discard (from "Variations" section)
 * Wraps Syncfusion DialogComponent with Zwing header, body slot, and footer buttons.
 */
import { ref, watch } from "vue";
import { DialogComponent } from "@syncfusion/ej2-vue-popups";

export type DialogVariant = "default" | "deactivate" | "activate" | "delete" | "discard";

const props = withDefaults(
  defineProps<{
    visible?: boolean;
    title?: string;
    description?: string;
    variant?: DialogVariant;
    primaryLabel?: string;
    secondaryLabel?: string;
    width?: string;
    showCloseButton?: boolean;
    isModal?: boolean;
  }>(),
  {
    visible: false,
    title: "Modal Title",
    description: "",
    variant: "default",
    primaryLabel: "Primary",
    secondaryLabel: "Secondary",
    width: "480px",
    showCloseButton: true,
    isModal: true,
  }
);

const emit = defineEmits<{
  "update:visible": [value: boolean];
  primary: [];
  secondary: [];
  close: [];
}>();

const dialogRef = ref<InstanceType<typeof DialogComponent> | null>(null);

watch(() => props.visible, (v) => {
  if (v) dialogRef.value?.show();
  else dialogRef.value?.hide();
});

function onClose() {
  emit("update:visible", false);
  emit("close");
}

function onPrimary() {
  emit("primary");
  emit("update:visible", false);
}

function onSecondary() {
  emit("secondary");
  emit("update:visible", false);
}

const primaryClass: Record<DialogVariant, string> = {
  default: "zwing-dialog-btn zwing-dialog-btn--primary",
  deactivate: "zwing-dialog-btn zwing-dialog-btn--warning",
  activate: "zwing-dialog-btn zwing-dialog-btn--success",
  delete: "zwing-dialog-btn zwing-dialog-btn--danger",
  discard: "zwing-dialog-btn zwing-dialog-btn--warning",
};
</script>

<template>
  <DialogComponent
    ref="dialogRef"
    :header="title"
    :visible="visible"
    :width="width"
    :isModal="isModal"
    :showCloseIcon="showCloseButton"
    :animationSettings="{ effect: 'Zoom', duration: 200 }"
    cssClass="zwing-dialog"
    @close="onClose"
  >
    <template #content>
      <div class="zwing-dialog-body">
        <p v-if="description" class="zwing-dialog-description">{{ description }}</p>
        <slot />
      </div>
    </template>
    <template #footerTemplate>
      <div class="zwing-dialog-footer">
        <button :class="primaryClass[variant]" @click="onPrimary">
          {{ primaryLabel }}
        </button>
        <button class="zwing-dialog-btn zwing-dialog-btn--secondary" @click="onSecondary">
          {{ secondaryLabel }}
        </button>
      </div>
    </template>
  </DialogComponent>
</template>

<style scoped>
/* Dialog footer layout */
.zwing-dialog-body {
  font-family: 'IBM Plex Sans', sans-serif;
  font-size: 14px;
  color: #495057;
  line-height: 1.5;
}

.zwing-dialog-description {
  margin: 0 0 12px;
  color: #495057;
}

.zwing-dialog-footer {
  display: flex;
  gap: 8px;
  padding: 16px 24px;
  justify-content: flex-start;
}

.zwing-dialog-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 16px;
  height: 36px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 600;
  font-family: 'IBM Plex Sans', sans-serif;
  cursor: pointer;
  border: none;
  transition: background 0.15s;
}

.zwing-dialog-btn--primary   { background: #6610f2; color: #fff; }
.zwing-dialog-btn--primary:hover { background: #520dc2; }
.zwing-dialog-btn--secondary { background: transparent; color: #6610f2; }
.zwing-dialog-btn--secondary:hover { background: #f1f3f5; }
.zwing-dialog-btn--warning   { background: #6610f2; color: #fff; }
.zwing-dialog-btn--success   { background: #2f9e44; color: #fff; }
.zwing-dialog-btn--success:hover { background: #2b8a3e; }
.zwing-dialog-btn--danger    { background: #e03131; color: #fff; }
.zwing-dialog-btn--danger:hover { background: #c92a2a; }
</style>

<style>
/* Global: Syncfusion Dialog → Zwing styling */
.e-dialog.zwing-dialog {
  border-radius: 8px !important;
  box-shadow: 0 8px 32px rgba(0,0,0,0.12) !important;
  font-family: 'IBM Plex Sans', sans-serif !important;
}
.e-dialog.zwing-dialog .e-dlg-header {
  font-size: 16px !important;
  font-weight: 600 !important;
  color: #212529 !important;
  font-family: 'IBM Plex Sans', sans-serif !important;
}
.e-dialog.zwing-dialog .e-dlg-header-content {
  border-bottom: 1px solid #dee2e6 !important;
  padding: 16px 24px !important;
}
.e-dialog.zwing-dialog .e-dlg-content {
  padding: 16px 24px 0 !important;
}
.e-dialog.zwing-dialog .e-footer-content {
  padding: 0 !important;
  border-top: 1px solid #dee2e6 !important;
}
.e-dialog.zwing-dialog .e-dlg-closeicon-btn {
  color: #868e96 !important;
}
.e-dialog.zwing-dialog .e-dlg-closeicon-btn:hover {
  background: #f1f3f5 !important;
  color: #212529 !important;
}
</style>
