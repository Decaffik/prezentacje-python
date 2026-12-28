<script setup lang="ts">
import { computed, ref } from 'vue'
import type { UseCaseItem } from '../data/lesson01'
import { highlightPython } from '../utils/highlightPython'

const props = defineProps<{ items: UseCaseItem[] }>()
const activeIdx = ref(0)
const current = computed(() => props.items[activeIdx.value])
const highlighted = computed(() => highlightPython(current.value?.sample ?? ''))
</script>

<template>
  <div class="grid grid-cols-12 gap-5 items-center">
    <div class="col-span-6 grid grid-cols-2 gap-3">
      <button
          v-for="(item, idx) in items"
          :key="item.name"
          type="button"
          class="p-4 rounded-xl border text-left transition cursor-pointer flex items-center gap-3"
          :class="idx === activeIdx
          ? 'bg-[#38bdf8]/15 border-[#38bdf8] shadow-[0_0_16px_rgba(56,189,248,0.22)]'
          : 'bg-[#131622] border-white/10 hover:border-white/30'"
          @click="activeIdx = idx"
      >
        <span class="text-2xl">{{ item.icon }}</span>
        <span class="text-sm font-bold text-white leading-tight">{{ item.name }}</span>
      </button>
    </div>

    <div v-if="current" class="col-span-6 ide-card p-5 flex flex-col gap-3.5">
      <div class="flex items-center justify-between gap-2">
        <h3 class="text-xl font-bold text-white">{{ current.icon }} {{ current.name }}</h3>
        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#38bdf8]/15 text-[#38bdf8] border border-[#38bdf8]/30">
          {{ current.tag }}
        </span>
      </div>
      <p class="text-sm text-[#e6edf3] leading-relaxed">{{ current.desc }}</p>
      <div>
        <div class="text-[11px] font-mono uppercase tracking-wider text-[#8b949e] mb-0.5">W praktyce</div>
        <p class="text-sm text-[#facc15] font-medium">{{ current.examples }}</p>
      </div>
      <div class="ide-terminal overflow-hidden">
        <div class="ide-window-bar">
          <div class="flex items-center gap-1.5">
            <span class="dot-r" /><span class="dot-y" /><span class="dot-g" />
          </div>
          <span class="text-[11px] font-mono text-[#8b949e]">{{ current.file }}</span>
        </div>
        <pre class="p-3.5 text-[13px] leading-6 overflow-x-auto m-0" v-html="highlighted" />
      </div>
    </div>
  </div>
</template>
