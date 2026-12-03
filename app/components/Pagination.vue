<script setup lang="ts">
interface Props {
  page: number
  totalPages: number
  tone?: 'onLight' | 'onDark'
  maxVisible?: number
  prevLabel?: string
  nextLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  tone: 'onLight',
  maxVisible: 5,
  prevLabel: 'Previous',
  nextLabel: 'Next',
})

const emit = defineEmits<{ change: [page: number] }>()

const pages = computed(() => {
  const total = props.totalPages
  const current = props.page
  const max = props.maxVisible
  if (total <= max) return Array.from({ length: total }, (_, i) => i + 1)
  const half = Math.floor(max / 2)
  let start = Math.max(1, current - half)
  const end = Math.min(total, start + max - 1)
  start = Math.max(1, end - max + 1)
  return Array.from({ length: end - start + 1 }, (_, i) => start + i)
})

const canPrev = computed(() => props.page > 1)
const canNext = computed(() => props.page < props.totalPages)

const go = (p: number) => {
  if (p < 1 || p > props.totalPages || p === props.page) return
  emit('change', p)
}

const arrowClasses = computed(() =>
  props.tone === 'onDark'
    ? 'border-[rgba(211,170,100,0.6)] text-[#f2efe9] hover:bg-[rgba(211,170,100,0.14)] disabled:opacity-40'
    : 'border-[var(--color-gold)] text-[var(--color-gold-700)] hover:bg-[color-mix(in_srgb,var(--color-gold)_10%,transparent)] disabled:opacity-40',
)

const numberClasses = (n: number) => {
  const active = n === props.page
  const base =
    'inline-flex h-11 min-w-[44px] cursor-pointer items-center justify-center rounded border font-display text-[13px] tracking-[0.06em] transition-colors'
  if (active) {
    return `${base} border-[var(--color-gold)] bg-[var(--color-gold)] text-[#1b1409]`
  }
  return props.tone === 'onDark'
    ? `${base} border-[rgba(211,170,100,0.4)] bg-transparent text-[#f2efe9] hover:border-[#d3aa64]`
    : `${base} border-[var(--color-divider)] bg-transparent text-[var(--color-ink)] hover:border-[var(--color-gold)]`
}
</script>

<template>
  <nav
    v-if="totalPages > 1"
    aria-label="Pagination"
    class="flex flex-wrap items-center justify-center gap-2"
  >
    <button
      type="button"
      :aria-label="prevLabel"
      :disabled="!canPrev"
      :class="[
        'inline-flex h-11 cursor-pointer items-center gap-2 rounded border bg-transparent px-4 font-display text-[12px] uppercase tracking-[0.14em] transition-colors disabled:cursor-not-allowed',
        arrowClasses,
      ]"
      @click="go(page - 1)"
    >
      <span aria-hidden="true">←</span>
      <span class="hidden sm:inline">{{ prevLabel }}</span>
    </button>

    <button
      v-for="n in pages"
      :key="n"
      type="button"
      :aria-current="n === page ? 'page' : undefined"
      :class="numberClasses(n)"
      @click="go(n)"
    >
      {{ n }}
    </button>

    <button
      type="button"
      :aria-label="nextLabel"
      :disabled="!canNext"
      :class="[
        'inline-flex h-11 cursor-pointer items-center gap-2 rounded border bg-transparent px-4 font-display text-[12px] uppercase tracking-[0.14em] transition-colors disabled:cursor-not-allowed',
        arrowClasses,
      ]"
      @click="go(page + 1)"
    >
      <span class="hidden sm:inline">{{ nextLabel }}</span>
      <span aria-hidden="true">→</span>
    </button>
  </nav>
</template>
