<script setup lang="ts">
import { ASSET_BASE, HERMES_VIDEO } from './data'

const platforms = [
  {
    id: 'mac',
    label: 'MacOS 12+',
    title: 'Mac OS',
    action: 'Download desktop app',
    icon: ASSET_BASE + 'apple.svg',
    links: [] as { text: string; href: string }[],
  },
  {
    id: 'windows',
    label: 'Windows 10/11',
    title: 'Windows',
    action: 'Microsoft Store',
    icon: ASSET_BASE + 'windows.svg',
    links: [
      { text: 'Download .exe instead', href: '#' },
      { text: 'View Store in browser', href: '#' },
    ],
  },
  {
    id: 'linux',
    label: 'Any distro',
    title: 'Linux',
    action: 'Install via terminal',
    icon: ASSET_BASE + 'linux.svg',
    links: [] as { text: string; href: string }[],
  },
]
</script>

<template>
  <section
    id="downloads"
    aria-label="Download Hermes Desktop"
    data-nav-surface="brand"
    class="landing-downloads bg-[var(--hermes-primary)] text-[var(--hw-fg)]"
  >
    <div class="hw-container">
      <figure class="mb-[58px]">
        <video
          class="landing-desktop-video aspect-[1080/680] w-full rounded-md"
          :poster="ASSET_BASE + 'desktop-preview.webp'"
          :src="HERMES_VIDEO"
          autoplay
          loop
          muted
          playsinline
          preload="metadata"
        ></video>
      </figure>

      <div class="landing-download-title">
        <h2 class="hw-display text-[clamp(44px,5.6vw,80px)]">Hermes Desktop App</h2>
        <p class="cap-body normal-case">Available across all computers.</p>
      </div>

      <div class="landing-platforms">
        <article
          v-for="platform in platforms"
          :key="platform.id"
          class="landing-platform"
          :class="`landing-platform--${platform.id}`"
        >
          <img
            :src="ASSET_BASE + 'platform-art.webp'"
            alt=""
            aria-hidden="true"
            class="landing-platform-art select-none"
            draggable="false"
          />

          <div class="landing-platform-copy">
            <p class="cap-info opacity-80">{{ platform.label }}</p>
            <h3 class="hw-display text-[40px]">{{ platform.title }}</h3>
            <a
              href="#"
              class="hermes-button gap-2 bg-[color-mix(in_srgb,currentColor_20%,transparent)] text-current hover:bg-[color-mix(in_srgb,currentColor_30%,transparent)]"
            >
              <img :src="platform.icon" alt="" aria-hidden="true" class="size-[14px]" />
              <span>{{ platform.action }}</span>
              <span class="hermes-button-hover-border" aria-hidden="true"></span>
            </a>
            <a
              v-for="link in platform.links"
              :key="link.text"
              :href="link.href"
              class="hw-mono text-[12px] underline underline-offset-2 opacity-80 hover:opacity-100"
              >{{ link.text }}</a
            >
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
