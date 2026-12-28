<script setup lang="ts">
import { ref } from 'vue'
import type { ErrorRiddle } from '../data/lesson01'

defineProps<{ riddles: ErrorRiddle[] }>()
const revealed = ref<Record<number, boolean>>({})
</script>

<template>
  <div class="grid grid-cols-3 gap-4 items-stretch">
    <button
        v-for="(r, idx) in riddles"
        :key="r.code"
        type="button"
        class="text-left p-5 rounded-2xl ide-card transition cursor-pointer flex flex-col justify-between min-h-[245px]"
        :class="revealed[idx]
        ? 'border-2 border-[#fb7185]/60 shadow-[0_0_22px_rgba(251,113,133,0.18)]'
        : 'hover:border-[#fb7185]/50'"
        @click="revealed[idx] = !revealed[idx]"
    >
      <template v-if="!revealed[idx]">
        <div>
          <span class="text-xs font-mono text-[#8b949e] uppercase tracking-wider">Zagadka #{{ idx + 1 }}</span>
          <pre class="mt-4 p-4 rounded-xl bg-[#090b10] border border-white/10 font-mono text-sm text-[#facc15] whitespace-pre-wrap">{{ r.code }}</pre>
        </div>
        <div class="text-xs font-mono text-[#8b5cf6] flex items-center justify-between pt-2 border-t border-white/10">
          <span>Kliknij, by odsłonić</span><span>→</span>
        </div>
      </template>

      <template v-else>
        <div>
          <div class="flex items-center justify-between mb-2">
            <span class="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#fb7185]/20 text-[#fb7185] border border-[#fb7185]/40">
              {{ r.err }}
            </span>
            <span class="text-[11px] font-mono text-[#8b949e]">ukryj ↺</span>
          </div>
          <p class="text-[13px] text-[#e6edf3] leading-relaxed mb-3">{{ r.why }}</p>
          <div class="text-[11px] font-mono text-[#4ade80] mb-1">Poprawna wersja:</div>
          <pre class="p-3 rounded-xl bg-[#090b10] border border-[#4ade80]/40 font-mono text-xs text-[#4ade80] whitespace-pre-wrap">{{ r.fix }}</pre>
        </div>
      </template>
    </button>
  </div>
</template>
