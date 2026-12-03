<script setup lang="ts">
interface Props {
  label: string
  tone?: 'onLight' | 'onDark'
}
withDefaults(defineProps<Props>(), { tone: 'onLight' })
</script>

<template>
  <div
    class="mb-3 font-display text-[12px] font-semibold uppercase tracking-[0.2em]"
    :class="tone === 'onDark' ? 'text-[#d3aa64]' : 'text-[var(--color-gold-700)]'"
  >
    {{ label }}
  </div>
</template>
