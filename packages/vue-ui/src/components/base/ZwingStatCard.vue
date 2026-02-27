<script setup lang="ts">
/**
 * ZwingStatCard — Zwing Console Vue 3
 *
 * Figma: Summary Pages → datacard large (257×115)
 * Shows a KPI metric with label, trend indicator, and optional status icon.
 */

export type TrendDirection = "up" | "down" | "none";
export type StatusIcon = "check" | "alert" | "none";

withDefaults(
  defineProps<{
    label: string;
    value: string | number;
    trend?: TrendDirection;
    trendLabel?: string;
    status?: StatusIcon;
    linkText?: string;
    linkHref?: string;
  }>(),
  {
    trend: "none",
    trendLabel: "",
    status: "none",
    linkText: "",
    linkHref: "",
  }
);
</script>

<template>
  <div class="zwing-stat-card">
    <!-- Header: label + trend -->
    <div class="zwing-stat-card__header">
      <span class="zwing-stat-card__label">{{ label }}</span>
      <span v-if="trend === 'up'" class="zwing-stat-card__trend zwing-stat-card__trend--up">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M3 11L8 6l5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>{{ trendLabel }}</span>
      </span>
      <span v-else-if="trend === 'down'" class="zwing-stat-card__trend zwing-stat-card__trend--down">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M3 5l5 5 5-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>{{ trendLabel }}</span>
      </span>
    </div>

    <!-- Value + status icon -->
    <div class="zwing-stat-card__value-row">
      <span class="zwing-stat-card__value">{{ value }}</span>
      <svg v-if="status === 'check'" class="zwing-stat-card__status zwing-stat-card__status--check" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#2f9e44"/>
        <path d="M8 12l3 3 5-5" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <svg v-else-if="status === 'alert'" class="zwing-stat-card__status zwing-stat-card__status--alert" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#e03131"/>
        <path d="M12 8v4M12 16h.01" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </div>

    <!-- Optional link -->
    <div v-if="linkText" class="zwing-stat-card__link-row">
      <a :href="linkHref || '#'" class="zwing-stat-card__link">{{ linkText }}</a>
    </div>
  </div>
</template>

<style scoped>
.zwing-stat-card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 24px;
  background: #fff;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  min-width: 220px;
  gap: 4px;
}

.zwing-stat-card__header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.zwing-stat-card__label {
  font-size: 14px;
  color: #495057;
  font-family: 'IBM Plex Sans', sans-serif;
  font-weight: 500;
}

.zwing-stat-card__trend {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-size: 12px;
  font-weight: 600;
}
.zwing-stat-card__trend--up   { color: #2b8a3e; }
.zwing-stat-card__trend--down { color: #c92a2a; }

.zwing-stat-card__value-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
}

.zwing-stat-card__value {
  font-size: 32px;
  font-weight: 700;
  color: #212529;
  font-family: 'IBM Plex Sans', sans-serif;
  line-height: 1.2;
}

.zwing-stat-card__status {
  flex-shrink: 0;
}

.zwing-stat-card__link-row {
  margin-top: 4px;
}
.zwing-stat-card__link {
  font-size: 12px;
  color: #6610f2;
  text-decoration: underline;
  font-family: 'IBM Plex Sans', sans-serif;
}
.zwing-stat-card__link:hover { color: #520dc2; }
</style>
