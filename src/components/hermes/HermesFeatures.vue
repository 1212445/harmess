<script setup lang="ts">
import { FEATURES } from './data'
</script>

<template>
  <section
    id="features"
    aria-label="Features"
    data-nav-surface="light"
    class="landing-features bg-[var(--hermes-paper)] text-[var(--hw-teams-ink)]"
  >
    <div class="hw-container">
      <div class="flex items-center gap-3">
        <h2 class="hw-display text-[clamp(44px,5.6vw,80px)]">Features</h2>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6L12 0z" />
        </svg>
      </div>

      <div class="landing-feature-grid">
        <article v-for="feature in FEATURES" :key="feature.meta" class="landing-feature">
          <div class="landing-feature-heading">
            <p class="cap-info">{{ feature.meta }}</p>
            <h3 class="hw-display text-[clamp(2rem,3.6vw,48px)]">{{ feature.title }}</h3>
          </div>
          <p class="landing-feature-description cap-body normal-case">{{ feature.desc }}</p>
          <div class="landing-feature-art" :class="`landing-feature-art--${feature.slug}`">
            <figure
              class="hw-teams-plate bg-[var(--hermes-primary)] relative h-[var(--hw-teams-plate-h)] w-full overflow-clip rounded-t-md"
            >
              <div class="hw-noise absolute inset-0">
                <img
                  :src="feature.img"
                  alt=""
                  aria-hidden="true"
                  class="hw-parallax absolute object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </figure>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
