<script setup lang="ts">
interface Props {
  value: string
  label: string
}
defineProps<Props>()
</script>

<template>
  <div class="grid place-content-center rounded border border-[var(--color-gold)] p-5 text-center">
    <div
      class="num text-[38px] leading-none text-[var(--color-gold-700)]"
      style="font-family: var(--font-heading);"
    >
      {{ value }}
    </div>
    <div class="mt-1.5 text-[13px] uppercase tracking-[0.1em] text-[var(--color-neutral-800)]">
      {{ label }}
    </div>
  </div>
</template>
