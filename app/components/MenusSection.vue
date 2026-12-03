<script setup lang="ts">
import type { Menu } from '~/composables/useSiteContent'

interface Props {
  kicker?: string
  title?: string
  body?: string
  menus?: Menu[]
  pageSize?: number
  ctaLabel?: string
  ctaHref?: string
  courseHeading?: string
  prevLabel?: string
  nextLabel?: string
}

const { t } = useSiteContent()

const props = withDefaults(defineProps<Props>(), {
  pageSize: 3,
})

const kickerText = computed(() => props.kicker ?? t.value.menusKicker)
const titleText = computed(() => props.title ?? t.value.menusTitle)
const bodyText = computed(() => props.body ?? t.value.menusBody)
const items = computed<Menu[]>(() => props.menus ?? t.value.menus)
const cta = computed(() => props.ctaLabel ?? t.value.ctaOrderShort)
const courseHeading = computed(() => props.courseHeading ?? t.value.menusCourseHeading)
const prevLabel = computed(() => props.prevLabel ?? t.value.menusPagePrev)
const nextLabel = computed(() => props.nextLabel ?? t.value.menusPageNext)

const page = ref(1)
const totalPages = computed(() => Math.max(1, Math.ceil(items.value.length / props.pageSize)))
const paged = computed(() => {
  const start = (page.value - 1) * props.pageSize
  return items.value.slice(start, start + props.pageSize)
})

watch(items, () => {
  page.value = 1
})

const sectionEl = ref<HTMLElement | null>(null)
const onPageChange = (next: number) => {
  page.value = next
  nextTick(() => {
    sectionEl.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  })
}
</script>

<template>
  <section
    id="menus"
    ref="sectionEl"
    class="mx-auto"
    style="max-width: 1180px; padding: clamp(64px, 9vw, 112px) clamp(20px, 5vw, 48px);"
  >
    <SectionKicker :label="kickerText" />
    <SectionHeading :text="titleText" size="lg" :max-ch="22" class="mb-4" />
    <p class="mb-11 text-[var(--color-neutral-800)]" style="max-width: 52ch;">
      {{ bodyText }}
    </p>

    <div
      class="grid gap-6"
      style="grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));"
    >
      <MenuCard
        v-for="menu in paged"
        :key="menu.slug ?? menu.title"
        :menu="menu"
        :course-heading="courseHeading"
        :cta-label="cta"
        :cta-href="ctaHref ?? '#order'"
      />
    </div>

    <div v-if="totalPages > 1" class="mt-14 flex justify-center">
      <Pagination
        :page="page"
        :total-pages="totalPages"
        :prev-label="prevLabel"
        :next-label="nextLabel"
        @change="onPageChange"
      />
    </div>
  </section>
</template>
