<script setup lang="ts">
interface Props {
  href: string
  label: string
  narrow?: boolean
}
withDefaults(defineProps<Props>(), { narrow: false })
defineEmits<{ click: [] }>()
</script>

<template>
  <a
    :href="href"
    :class="[
      'inline-flex items-center font-display text-[13px] uppercase tracking-[0.16em] text-[#f2efe9] no-underline transition-colors hover:text-[#d3aa64]',
      narrow ? 'min-h-[44px] py-2.5' : 'min-h-0 px-0.5 py-1.5',
    ]"
    @click="$emit('click')"
  >
    {{ label }}
  </a>
</template>
