<script setup lang="ts">
interface LinkItem {
  href: string
  label: string
  external?: boolean
}

interface Props {
  logoSrc?: string
  logoAlt?: string
  blurb?: string
  contactHeading?: string
  navHeading?: string
  contactLinks?: LinkItem[]
  navLinks?: LinkItem[]
  copyright?: string
}

const { t } = useSiteContent()

const props = defineProps<Props>()

const logo = computed(() => props.logoSrc ?? '/design/logo.png')
const alt = computed(() => props.logoAlt ?? 'Halilo Catering')
const blurbText = computed(() => props.blurb ?? t.value.footerBlurb)
const contactTitle = computed(() => props.contactHeading ?? t.value.footerContact)
const navTitle = computed(() => props.navHeading ?? t.value.footerNav)

const defaultContact: LinkItem[] = [
  { href: 'tel:+36870925495', label: '+368 70 925 495' },
  { href: 'mailto:catering@halilo.si', label: 'catering@halilo.si' },
  { href: 'https://www.instagram.com/halilo_catering', label: 'Instagram', external: true },
  { href: 'https://www.facebook.com/', label: 'Facebook', external: true },
]

const contactItems = computed<LinkItem[]>(() => props.contactLinks ?? defaultContact)

const defaultNav = computed<LinkItem[]>(() => [
  { href: '#services', label: t.value.navServices },
  { href: '#references', label: t.value.navRefs },
  { href: '#events', label: t.value.navEvents },
  { href: '#order', label: t.value.navOrder },
])

const navItems = computed<LinkItem[]>(() => props.navLinks ?? defaultNav.value)

const copyText = computed(() => props.copyright ?? `© ${new Date().getFullYear()} Halilo Catering`)
</script>

<template>
  <footer id="contact" class="bg-[#0d0d0c] text-[#cdc8c0]" style="padding: clamp(48px, 7vw, 80px) 0 32px;">
    <div
      class="mx-auto grid items-start gap-9"
      style="max-width: 1120px; padding-inline: clamp(20px, 5vw, 48px); grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));"
    >
      <div class="grid justify-items-start gap-[14px]">
        <img :src="logo" :alt="alt" class="h-auto w-16" />
        <p class="m-0 text-[15px]" style="max-width: 30ch;">{{ blurbText }}</p>
      </div>

      <div class="grid gap-2.5">
        <h5 class="m-0 mb-1 font-display text-[12px] uppercase tracking-[0.18em] text-[#d3aa64]">
          {{ contactTitle }}
        </h5>
        <a
          v-for="link in contactItems"
          :key="link.href"
          :href="link.href"
          :target="link.external ? '_blank' : undefined"
          :rel="link.external ? 'noopener' : undefined"
          class="text-[#f2efe9] no-underline"
        >
          {{ link.label }}
        </a>
      </div>

      <div class="grid gap-2.5">
        <h5 class="m-0 mb-1 font-display text-[12px] uppercase tracking-[0.18em] text-[#d3aa64]">
          {{ navTitle }}
        </h5>
        <a
          v-for="link in navItems"
          :key="link.href"
          :href="link.href"
          :target="link.external ? '_blank' : undefined"
          :rel="link.external ? 'noopener' : undefined"
          class="text-[#f2efe9] no-underline"
        >
          {{ link.label }}
        </a>
      </div>
    </div>
    <div
      class="mx-auto mt-10 border-t border-[rgba(211,170,100,0.24)] text-[13px] text-[#8f8a82]"
      style="max-width: 1120px; padding: 20px clamp(20px, 5vw, 48px) 0;"
    >
      {{ copyText }}
    </div>
  </footer>
</template>
