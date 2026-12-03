<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

type Surface = 'brand' | 'light'

const surface = ref<Surface>('brand')
const menuOpen = ref(false)

const leftLinks = [
  { label: 'Nous', href: 'https://nousresearch.com' },
  { label: 'Hermes', href: 'https://hermes-agent.nousresearch.com' },
]

const rightLinks = [
  { label: 'Community', href: '#community' },
  { label: 'Portal', href: 'https://portal.nousresearch.com/' },
]

function updateSurface() {
  const probe = 32
  const sections = document.querySelectorAll<HTMLElement>('[data-nav-surface]')
  let current: Surface = 'brand'
  sections.forEach((el) => {
    const rect = el.getBoundingClientRect()
    if (rect.top <= probe && rect.bottom > probe) {
      current = (el.dataset.navSurface as Surface) ?? 'brand'
    }
  })
  surface.value = current
}

onMounted(() => {
  updateSurface()
  window.addEventListener('scroll', updateSurface, { passive: true })
  window.addEventListener('resize', updateSurface)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateSurface)
  window.removeEventListener('resize', updateSurface)
})
</script>

<template>
  <header
    class="marketing-header sticky top-0 z-[90] transition-colors duration-300"
    :class="
      surface === 'brand'
        ? 'bg-[var(--hermes-bg)] text-[var(--hw-fg)]'
        : 'bg-[var(--hermes-paper)] text-[var(--hw-teams-ink)]'
    "
  >
    <nav
      aria-label="Hermes Agent"
      class="hw-frame flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] md:gap-x-6 pt-10 pb-5"
    >
      <div class="flex min-w-0 flex-1 items-center gap-x-6 max-md:hidden">
        <a
          v-for="link in leftLinks"
          :key="link.label"
          :href="link.href"
          class="hw-mono tracking-normal font-medium text-[length:var(--hw-teams-label)] whitespace-nowrap opacity-80 hover:opacity-100"
          >{{ link.label }}</a
        >
      </div>

      <span
        class="hw-gothic flex shrink-0 flex-col gap-1.5 text-4xl leading-[0.9] font-light tracking-normal normal-case md:min-w-[2.25em] items-center text-center max-md:items-start max-md:text-left"
      >
        <a href="/" class="flex flex-col gap-1.5">
          <span class="block">Hermes</span>
          <span class="block">Agent</span>
        </a>
      </span>

      <div class="flex min-w-0 flex-1 items-center justify-end gap-x-6 max-md:hidden">
        <a
          v-for="link in rightLinks"
          :key="link.label"
          :href="link.href"
          class="hw-mono tracking-normal font-medium text-[length:var(--hw-teams-label)] whitespace-nowrap opacity-80 hover:opacity-100"
          >{{ link.label }}</a
        >
        <a
          href="#install"
          class="hermes-button"
          :class="
            surface === 'brand'
              ? 'bg-[color-mix(in_srgb,var(--hw-fg)_90%,transparent)] text-[var(--hermes-primary)] hover:bg-[var(--hw-fg)]'
              : 'bg-[var(--hermes-primary)] text-[var(--hw-fg)] hover:bg-[color-mix(in_srgb,var(--hermes-primary)_85%,black)]'
          "
          >Install Hermes</a
        >
      </div>

      <button
        type="button"
        class="-mr-2 grid size-11 cursor-pointer place-items-center md:hidden"
        :aria-expanded="menuOpen"
        aria-label="Toggle menu"
        @click="menuOpen = !menuOpen"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M3 6h18M3 12h18M3 18h18"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        </svg>
      </button>
    </nav>

    <div
      class="fixed inset-x-0 top-0 z-[89] flex flex-col gap-6 px-6 py-28 transition-opacity duration-300 md:hidden"
      :class="[
        surface === 'brand' ? 'bg-[var(--hermes-primary)] text-[var(--hw-fg)]' : 'bg-[var(--hermes-paper)] text-[var(--hw-teams-ink)]',
        menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
      ]"
    >
      <a
        v-for="link in [...leftLinks, ...rightLinks]"
        :key="link.label"
        :href="link.href"
        class="hw-mono text-[22px] font-medium tracking-normal normal-case"
        @click="menuOpen = false"
        >{{ link.label }}</a
      >
      <a href="#install" class="hermes-button self-start" @click="menuOpen = false">Install Hermes</a>
    </div>
  </header>
</template>
