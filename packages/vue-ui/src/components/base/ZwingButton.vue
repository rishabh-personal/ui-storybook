<script setup lang="ts">
/**
 * ZwingButton — Zwing Console Vue 3
 *
 * Figma: Components → button
 * Variants : primary | primary-subdued | secondary | tertiary | danger | accent
 * Sizes    : sm (h-7) | md (h-8) | lg (h-10)
 */

export type ButtonVariant =
  | "primary"
  | "primary-subdued"
  | "secondary"
  | "tertiary"
  | "danger"
  | "accent";
export type ButtonSize = "sm" | "md" | "lg";

withDefaults(
  defineProps<{
    variant?: ButtonVariant;
    size?: ButtonSize;
    disabled?: boolean;
    type?: "button" | "submit" | "reset";
  }>(),
  {
    variant: "primary",
    size: "lg",
    disabled: false,
    type: "button",
  }
);

defineEmits<{ click: [e: MouseEvent] }>();
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    :class="[
      'zwing-btn',
      `zwing-btn--${variant}`,
      `zwing-btn--${size}`,
      { 'zwing-btn--disabled': disabled },
    ]"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>

<style scoped>
.zwing-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  white-space: nowrap;
  border-radius: 4px;
  font-weight: 600;
  font-family: 'IBM Plex Sans', sans-serif;
  cursor: pointer;
  border: none;
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
  outline: none;
  user-select: none;
}
.zwing-btn:focus-visible {
  outline: 2px solid #6ea8fe;
  outline-offset: 2px;
}

/* ── Sizes ── */
.zwing-btn--sm { height: 28px; padding: 0 10px; font-size: 14px; line-height: 20px; }
.zwing-btn--md { height: 32px; padding: 0 12px; font-size: 14px; line-height: 24px; }
.zwing-btn--lg { height: 40px; padding: 0 12px; font-size: 16px; line-height: 24px; }

/* ── Primary (purple) ── */
.zwing-btn--primary { background: #6610f2; color: #fff; }
.zwing-btn--primary:hover { background: #520dc2; }
.zwing-btn--primary:active { background: #3d0a91; }

/* ── Primary Subdued (teal) ── */
.zwing-btn--primary-subdued { background: #00a2c0; color: #fff; }
.zwing-btn--primary-subdued:hover { background: #087990; }
.zwing-btn--primary-subdued:active { background: #055160; }

/* ── Secondary (outline purple) ── */
.zwing-btn--secondary {
  background: transparent;
  color: #6610f2;
  border: 1px solid #6610f2;
}
.zwing-btn--secondary:hover { background: #9eeaf9; }
.zwing-btn--secondary:active { background: #6edff6; }

/* ── Tertiary (ghost) ── */
.zwing-btn--tertiary { background: transparent; color: #495057; }
.zwing-btn--tertiary:hover { background: rgba(0,0,0,0.08); }
.zwing-btn--tertiary:active { background: rgba(0,0,0,0.16); }

/* ── Danger (red) ── */
.zwing-btn--danger { background: #dc3545; color: #fff; }
.zwing-btn--danger:hover { background: #b02a37; }
.zwing-btn--danger:active { background: #842029; }

/* ── Accent (yellow) ── */
.zwing-btn--accent { background: #ffcd39; color: #212529; }
.zwing-btn--accent:hover { background: #ffc107; }
.zwing-btn--accent:active { background: #cca906; }

/* ── Disabled (all variants) ── */
.zwing-btn--disabled,
.zwing-btn:disabled {
  background: #e9ecef !important;
  color: #adb5bd !important;
  border-color: #adb5bd !important;
  cursor: not-allowed;
  pointer-events: none;
}
.zwing-btn--tertiary.zwing-btn--disabled,
.zwing-btn--tertiary:disabled {
  background: transparent !important;
}
</style>
