<script setup lang="ts">
import type { EventItem } from '~/composables/useSiteContent'

interface Props {
  kicker?: string
  title?: string
  events?: EventItem[]
}

const { t } = useSiteContent()

const props = defineProps<Props>()

const kickerText = computed(() => props.kicker ?? t.value.eventsKicker)
const titleText = computed(() => props.title ?? t.value.eventsTitle)
const items = computed<EventItem[]>(() => props.events ?? t.value.events)
</script>

<template>
  <section
    id="events"
    class="mx-auto"
    style="max-width: 1120px; padding: clamp(64px, 9vw, 112px) clamp(20px, 5vw, 48px);"
  >
    <SectionKicker :label="kickerText" />
    <SectionHeading :text="titleText" size="lg" :max-ch="24" class="mb-10" />
    <div
      class="grid gap-5"
      style="grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));"
    >
      <EventCard v-for="event in items" :key="event.title" :event="event" />
    </div>
  </section>
</template>
