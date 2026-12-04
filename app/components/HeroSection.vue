<script setup lang="ts">
interface Cta {
  label: string
  href: string
}

interface Props {
  logoSrc?: string
  titleImageSrc?: string
  titleImageAlt?: string
  videoSrc?: string
  primary?: Cta
  secondary?: Cta
  scrollTarget?: string
}

const { t } = useSiteContent()

const props = withDefaults(defineProps<Props>(), {
  logoSrc: '/design/logo.webp',
  titleImageSrc: '/design/hero-title.webp',
  titleImageAlt: 'Halilo Catering',
  videoSrc: '/design/hero-video.mp4',
  scrollTarget: '#welcome',
})

const primaryCta = computed<Cta>(
  () => props.primary ?? { label: t.value.ctaOrder, href: '#order' },
)
const secondaryCta = computed<Cta>(
  () => props.secondary ?? { label: t.value.ctaMore, href: '#services' },
)

const videoRef = ref<HTMLVideoElement | null>(null)

onMounted(() => {
  const el = videoRef.value
  if (!el) return
  el.muted = true
  el.defaultMuted = true
  el.volume = 0
  el.loop = true
  el.playsInline = true
  const start = () => {
    el.muted = true
    el.play().catch(() => {})
  }
  start()
  el.addEventListener('ended', () => {
    el.currentTime = 0
    start()
  })
  const events: Array<keyof WindowEventMap> = ['pointerdown', 'touchstart', 'keydown', 'scroll']
  events.forEach((ev) => window.addEventListener(ev, start, { once: true, passive: true }))
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) start()
  })
})
</script>

<template>
  <section
    id="top"
    class="relative grid place-items-center overflow-hidden bg-[#0b0b0a]"
    style="min-height: 96vh;"
  >
    <video
      ref="videoRef"
      :src="videoSrc"
      poster="/design/hero-poster.webp"
      autoplay
      muted
      loop
      playsinline
      preload="none"
      aria-hidden="true"
      tabindex="-1"
      class="absolute inset-0 h-full w-full object-cover"
      style="filter: saturate(0.72) contrast(0.95) brightness(0.6);"
    />
    <div
      class="absolute inset-0"
      style="background: radial-gradient(ellipse at center, rgba(8,8,7,0.3) 0%, rgba(8,8,7,0.76) 72%, rgba(8,8,7,0.93) 100%);"
    />
    <div class="hl-rise relative flex flex-col items-center gap-[26px] px-6 pb-24 pt-[120px] text-center">
      <img
        :src="logoSrc"
        alt=""
        width="480"
        height="465"
        decoding="async"
        fetchpriority="high"
        class="h-auto"
        style="width: clamp(140px, 22vw, 230px); filter: drop-shadow(0 8px 26px rgba(0,0,0,0.55));"
      />
      <img
        :src="titleImageSrc"
        :alt="titleImageAlt"
        width="1040"
        height="200"
        decoding="async"
        fetchpriority="high"
        class="h-auto"
        style="width: clamp(260px, 46vw, 520px);"
      />
      <div class="mt-3 flex flex-wrap justify-center gap-[14px]">
        <GoldButton :label="primaryCta.label" :href="primaryCta.href" size="lg" />
        <OutlineButton
          :label="secondaryCta.label"
          :href="secondaryCta.href"
          size="lg"
          variant="onDark"
        />
      </div>
    </div>
    <a
      :href="scrollTarget"
      aria-label="scroll"
      class="absolute left-1/2 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full border border-[rgba(211,170,100,0.5)] text-[#d3aa64] no-underline transition-colors hover:bg-[rgba(211,170,100,0.14)]"
      style="bottom: 26px;"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M12 5v14M19 12l-7 7-7-7" />
      </svg>
    </a>
  </section>
</template>
