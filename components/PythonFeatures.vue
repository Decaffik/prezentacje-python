<script setup lang="ts">
import { computed, ref } from 'vue'
import type { FeatureItem } from '../data/lesson01'
import { highlightPython } from '../utils/highlightPython'

const props = defineProps<{ items: FeatureItem[] }>()
const activeIdx = ref(0)
const current = computed(() => props.items[activeIdx.value])
const highlighted = computed(() => highlightPython(current.value?.sample ?? ''))
</script>

<template>
  <div class="flex flex-col gap-3.5">
    <div class="grid grid-cols-4 gap-3">
      <button
          v-for="(item, idx) in items"
          :key="item.title"
          type="button"
          class="text-left p-3.5 rounded-xl border transition cursor-pointer"
          :class="idx === activeIdx
          ? 'bg-[#8b5cf6]/20 border-[#8b5cf6] shadow-[0_0_16px_rgba(139,92,246,0.28)]'
          : 'bg-[#131622] border-white/10 hover:border-white/30'"
          @click="activeIdx = idx"
      >
        <span class="block text-xs font-mono text-[#38bdf8] mb-1">{{ item.codeLabel }}</span>
        <span class="block text-sm font-bold text-white leading-tight">{{ item.title }}</span>
      </button>
    </div>

    <div v-if="current" class="ide-card p-5 grid grid-cols-12 gap-5 items-center">
      <div class="col-span-7">
        <h3 class="text-xl font-bold text-white mb-1.5">{{ current.title }}</h3>
        <p class="text-sm text-[#8b949e] leading-relaxed">{{ current.desc }}</p>
      </div>
      <div class="col-span-5 ide-terminal overflow-hidden">
        <div class="ide-window-bar">
          <span class="text-[11px] font-mono text-[#8b949e]">przyklad.py</span>
          <span class="text-[11px] font-mono text-[#38bdf8]">python</span>
        </div>
        <pre class="p-3.5 text-[13px] leading-6 overflow-x-auto m-0" v-html="highlighted" />
      </div>
    </div>
  </div>
</template>
