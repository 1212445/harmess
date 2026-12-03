<script setup lang="ts">
import { ref } from 'vue'
import { FAQS } from './data'

const openIndex = ref<number | null>(null)

function toggle(index: number) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<template>
  <section
    id="faqs"
    data-nav-surface="light"
    class="bg-[var(--hermes-paper)] text-[var(--hw-teams-ink)] py-[60px]"
  >
    <div class="hw-container flex flex-col gap-5">
      <div class="flex w-full items-start gap-2.5">
        <h2 class="hw-display text-[clamp(44px,5.6vw,80px)]">FAQs</h2>
        <span class="mt-0.5 size-6 shrink-0 text-[var(--hermes-primary)]">
          <a
            aria-label="View Docs"
            class="block"
            href="https://hermes-agent.nousresearch.com/docs"
            rel="noopener noreferrer"
            target="_blank"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              class="block size-6"
            >
              <path
                d="M6 4H4v16h2zm10-2H6v2h10zm4 4h-2v14h2zm-2 14H6v2h12zM16 4h2v2h-2zm-4 0h2v6h-2z"
              ></path>
              <path d="M12 8h6v2h-6zm-4 8h8v2H8zm0-4h8v2H8zm0-4h2v2H8z"></path>
            </svg>
          </a>
        </span>
        <div class="ml-auto shrink-0 self-start">
          <a
            href="https://hermes-agent.nousresearch.com/docs"
            rel="noopener noreferrer"
            target="_blank"
            class="hermes-button bg-transparent text-current underline hover:shadow-[0_1px_0_0_currentColor]"
          >
            <span>View Docs</span>
            <span class="hermes-button-hover-border" aria-hidden="true"></span>
          </a>
        </div>
      </div>

      <div style="min-height: 492px">
        <div class="flex flex-col border-b border-dotted border-[var(--hermes-primary)]">
          <div
            v-for="(item, index) in FAQS"
            :key="item.q"
            class="border border-transparent transition-colors duration-150 hover:bg-white/40"
            :data-state="openIndex === index ? 'open' : 'closed'"
          >
            <h3 class="flex">
              <button
                type="button"
                class="group flex min-h-[38px] w-full flex-1 cursor-pointer items-center gap-2 py-5 text-left text-[var(--hermes-primary)] focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-current"
                :aria-expanded="openIndex === index"
                @click="toggle(index)"
              >
                <span
                  class="hw-gothic min-w-0 flex-1 text-[length:var(--hw-teams-faq-q)] leading-[1.4] font-light normal-case underline underline-offset-4"
                  >{{ item.q }}</span
                >
                <svg
                  v-if="openIndex !== index"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  class="block size-3.5 shrink-0"
                >
                  <path d="M13 11h7v2h-7v7h-2v-7H4v-2h7V4h2v7Z"></path>
                </svg>
                <svg
                  v-else
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  class="block size-3.5 shrink-0"
                >
                  <path d="M13 11h7v2h-7v7h-2v-7H4v-2h7V4h2v7Z"></path>
                  <path d="M13 13h-7v-2h7V4h2v7h7v2h-7v7h-2v-7Z" opacity="0"></path>
                </svg>
              </button>
            </h3>
            <div class="faq-answer" :data-open="openIndex === index">
              <div>
                <div class="cap-body max-w-[760px] pb-6 normal-case">
                  {{ item.a }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
