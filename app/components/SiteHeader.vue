<script setup lang="ts">
interface NavLink {
  href: string
  label: string
}

interface Props {
  brand?: string
  logoSrc?: string
  links?: NavLink[]
  langLabel?: string
  orderLabel?: string
  orderHref?: string
}

const { t, toggleLang } = useSiteContent()

const props = withDefaults(defineProps<Props>(), {
  brand: 'Halilo',
  logoSrc: '/design/logo.webp',
  orderHref: '#order',
})

const navLinks = computed<NavLink[]>(
  () =>
    props.links ?? [
      { href: '#services', label: t.value.navServices },
      { href: '#references', label: t.value.navRefs },
      { href: '#events', label: t.value.navEvents },
      { href: '#contact', label: t.value.navContact },
    ],
)
const langText = computed(() => props.langLabel ?? t.value.langSwitch)
const orderText = computed(() => props.orderLabel ?? t.value.navOrder)

const menuOpen = ref(false)
const isNarrow = ref(false)

onMounted(() => {
  const mq = window.matchMedia('(max-width: 900px)')
  const update = () => {
    isNarrow.value = mq.matches
    if (!mq.matches) menuOpen.value = false
  }
  update()
  mq.addEventListener('change', update)
  onBeforeUnmount(() => mq.removeEventListener('change', update))
})

const navVisible = computed(() => !isNarrow.value || menuOpen.value)
const closeMenu = () => {
  if (isNarrow.value) menuOpen.value = false
}
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-40 flex items-center gap-5 border-b border-[rgba(182,130,53,0.38)] bg-[rgba(10,10,9,0.9)] py-3 backdrop-blur-md"
    style="padding-inline: clamp(16px, 4vw, 48px);"
  >
    <a href="#top" class="flex flex-none items-center gap-2.5 no-underline">
      <img :src="logoSrc" :alt="brand" class="h-[34px] w-[34px] object-contain" />
      <span class="font-display text-[14px] uppercase tracking-[0.2em] text-[#d3aa64]">
        {{ brand }}
      </span>
    </a>

    <button
      v-if="isNarrow"
      type="button"
      aria-label="Menu"
      :aria-expanded="menuOpen"
      class="ml-auto flex h-[46px] w-[46px] cursor-pointer flex-col items-center justify-center gap-[5px] rounded border border-[rgba(211,170,100,0.55)] bg-transparent transition-colors hover:bg-[rgba(211,170,100,0.14)]"
      @click="menuOpen = !menuOpen"
    >
      <span class="block h-px w-5 bg-[#d3aa64]" />
      <span class="block h-px w-5 bg-[#d3aa64]" />
      <span class="block h-px w-5 bg-[#d3aa64]" />
    </button>

    <nav
      v-show="navVisible"
      :class="[
        isNarrow
          ? 'absolute inset-x-0 top-full flex flex-col items-stretch border-b border-[rgba(182,130,53,0.38)] bg-[rgba(10,10,9,0.97)] backdrop-blur-md'
          : 'ml-auto flex flex-row items-center justify-end',
      ]"
      :style="
        isNarrow
          ? 'gap: clamp(10px, 2vw, 28px); padding: 18px clamp(16px, 4vw, 48px) 26px;'
          : 'gap: clamp(10px, 2vw, 28px);'
      "
    >
      <HeaderNavLink
        v-for="link in navLinks"
        :key="link.href"
        :href="link.href"
        :label="link.label"
        :narrow="isNarrow"
        @click="closeMenu"
      />

      <button
        type="button"
        class="cursor-pointer rounded border border-[rgba(211,170,100,0.55)] bg-transparent px-[14px] py-[7px] font-display text-[12px] font-semibold tracking-[0.14em] text-[#d3aa64] transition-colors hover:bg-[rgba(211,170,100,0.14)]"
        @click="toggleLang"
      >
        {{ langText }}
      </button>

      <GoldButton :label="orderText" :href="orderHref" size="sm" @click="closeMenu" />
    </nav>
  </header>
</template>
