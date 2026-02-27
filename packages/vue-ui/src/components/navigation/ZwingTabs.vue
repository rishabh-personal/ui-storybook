<script setup lang="ts">
/**
 * ZwingTabs — Zwing Console Vue 3
 *
 * Figma: Components → tabs → Layout Tabs (underline style)
 * Wraps Syncfusion TabComponent. Each tab item has an optional count badge.
 * Active tab shows purple underline indicator.
 */
import { TabComponent, TabItemsDirective, TabItemDirective } from "@syncfusion/ej2-vue-navigations";

export interface TabItem {
  header: string;
  content?: string;
  count?: number;
  disabled?: boolean;
}

const props = withDefaults(
  defineProps<{
    items: TabItem[];
    selectedIndex?: number;
    showCount?: boolean;
  }>(),
  {
    selectedIndex: 0,
    showCount: true,
  }
);

const emit = defineEmits<{
  select: [index: number];
}>();

function onSelect(e: { selectedIndex: number }) {
  emit("select", e.selectedIndex);
}
</script>

<template>
  <div class="zwing-tabs">
    <TabComponent
      :selectedItem="selectedIndex"
      @selected="onSelect"
    >
      <TabItemsDirective>
        <TabItemDirective
          v-for="(item, i) in items"
          :key="i"
          :disabled="item.disabled"
        >
          <template #headerTemplate>
            <span class="zwing-tab-header">
              <span class="zwing-tab-title">{{ item.header }}</span>
              <span v-if="showCount && item.count !== undefined" class="zwing-tab-count">
                {{ item.count }}
              </span>
            </span>
          </template>
          <template #contentTemplate>
            <div class="zwing-tab-content">
              <slot :name="`tab-${i}`">
                <span v-if="item.content">{{ item.content }}</span>
              </slot>
            </div>
          </template>
        </TabItemDirective>
      </TabItemsDirective>
    </TabComponent>
  </div>
</template>

<style scoped>
.zwing-tabs {
  font-family: 'IBM Plex Sans', sans-serif;
}

.zwing-tab-header {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.zwing-tab-title {
  font-size: 14px;
  font-weight: 500;
}

.zwing-tab-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: 10px;
  background: #6610f2;
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
}

.zwing-tab-content {
  padding: 16px 0;
}

/* ── Syncfusion Tab → Zwing underline style ── */
:deep(.e-tab .e-tab-header) {
  background: transparent !important;
  border-bottom: 2px solid #dee2e6;
}
:deep(.e-tab .e-toolbar-item .e-tab-wrap) {
  padding: 8px 16px 10px;
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  transition: color 0.15s, border-color 0.15s;
}
:deep(.e-tab .e-toolbar-item .e-tab-text) {
  color: #495057;
  font-family: 'IBM Plex Sans', sans-serif;
  font-size: 14px;
  font-weight: 500;
}
:deep(.e-tab .e-toolbar-item.e-active .e-tab-wrap) {
  border-bottom-color: #6610f2 !important;
}
:deep(.e-tab .e-toolbar-item.e-active .e-tab-text) {
  color: #6610f2 !important;
  font-weight: 600;
}
:deep(.e-tab .e-toolbar-item:hover:not(.e-active) .e-tab-text) {
  color: #212529;
}
/* Hide default Syncfusion active underline (we use our own border) */
:deep(.e-tab .e-indicator) {
  background: #6610f2 !important;
  height: 2px !important;
}
:deep(.e-tab .e-tab-header .e-toolbar-item.e-active) {
  background: transparent !important;
}
</style>
