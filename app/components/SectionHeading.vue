<script setup lang="ts">
interface Props {
  text: string
  level?: 1 | 2 | 3
  size?: 'sm' | 'md' | 'lg' | 'xl'
  tone?: 'onLight' | 'onDark'
  maxCh?: number
  as?: string
}
const props = withDefaults(defineProps<Props>(), {
  level: 2,
  size: 'md',
  tone: 'onLight',
})

const sizeStyle: Record<NonNullable<Props['size']>, string> = {
  sm: 'font-size: clamp(22px, 3vw, 30px); line-height: 1.12;',
  md: 'font-size: clamp(26px, 3.6vw, 38px); line-height: 1.12;',
  lg: 'font-size: clamp(28px, 4.2vw, 44px); line-height: 1.12;',
  xl: 'font-size: clamp(34px, 5.2vw, 58px); line-height: 1.06;',
}

const style = computed(() => {
  const parts = [sizeStyle[props.size]]
  if (props.maxCh) parts.push(`max-width: ${props.maxCh}ch;`)
  return parts.join(' ')
})

const tag = computed(() => props.as ?? `h${props.level}`)
const color = computed(() =>
  props.tone === 'onDark' ? 'text-[#faf8f5]' : 'text-[var(--color-ink)]',
)
</script>

<template>
  <component :is="tag" class="m-0" :class="color" :style="style">{{ text }}</component>
</template>
