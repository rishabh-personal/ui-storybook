<script setup lang="ts">
/**
 * ZwingBadge — Zwing Console Vue 3
 *
 * Figma: Components → badge
 * Colors  : teal | purple | neutral | green | red | orange | yellow | pink | blue | indigo
 * Styles  : solid | subtle | outline
 * Features: optional icon slot, optional dismiss button
 */

export type BadgeColor =
  | "teal"
  | "purple"
  | "neutral"
  | "green"
  | "red"
  | "orange"
  | "yellow"
  | "pink"
  | "blue"
  | "indigo";
export type BadgeStyle = "solid" | "subtle" | "outline";

withDefaults(
  defineProps<{
    color?: BadgeColor;
    badgeStyle?: BadgeStyle;
    dismissible?: boolean;
    checked?: boolean;
  }>(),
  {
    color: "teal",
    badgeStyle: "subtle",
    dismissible: false,
    checked: false,
  }
);

defineEmits<{ dismiss: [] }>();
</script>

<template>
  <span
    :class="[
      'zwing-badge',
      `zwing-badge--${color}`,
      `zwing-badge--${badgeStyle}`,
      { 'zwing-badge--checked': checked },
    ]"
  >
    <slot name="icon" />
    <slot />
    <button
      v-if="dismissible"
      class="zwing-badge__dismiss"
      type="button"
      @click.stop="$emit('dismiss')"
      aria-label="Remove"
    >
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path d="M9 3L3 9M3 3l6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
    </button>
  </span>
</template>

<style scoped>
.zwing-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 0 8px;
  height: 24px;
  border-radius: 100px;
  font-size: 12px;
  font-weight: 600;
  font-family: 'IBM Plex Sans', sans-serif;
  line-height: 1;
  white-space: nowrap;
  border: 1px solid transparent;
}

.zwing-badge__dismiss {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  background: none;
  border: none;
  cursor: pointer;
  color: inherit;
  opacity: 0.7;
  line-height: 0;
}
.zwing-badge__dismiss:hover { opacity: 1; }

/* ── Teal (default) ── */
.zwing-badge--teal.zwing-badge--subtle   { background: #cff4fc; color: #0a6983; }
.zwing-badge--teal.zwing-badge--solid    { background: #0dcaf0; color: #fff; }
.zwing-badge--teal.zwing-badge--outline  { border-color: #0dcaf0; color: #0a6983; background: transparent; }
.zwing-badge--teal.zwing-badge--checked  { background: #0dcaf0; color: #fff; }

/* ── Purple ── */
.zwing-badge--purple.zwing-badge--subtle  { background: #e9d8fd; color: #6610f2; }
.zwing-badge--purple.zwing-badge--solid   { background: #6610f2; color: #fff; }
.zwing-badge--purple.zwing-badge--outline { border-color: #6610f2; color: #6610f2; background: transparent; }
.zwing-badge--purple.zwing-badge--checked { background: #6610f2; color: #fff; }

/* ── Neutral (gray) ── */
.zwing-badge--neutral.zwing-badge--subtle  { background: #f1f3f5; color: #495057; }
.zwing-badge--neutral.zwing-badge--solid   { background: #868e96; color: #fff; }
.zwing-badge--neutral.zwing-badge--outline { border-color: #ced4da; color: #495057; background: transparent; }
.zwing-badge--neutral.zwing-badge--checked { background: #868e96; color: #fff; }

/* ── Green ── */
.zwing-badge--green.zwing-badge--subtle  { background: #d3f9d8; color: #2b8a3e; }
.zwing-badge--green.zwing-badge--solid   { background: #2f9e44; color: #fff; }
.zwing-badge--green.zwing-badge--outline { border-color: #2f9e44; color: #2b8a3e; background: transparent; }
.zwing-badge--green.zwing-badge--checked { background: #2f9e44; color: #fff; }

/* ── Red ── */
.zwing-badge--red.zwing-badge--subtle  { background: #ffe3e3; color: #c92a2a; }
.zwing-badge--red.zwing-badge--solid   { background: #e03131; color: #fff; }
.zwing-badge--red.zwing-badge--outline { border-color: #e03131; color: #c92a2a; background: transparent; }
.zwing-badge--red.zwing-badge--checked { background: #e03131; color: #fff; }

/* ── Orange ── */
.zwing-badge--orange.zwing-badge--subtle  { background: #ffe8cc; color: #d9480f; }
.zwing-badge--orange.zwing-badge--solid   { background: #e8590c; color: #fff; }
.zwing-badge--orange.zwing-badge--outline { border-color: #e8590c; color: #d9480f; background: transparent; }
.zwing-badge--orange.zwing-badge--checked { background: #e8590c; color: #fff; }

/* ── Yellow ── */
.zwing-badge--yellow.zwing-badge--subtle  { background: #fff9db; color: #e67700; }
.zwing-badge--yellow.zwing-badge--solid   { background: #fcc419; color: #212529; }
.zwing-badge--yellow.zwing-badge--outline { border-color: #fcc419; color: #e67700; background: transparent; }
.zwing-badge--yellow.zwing-badge--checked { background: #fcc419; color: #212529; }

/* ── Pink ── */
.zwing-badge--pink.zwing-badge--subtle  { background: #fce4ec; color: #a61e4d; }
.zwing-badge--pink.zwing-badge--solid   { background: #d6336c; color: #fff; }
.zwing-badge--pink.zwing-badge--outline { border-color: #d6336c; color: #a61e4d; background: transparent; }
.zwing-badge--pink.zwing-badge--checked { background: #d6336c; color: #fff; }

/* ── Blue ── */
.zwing-badge--blue.zwing-badge--subtle  { background: #e8f4fd; color: #1864ab; }
.zwing-badge--blue.zwing-badge--solid   { background: #1c7ed6; color: #fff; }
.zwing-badge--blue.zwing-badge--outline { border-color: #1c7ed6; color: #1864ab; background: transparent; }
.zwing-badge--blue.zwing-badge--checked { background: #1c7ed6; color: #fff; }

/* ── Indigo ── */
.zwing-badge--indigo.zwing-badge--subtle  { background: #edf2ff; color: #3b5bdb; }
.zwing-badge--indigo.zwing-badge--solid   { background: #4263eb; color: #fff; }
.zwing-badge--indigo.zwing-badge--outline { border-color: #4263eb; color: #3b5bdb; background: transparent; }
.zwing-badge--indigo.zwing-badge--checked { background: #4263eb; color: #fff; }
</style>
