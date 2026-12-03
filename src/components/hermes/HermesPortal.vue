<script setup lang="ts">
import { ASSET_BASE, PLAN_COLUMNS, PLAN_ROWS } from './data'
</script>

<template>
  <section
    id="portal"
    aria-label="Nous Portal plans"
    data-nav-surface="light"
    class="landing-portal bg-[var(--hermes-paper)] text-[var(--hw-teams-ink)]"
  >
    <div class="hw-container landing-portal-column">
      <div aria-label="Available plans" class="landing-plan-chips">
        <span
          v-for="plan in PLAN_COLUMNS"
          :key="plan"
          class="inline-flex h-[18px] shrink-0 items-center gap-1.5 rounded-r-xs border border-current px-1.5 whitespace-nowrap"
        >
          <span class="hw-mono font-medium uppercase leading-none">{{ plan }}</span>
        </span>
      </div>

      <div class="flex w-full items-start gap-2.5 landing-portal-heading">
        <h2 class="hw-display text-[clamp(44px,5.6vw,80px)]">Nous Portal</h2>
        <span class="mt-0.5 size-6 shrink-0 text-[var(--hermes-primary)]">
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            class="block size-6"
          >
            <path
              d="M6 2h12v2H6zm0 18h12v2H6zM4 4h2v2H4zm5 0h2v2H9zm0 14h2v2H9zm4 0h2v2h-2zM7 6h2v12H7zm8 0h2v12h-2zm-2-2h2v2h-2zm7 0h-2v2h2zM2 6h2v12H2zm20 0h-2v12h2zM4 18h2v2H4zm16 0h-2v2h2z"
            />
            <path d="M3 11h18v2H3z" />
          </svg>
        </span>
        <div class="ml-auto shrink-0 self-start">
          <div class="landing-portal-actions">
            <a
              href="https://portal.nousresearch.com/"
              class="hermes-button bg-[var(--hermes-primary)] text-[var(--hw-fg)] hover:bg-[color-mix(in_srgb,var(--hermes-primary)_85%,black)]"
              >Create an account</a
            >
            <a
              href="https://portal.nousresearch.com/login"
              class="hermes-button bg-transparent text-current underline underline-offset-[0.2em] hover:shadow-[0_1px_0_0_currentColor]"
              >Sign in</a
            >
          </div>
        </div>
      </div>

      <p class="landing-portal-description cap-body normal-case">
        All paid tiers include usage in Hermes Agent, access to 200+ cutting-edge models, built-in tool
        use and one Cloud agent
      </p>

      <div class="landing-portal-art">
        <figure
          class="hw-teams-plate bg-[var(--hermes-primary)] relative h-[var(--hw-teams-plate-h)] w-full overflow-clip rounded-t-md"
        >
          <div class="hw-noise absolute inset-0">
            <img
              :src="ASSET_BASE + 'portal-art.svg'"
              alt=""
              aria-hidden="true"
              class="hw-parallax absolute object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </figure>
      </div>

      <div class="plan-compare mt-2 overflow-x-auto">
        <table class="hpv2-table w-full min-w-[860px] border-collapse text-left">
          <thead>
            <tr>
              <th class="w-[24%] pb-3 pr-4 align-bottom">
                <span class="hw-mono text-[11px] font-medium uppercase tracking-[0.1em]">Feature</span>
              </th>
              <th
                v-for="plan in PLAN_COLUMNS"
                :key="plan"
                class="pb-3 pr-4 align-bottom"
              >
                <span class="flex items-center gap-2">
                  <span class="hw-mono text-[11px] font-medium uppercase tracking-[0.1em]">{{ plan }}</span>
                  <span
                    v-if="plan === 'Plus'"
                    class="inline-flex h-[18px] shrink-0 items-center rounded-r-xs bg-[var(--hermes-primary)] px-1.5 text-[var(--hw-fg)]"
                  >
                    <span class="hw-mono font-medium uppercase leading-none">Popular</span>
                  </span>
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in PLAN_ROWS" :key="row.label" class="align-top">
              <th class="border-t border-[var(--hw-teams-ink)]/25 py-4 pr-4 font-normal">
                <span class="hw-mono block text-[11px] font-medium uppercase tracking-[0.1em]">{{
                  row.label.split('\n')[0]
                }}</span>
                <span
                  v-if="row.label.includes('\n')"
                  class="cap-body mt-1 block normal-case opacity-70"
                  >{{ row.label.split('\n')[1] }}</span
                >
              </th>
              <td
                v-for="(value, index) in row.values"
                :key="index"
                class="border-t border-[var(--hw-teams-ink)]/25 py-4 pr-4"
              >
                <span class="cap-body normal-case">{{ value }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p class="cap-body">
        <a
          href="https://portal.nousresearch.com/"
          class="hw-mono text-[12px] underline underline-offset-2"
          >Current plans and billing details in Nous Portal</a
        >
      </p>
    </div>
  </section>
</template>
