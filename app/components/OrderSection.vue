<script setup lang="ts">
import type { Menu } from '~/composables/useSiteContent'

interface Props {
  kicker?: string
  title?: string
  body?: string
  phone?: string
  email?: string
  serviceOptions?: string[]
  menus?: Menu[]
  labels?: Partial<{
    name: string
    phone: string
    email: string
    service: string
    guests: string
    menu: string
    customMenu: string
    notes: string
    submit: string
    note: string
  }>
  customMenuOption?: string
  thanks?: {
    title: string
    body: string
    again: string
  }
}

const { t, lang } = useSiteContent()

const props = defineProps<Props>()

const kickerText = computed(() => props.kicker ?? t.value.orderKicker)
const titleText = computed(() => props.title ?? t.value.orderTitle)
const bodyText = computed(() => props.body ?? t.value.orderBody)
const phoneText = computed(() => props.phone ?? '+368 70 925 495')
const emailText = computed(() => props.email ?? 'catering@halilo.si')
const services = computed(() => props.serviceOptions ?? t.value.serviceOptions)
const menuItems = computed<Menu[]>(() => props.menus ?? t.value.menus)
const customOption = computed(() => props.customMenuOption ?? t.value.menuCustomOption)

const menuOptions = computed(() => [
  ...menuItems.value.map((m) => m.title),
  customOption.value,
])

const labels = computed(() => ({
  name: t.value.fName,
  phone: t.value.fPhone,
  email: t.value.fEmail,
  service: t.value.fService,
  guests: t.value.fGuests,
  menu: t.value.fMenu,
  customMenu: t.value.fCustomMenu,
  notes: t.value.fNotes,
  submit: t.value.fSubmit,
  note: t.value.fNote,
  ...props.labels,
}))

const thanksText = computed(
  () =>
    props.thanks ?? {
      title: t.value.thanksTitle,
      body: t.value.thanksBody,
      again: t.value.thanksAgain,
    },
)

const sent = ref(false)
const reset = () => (sent.value = false)

const onSubmit = (values: Record<string, string>) => {
  const l = labels.value
  const isCustom = values.menu === customOption.value
  const lines = [
    `${l.name}: ${values.name}`,
    `${l.phone}: ${values.phone}`,
    `${l.email}: ${values.email}`,
    `${l.service}: ${values.service}`,
    `${l.guests}: ${values.guests}`,
    `${l.menu}: ${values.menu}`,
  ]
  if (isCustom && values.customMenu) {
    lines.push('', `${l.customMenu}:`, values.customMenu)
  }
  lines.push('', `${l.notes}:`, values.notes)

  const subjectPrefix = lang.value === 'si' ? 'Povpraševanje: ' : 'Catering enquiry: '
  window.location.href =
    `mailto:${emailText.value.replace(/\s+/g, '')}` +
    '?subject=' +
    encodeURIComponent(subjectPrefix + values.name) +
    '&body=' +
    encodeURIComponent(lines.join('\n'))
  sent.value = true
}
</script>

<template>
  <section
    id="order"
    class="mx-auto"
    style="max-width: 1120px; padding: clamp(64px, 9vw, 112px) clamp(20px, 5vw, 48px);"
  >
    <div
      class="grid items-start"
      style="grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: clamp(28px, 5vw, 56px);"
    >
      <div>
        <SectionKicker :label="kickerText" />
        <SectionHeading :text="titleText" size="lg" class="mb-4" />
        <p class="text-[var(--color-neutral-800)]" style="max-width: 40ch;">{{ bodyText }}</p>
        <div class="mt-7 grid gap-2.5 text-[16px]">
          <a
            :href="`tel:${phoneText.replace(/\s+/g, '')}`"
            class="font-semibold no-underline"
          >
            {{ phoneText }}
          </a>
          <a :href="`mailto:${emailText}`" class="font-semibold no-underline">
            {{ emailText }}
          </a>
        </div>
      </div>

      <div
        v-if="sent"
        class="grid place-content-center gap-3 rounded border border-[var(--color-gold)] p-10 text-center"
        style="min-height: 320px;"
      >
        <h3 class="m-0 text-[var(--color-ink)]">{{ thanksText.title }}</h3>
        <p class="m-0 text-[var(--color-neutral-800)]">{{ thanksText.body }}</p>
        <div class="justify-self-center">
          <OutlineButton :label="thanksText.again" size="sm" variant="accent" @click="reset" />
        </div>
      </div>

      <OrderForm
        v-else
        :labels="labels"
        :service-options="services"
        :menu-options="menuOptions"
        :custom-menu-trigger="customOption"
        @submit="onSubmit"
      />
    </div>
  </section>
</template>
