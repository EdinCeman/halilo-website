<script setup lang="ts">
import { legal, type LegalSlug } from '~~/shared/legalContent'

const props = defineProps<{ slug: LegalSlug }>()
const { lang } = useSiteContent()

const doc = computed(() => legal[lang.value][props.slug])
const updatedLabel = computed(() => (lang.value === 'si' ? 'Zadnja posodobitev' : 'Last updated'))
const homeLabel = computed(() => (lang.value === 'si' ? 'Nazaj na domačo stran' : 'Back to home'))

type Block = { type: 'p' | 'ul'; items: string[] }
const sections = computed(() =>
  doc.value.sections.map((s) => {
    const blocks: Block[] = []
    for (const line of s.body) {
      if (line.startsWith('- ')) {
        const last = blocks[blocks.length - 1]
        if (last && last.type === 'ul') last.items.push(line.slice(2))
        else blocks.push({ type: 'ul', items: [line.slice(2)] })
      } else {
        blocks.push({ type: 'p', items: [line] })
      }
    }
    return { heading: s.heading, blocks }
  }),
)
</script>

<template>
  <article
    class="mx-auto"
    style="max-width: 760px; padding: clamp(96px, 12vw, 148px) clamp(20px, 5vw, 48px) clamp(64px, 8vw, 96px);"
  >
    <NuxtLink
      to="/"
      class="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--color-gold)] no-underline hover:underline"
    >
      <span aria-hidden="true">←</span> {{ homeLabel }}
    </NuxtLink>

    <h1 class="mt-6 mb-2 font-display text-[var(--color-ink)]" style="font-size: clamp(30px, 5vw, 44px);">
      {{ doc.title }}
    </h1>
    <p class="m-0 text-[14px] text-[var(--color-neutral-700)]">{{ updatedLabel }}: {{ doc.updated }}</p>

    <p
      v-if="doc.intro"
      class="mt-6 text-[18px] leading-relaxed text-[var(--color-neutral-800)]"
    >
      {{ doc.intro }}
    </p>

    <section v-for="s in sections" :key="s.heading" class="mt-9">
      <h2 class="mb-3 font-display text-[var(--color-ink)]" style="font-size: clamp(20px, 2.6vw, 26px);">
        {{ s.heading }}
      </h2>
      <template v-for="(block, i) in s.blocks" :key="i">
        <ul v-if="block.type === 'ul'" class="my-2 grid gap-1.5 pl-5" style="list-style: disc;">
          <li v-for="(it, j) in block.items" :key="j" class="text-[16px] leading-relaxed text-[var(--color-neutral-800)]">
            {{ it }}
          </li>
        </ul>
        <p v-else class="my-2 text-[16px] leading-relaxed text-[var(--color-neutral-800)]">
          {{ block.items[0] }}
        </p>
      </template>
    </section>
  </article>
</template>
