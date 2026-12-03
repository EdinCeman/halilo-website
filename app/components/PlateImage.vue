<script setup lang="ts">
interface Props {
  src: string
  alt?: string
  aspectRatio?: string
  minHeight?: number
  rounded?: boolean
  shadow?: 'none' | 'sm' | 'md' | 'lg'
}
const props = withDefaults(defineProps<Props>(), {
  alt: '',
  rounded: true,
  shadow: 'sm',
})

const shadowClass: Record<NonNullable<Props['shadow']>, string> = {
  none: '',
  sm: 'shadow-[var(--shadow-plate-sm)]',
  md: 'shadow-[var(--shadow-plate-md)]',
  lg: 'shadow-[var(--shadow-plate-lg)]',
}

const style = computed(() => {
  const parts: string[] = []
  if (props.aspectRatio) parts.push(`aspect-ratio: ${props.aspectRatio};`)
  if (props.minHeight) parts.push(`min-height: ${props.minHeight}px;`)
  return parts.join(' ')
})
</script>

<template>
  <img
    :src="src"
    :alt="alt"
    loading="lazy"
    decoding="async"
    class="plate block h-full w-full object-cover"
    :class="[rounded ? 'rounded' : '', shadowClass[shadow]]"
    :style="style"
  />
</template>
