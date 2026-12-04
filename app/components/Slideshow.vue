<script setup lang="ts" generic="T">
interface Props<T> {
  items: T[]
  tone?: 'onLight' | 'onDark'
  autoplayMs?: number
  loop?: boolean
  showArrows?: boolean
  showDots?: boolean
  arrowPosition?: 'inside' | 'outside'
  /** Render arrows in the control row below, flanking the dots (no overlap). */
  arrowsBelow?: boolean
  keyBy?: (item: T, index: number) => string | number
}

const props = withDefaults(defineProps<Props<T>>(), {
  tone: 'onLight',
  autoplayMs: 0,
  loop: true,
  showArrows: true,
  showDots: true,
  arrowPosition: 'inside',
  arrowsBelow: false,
})

const index = ref(0)
const total = computed(() => props.items.length)
const shift = computed(() => `translateX(-${index.value * 100}%)`)

const goTo = (i: number) => {
  if (i >= 0 && i < total.value) index.value = i
}

const step = (d: number) => {
  const next = index.value + d
  if (props.loop) {
    index.value = (next + total.value) % total.value
  } else {
    index.value = Math.max(0, Math.min(total.value - 1, next))
  }
}

let timer: ReturnType<typeof setInterval> | undefined
const startAutoplay = () => {
  if (!props.autoplayMs || props.autoplayMs <= 0) return
  stopAutoplay()
  timer = setInterval(() => step(1), props.autoplayMs)
}
const stopAutoplay = () => {
  if (timer) {
    clearInterval(timer)
    timer = undefined
  }
}
onMounted(startAutoplay)
onBeforeUnmount(stopAutoplay)
watch(() => props.autoplayMs, startAutoplay)

watch(
  () => props.items.length,
  () => {
    if (index.value >= props.items.length) index.value = 0
  },
)

const arrowClasses = computed(() =>
  props.tone === 'onDark'
    ? 'border-[rgba(211,170,100,0.7)] bg-[rgba(11,11,10,0.55)] text-[#d3aa64] hover:bg-[rgba(11,11,10,0.8)]'
    : 'border-[var(--color-gold)] bg-[rgba(255,255,255,0.9)] text-[var(--color-gold-700)] hover:bg-white',
)

const arrowSideStyle = computed(() =>
  props.arrowPosition === 'outside'
    ? { left: '-22px', right: '-22px' }
    : { left: 'clamp(24px, 5vw, 52px)', right: 'clamp(24px, 5vw, 52px)' },
)

const canPrev = computed(() => props.loop || index.value > 0)
const canNext = computed(() => props.loop || index.value < total.value - 1)

const itemKey = (item: T, i: number) => (props.keyBy ? props.keyBy(item, i) : i)
</script>

<template>
  <div class="relative" @mouseenter="stopAutoplay" @mouseleave="startAutoplay">
    <div class="overflow-hidden rounded">
      <div
        class="flex transition-transform duration-[460ms]"
        style="transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);"
        :style="{ transform: shift }"
      >
        <div
          v-for="(item, i) in items"
          :key="itemKey(item, i)"
          class="flex-none"
          style="flex: 0 0 100%; min-width: 0;"
        >
          <slot :item="item" :index="i" :active="i === index" />
        </div>
      </div>
    </div>

    <template v-if="showArrows && !arrowsBelow && total > 1">
      <button
        type="button"
        aria-label="Previous"
        :disabled="!canPrev"
        class="absolute top-1/2 grid h-[46px] w-[46px] -translate-y-1/2 cursor-pointer place-items-center rounded-full border text-[18px] transition-colors disabled:cursor-not-allowed disabled:opacity-40"
        :style="{ left: arrowSideStyle.left }"
        :class="arrowClasses"
        @click="step(-1)"
      >
        ←
      </button>
      <button
        type="button"
        aria-label="Next"
        :disabled="!canNext"
        class="absolute top-1/2 grid h-[46px] w-[46px] -translate-y-1/2 cursor-pointer place-items-center rounded-full border text-[18px] transition-colors disabled:cursor-not-allowed disabled:opacity-40"
        :style="{ right: arrowSideStyle.right }"
        :class="arrowClasses"
        @click="step(1)"
      >
        →
      </button>
    </template>

    <div
      v-if="(showDots || (showArrows && arrowsBelow)) && total > 1"
      class="flex items-center justify-center gap-4 pt-6"
    >
      <button
        v-if="showArrows && arrowsBelow"
        type="button"
        aria-label="Previous"
        :disabled="!canPrev"
        class="grid h-10 w-10 cursor-pointer place-items-center rounded-full border transition-colors disabled:cursor-not-allowed disabled:opacity-40"
        :class="arrowClasses"
        @click="step(-1)"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
      </button>

      <div v-if="showDots" class="flex items-center gap-1">
        <button
          v-for="(_, i) in items"
          :key="i"
          type="button"
          :aria-label="`Go to slide ${i + 1}`"
          :aria-current="i === index ? 'true' : undefined"
          class="grid h-6 w-6 cursor-pointer place-items-center rounded-full p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
          @click="goTo(i)"
        >
          <span
            class="block h-[9px] w-[9px] rounded-full border border-[var(--color-gold)]"
            :style="{ background: i === index ? 'var(--color-gold)' : 'transparent' }"
          />
        </button>
      </div>

      <button
        v-if="showArrows && arrowsBelow"
        type="button"
        aria-label="Next"
        :disabled="!canNext"
        class="grid h-10 w-10 cursor-pointer place-items-center rounded-full border transition-colors disabled:cursor-not-allowed disabled:opacity-40"
        :class="arrowClasses"
        @click="step(1)"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
      </button>
    </div>
  </div>
</template>
