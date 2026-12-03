<script setup lang="ts">
interface FormLabels {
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
}

interface Props {
  labels: FormLabels
  serviceOptions: string[]
  menuOptions: string[]
  customMenuTrigger: string
}

const props = defineProps<Props>()
const emit = defineEmits<{ submit: [values: Record<string, string>] }>()

const form = reactive({
  name: '',
  phone: '',
  email: '',
  service: props.serviceOptions[0] ?? '',
  guests: '',
  menu: props.menuOptions[0] ?? '',
  customMenu: '',
  notes: '',
})

const isCustomMenu = computed(() => form.menu === props.customMenuTrigger)

watch(isCustomMenu, (val) => {
  if (!val) form.customMenu = ''
})

const submit = () => emit('submit', { ...form })
</script>

<template>
  <form
    class="grid gap-[18px] rounded border border-[var(--color-divider)] bg-white shadow-[var(--shadow-plate-sm)]"
    style="padding: clamp(22px, 3vw, 34px);"
    @submit.prevent="submit"
  >
    <label class="grid gap-1.5 text-[14px] font-semibold">
      <span>{{ labels.name }}</span>
      <input
        v-model="form.name"
        name="name"
        required
        class="min-h-[48px] rounded border border-[var(--color-neutral-400)] bg-white px-4 py-[13px] text-[16px] text-[var(--color-ink)]"
        style="font-family: var(--font-body);"
      />
    </label>

    <div
      class="grid gap-[18px]"
      style="grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr));"
    >
      <label class="grid gap-1.5 text-[14px] font-semibold">
        <span>{{ labels.phone }}</span>
        <input
          v-model="form.phone"
          name="phone"
          type="tel"
          required
          class="min-h-[48px] rounded border border-[var(--color-neutral-400)] bg-white px-4 py-[13px] text-[16px] text-[var(--color-ink)]"
          style="font-family: var(--font-body);"
        />
      </label>
      <label class="grid gap-1.5 text-[14px] font-semibold">
        <span>{{ labels.email }}</span>
        <input
          v-model="form.email"
          name="email"
          type="email"
          required
          class="min-h-[48px] rounded border border-[var(--color-neutral-400)] bg-white px-4 py-[13px] text-[16px] text-[var(--color-ink)]"
          style="font-family: var(--font-body);"
        />
      </label>
    </div>

    <div
      class="grid gap-[18px]"
      style="grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr));"
    >
      <label class="grid gap-1.5 text-[14px] font-semibold">
        <span>{{ labels.service }}</span>
        <select
          v-model="form.service"
          name="service"
          class="min-h-[48px] rounded border border-[var(--color-neutral-400)] bg-white px-4 py-[13px] text-[16px] text-[var(--color-ink)]"
          style="font-family: var(--font-body);"
        >
          <option v-for="option in serviceOptions" :key="option" :value="option">
            {{ option }}
          </option>
        </select>
      </label>
      <label class="grid gap-1.5 text-[14px] font-semibold">
        <span>{{ labels.guests }}</span>
        <input
          v-model="form.guests"
          name="guests"
          type="number"
          min="1"
          class="min-h-[48px] rounded border border-[var(--color-neutral-400)] bg-white px-4 py-[13px] text-[16px] text-[var(--color-ink)]"
          style="font-family: var(--font-body);"
        />
      </label>
    </div>

    <label class="grid gap-1.5 text-[14px] font-semibold">
      <span>{{ labels.menu }}</span>
      <select
        v-model="form.menu"
        name="menu"
        class="min-h-[48px] rounded border border-[var(--color-neutral-400)] bg-white px-4 py-[13px] text-[16px] text-[var(--color-ink)]"
        style="font-family: var(--font-body);"
      >
        <option v-for="option in menuOptions" :key="option" :value="option">
          {{ option }}
        </option>
      </select>
    </label>

    <label v-if="isCustomMenu" class="grid gap-1.5 text-[14px] font-semibold">
      <span>{{ labels.customMenu }}</span>
      <textarea
        v-model="form.customMenu"
        name="customMenu"
        rows="4"
        required
        class="resize-y rounded border border-[var(--color-neutral-400)] bg-white px-4 py-3.5 text-[16px] text-[var(--color-ink)]"
        style="font-family: var(--font-body);"
      />
    </label>

    <label class="grid gap-1.5 text-[14px] font-semibold">
      <span>{{ labels.notes }}</span>
      <textarea
        v-model="form.notes"
        name="notes"
        rows="4"
        class="resize-y rounded border border-[var(--color-neutral-400)] bg-white px-4 py-3.5 text-[16px] text-[var(--color-ink)]"
        style="font-family: var(--font-body);"
      />
    </label>

    <GoldButton :label="labels.submit" type="submit" size="md" :min-height="50" block />
    <p class="m-0 text-[13px] text-[var(--color-neutral-700)]">{{ labels.note }}</p>
  </form>
</template>
