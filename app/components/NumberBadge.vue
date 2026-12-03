<script setup lang="ts">
interface Props {
  value: string | number
  size?: 'sm' | 'lg'
}
const props = withDefaults(defineProps<Props>(), { size: 'sm' })

const dims: Record<NonNullable<Props['size']>, string> = {
  sm: 'h-[54px] w-[54px] text-[20px]',
  lg: 'h-[68px] w-[68px] text-[26px]',
}
</script>

<template>
  <div
    class="grid place-items-center rounded-full border border-[var(--color-gold)] text-[var(--color-gold-700)]"
    :class="dims[size]"
    style="font-family: var(--font-heading); font-variant-numeric: tabular-nums;"
  >
    {{ value }}
  </div>
</template>
