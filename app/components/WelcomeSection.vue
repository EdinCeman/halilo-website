<script setup lang="ts">
interface Cta {
  label: string
  href: string
}

interface ImageProp {
  src: string
  alt?: string
  minHeight?: number
}

interface Stat {
  value: string
  label: string
}

interface Props {
  kicker?: string
  title?: string
  body?: string
  primary?: Cta
  secondary?: Cta
  mainImage?: ImageProp
  secondaryImage?: ImageProp
  stat?: Stat
}

const { t } = useSiteContent()

const props = defineProps<Props>()

const kickerText = computed(() => props.kicker ?? t.value.welcomeKicker)
const titleText = computed(() => props.title ?? t.value.welcomeTitle)
const bodyText = computed(() => props.body ?? t.value.welcomeBody)
const primaryCta = computed<Cta>(
  () => props.primary ?? { label: t.value.ctaOrder, href: '#order' },
)
const secondaryCta = computed<Cta>(
  () => props.secondary ?? { label: t.value.ctaMore, href: '#services' },
)
const main = computed<ImageProp>(
  () => props.mainImage ?? { src: '/design/plated-service.webp', alt: '', minHeight: 200 },
)
const secondary = computed<ImageProp>(
  () => props.secondaryImage ?? { src: '/design/grill-station.webp', alt: '', minHeight: 96 },
)
const statData = computed<Stat>(() => props.stat ?? { value: '10+', label: t.value.statYears })
</script>

<template>
  <section
    id="welcome"
    class="mx-auto grid items-center"
    style="max-width: 1120px; padding: clamp(64px, 9vw, 120px) clamp(20px, 5vw, 48px) clamp(40px, 6vw, 72px); grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: clamp(28px, 5vw, 64px);"
  >
    <div>
      <SectionKicker :label="kickerText" />
      <SectionHeading :text="titleText" :level="1" size="xl" class="mb-5" />
      <p class="text-[19px] text-[var(--color-neutral-800)]" style="max-width: 46ch;">
        {{ bodyText }}
      </p>
      <div class="mt-7 flex flex-wrap gap-3">
        <GoldButton :label="primaryCta.label" :href="primaryCta.href" size="md" />
        <OutlineButton
          :label="secondaryCta.label"
          :href="secondaryCta.href"
          size="md"
          variant="onLight"
        />
      </div>
    </div>

    <div class="grid grid-cols-2 gap-4">
      <PlateImage
        :src="main.src"
        :alt="main.alt"
        :min-height="main.minHeight"
      />
      <div class="grid gap-4">
        <PlateImage
          :src="secondary.src"
          :alt="secondary.alt"
          :min-height="secondary.minHeight"
        />
        <StatCard :value="statData.value" :label="statData.label" />
      </div>
    </div>
  </section>
</template>
