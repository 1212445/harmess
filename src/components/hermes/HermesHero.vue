<script setup lang="ts">
import { computed, ref } from 'vue'
import { ASSET_BASE } from './data'

const tabs = [
  {
    id: 'macos',
    label: 'macOS',
    command: 'curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash',
  },
  {
    id: 'linux',
    label: 'Linux',
    command: 'curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash',
  },
  {
    id: 'windows',
    label: 'Windows',
    command: 'irm https://hermes-agent.nousresearch.com/install.ps1 | iex',
  },
]

const activeTab = ref('windows')
const copied = ref(false)

const command = computed(
  () => tabs.find((tab) => tab.id === activeTab.value)?.command ?? '',
)

async function copyCommand() {
  try {
    await navigator.clipboard.writeText(command.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 1600)
  } catch {
    /* clipboard unavailable */
  }
}
</script>

<template>
  <section
    aria-label="Hermes Agent"
    data-nav-surface="brand"
    class="landing-hero bg-[var(--hermes-primary)] text-[var(--hw-fg)]"
  >
    <div class="hw-frame landing-hero-grid">
      <div class="landing-hero-copy">
        <h1
          class="landing-hero-title hw-display w-fit text-[clamp(56px,7.6vw,108px)] leading-none"
        >
          <span>The Agent</span>
          <span>That Grows</span>
          <span>With You</span>
        </h1>

        <div class="landing-hero-actions gap-2">
          <a
            href="https://apps.microsoft.com"
            class="hermes-button rounded-r-none bg-[color-mix(in_srgb,var(--hw-fg)_90%,transparent)] text-[var(--hermes-primary)] hover:bg-[var(--hw-fg)]"
          >
            <svg width="14" height="14" viewBox="0 0 23 23" fill="currentColor" aria-hidden="true">
              <path d="M1 1h10v10H1V1zm11 0h10v10H12V1zM1 12h10v10H1V12zm11 0h10v10H12V12z" />
            </svg>
            <span>Get from Microsoft Store</span>
            <span class="hermes-button-hover-border" aria-hidden="true"></span>
          </a>
          <button
            type="button"
            class="hermes-button rounded-l-none bg-[color-mix(in_srgb,var(--hw-fg)_90%,transparent)] text-[var(--hermes-primary)] hover:bg-[var(--hw-fg)]"
            aria-label="More download options"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M7 10l5 5 5-5H7z" />
            </svg>
            <span class="hermes-button-hover-border" aria-hidden="true"></span>
          </button>
          <a
            href="#install"
            class="hermes-button bg-[color-mix(in_srgb,currentColor_20%,transparent)] text-current hover:bg-[color-mix(in_srgb,currentColor_30%,transparent)]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                d="M6.5 18a4.5 4.5 0 0 1-.6-8.96 6 6 0 0 1 11.63-1.2A4.25 4.25 0 0 1 17.5 18h-11z"
              />
            </svg>
            <span>Deploy to the cloud</span>
            <span class="hermes-button-hover-border" aria-hidden="true"></span>
          </a>
        </div>

        <div id="install" class="hw-install-terminal flex w-fit max-w-full flex-col gap-2">
          <p class="cap-info opacity-80">Install via terminal</p>
          <div class="rounded-md bg-[var(--hermes-ink)] p-2">
            <div role="tablist" aria-label="Install platform" class="flex">
              <button
                v-for="tab in tabs"
                :key="tab.id"
                type="button"
                role="tab"
                :aria-selected="activeTab === tab.id"
                class="hw-mono px-3 py-1.5 text-[11px] leading-[16.5px] transition-colors first:rounded-l last:rounded-r"
                :class="
                  activeTab === tab.id
                    ? 'bg-[var(--hermes-primary)] text-[var(--hw-fg)]'
                    : 'bg-white/10 text-[var(--hw-fg)] hover:bg-white/20'
                "
                @click="activeTab = tab.id"
              >
                {{ tab.label }}
              </button>
            </div>
            <div class="mt-1 flex items-center gap-3 px-1 py-2">
              <code
                class="hw-mono min-w-0 flex-1 text-[12px] leading-[18px] text-[var(--hw-fg)]"
                >{{ command }}</code
              >
              <button
                type="button"
                class="shrink-0 p-1 opacity-70 transition-opacity hover:opacity-100"
                :aria-label="copied ? 'Copied' : 'Copy command'"
                @click="copyCommand"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect
                    x="9"
                    y="9"
                    width="11"
                    height="11"
                    rx="2"
                    stroke="currentColor"
                    stroke-width="1.6"
                  />
                  <path
                    d="M5 15V6a2 2 0 0 1 2-2h8"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <figure class="landing-hero-art hw-hero-parallax">
        <img
          :src="ASSET_BASE + 'hero.webp'"
          alt="Hermes Agent"
          width="631"
          height="793"
          class="select-none"
          draggable="false"
        />
      </figure>
    </div>
  </section>
</template>
