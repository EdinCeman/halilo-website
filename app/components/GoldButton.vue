<script setup lang="ts">
interface Props {
  label: string
  href?: string
  size?: 'sm' | 'md' | 'lg'
  block?: boolean
  type?: 'button' | 'submit'
  minHeight?: number
}

const props = withDefaults(defineProps<Props>(), {
  size: 'lg',
  type: 'button',
  block: false,
})

const sizeClasses: Record<NonNullable<Props['size']>, string> = {
  sm: 'min-h-[44px] px-[22px] py-[11px] text-[12px]',
  md: 'min-h-[48px] px-[30px] py-4 text-[14px]',
  lg: 'min-h-[48px] px-9 py-[17px] text-[15px]',
}

const classes = computed(() => [
  'gold-shine inline-flex items-center justify-center rounded border border-[#c99b52] font-display font-semibold uppercase tracking-[0.14em] text-[#1b1409] no-underline shadow-[var(--shadow-gold)] transition-[filter] hover:brightness-110',
  sizeClasses[props.size],
  props.block ? 'w-full' : '',
])

const heightStyle = computed(() =>
  props.minHeight ? { minHeight: `${props.minHeight}px` } : undefined,
)
</script>

<template>
  <a v-if="href" :href="href" :class="classes" :style="heightStyle">
    {{ label }}
  </a>
  <button v-else :type="type" :class="[...classes, 'cursor-pointer']" :style="heightStyle">
    {{ label }}
  </button>
</template>
