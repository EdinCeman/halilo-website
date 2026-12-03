<script setup lang="ts">
interface Props {
  label: string
  href?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'onLight' | 'onDark' | 'accent'
  block?: boolean
  type?: 'button' | 'submit'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'lg',
  variant: 'onLight',
  type: 'button',
  block: false,
})

const sizeClasses: Record<NonNullable<Props['size']>, string> = {
  sm: 'min-h-[44px] px-[22px] py-3 text-[12px]',
  md: 'min-h-[48px] px-[30px] py-4 text-[14px]',
  lg: 'min-h-[48px] px-[34px] py-[17px] text-[15px]',
}

const variantClasses: Record<NonNullable<Props['variant']>, string> = {
  onLight:
    'border border-[var(--color-neutral-500)] text-[var(--color-ink)] hover:bg-[color-mix(in_srgb,var(--color-ink)_7%,transparent)]',
  onDark:
    'border border-[rgba(211,170,100,0.6)] text-[#f2efe9] hover:bg-[rgba(211,170,100,0.14)]',
  accent:
    'border border-[var(--color-gold)] text-[var(--color-gold-700)] hover:bg-[color-mix(in_srgb,var(--color-gold)_10%,transparent)]',
}

const classes = computed(() => [
  'inline-flex items-center justify-center rounded font-display uppercase tracking-[0.14em] no-underline transition-colors',
  sizeClasses[props.size],
  variantClasses[props.variant],
  props.block ? 'w-full' : '',
])
</script>

<template>
  <a v-if="href" :href="href" :class="classes">{{ label }}</a>
  <button v-else :type="type" :class="[...classes, 'cursor-pointer bg-transparent']">
    {{ label }}
  </button>
</template>
