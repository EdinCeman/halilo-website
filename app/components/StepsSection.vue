<script setup lang="ts">
import type { Step } from '~/composables/useSiteContent'

interface Props {
  title?: string
  steps?: Step[]
}

const { t } = useSiteContent()

const props = defineProps<Props>()

const titleText = computed(() => props.title ?? t.value.stepsTitle)
const items = computed<Step[]>(() => props.steps ?? t.value.steps)
</script>

<template>
  <section
    class="mx-auto"
    style="max-width: 1120px; padding: clamp(56px, 8vw, 104px) clamp(20px, 5vw, 48px);"
  >
    <SectionHeading :text="titleText" size="md" class="mb-10" />
    <div
      class="grid gap-8"
      style="grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));"
    >
      <StepCard v-for="step in items" :key="step.no" :step="step" />
    </div>
  </section>
</template>
