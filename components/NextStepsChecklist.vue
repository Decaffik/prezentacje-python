<script setup lang="ts">
import { ref } from 'vue'
import type { RoadmapTopic } from '../data/lesson01'

defineProps<{ topics: RoadmapTopic[] }>()
const checked = ref<Record<number, boolean>>({})
const active = ref<RoadmapTopic | null>(null)

function toggle(topic: RoadmapTopic, idx: number) {
  checked.value[idx] = !checked.value[idx]
  active.value = topic
}

const checkedCount = () => Object.values(checked.value).filter(Boolean).length
</script>

<template>
  <div class="ide-card p-5 flex flex-col gap-3">
    <div class="flex items-center justify-between">
      <span class="text-xs font-mono uppercase tracking-wider text-[#8b5cf6] font-bold">
        Kolejne lekcje (kliknij temat)
      </span>
      <span class="text-[11px] font-mono text-[#8b949e]">{{ checkedCount() }} / {{ topics.length }}</span>
    </div>

    <div class="flex flex-col gap-2">
      <button
          v-for="(t, idx) in topics"
          :key="t.title"
          type="button"
          class="w-full text-left px-3.5 py-2 rounded-xl border transition cursor-pointer flex items-center justify-between text-[13px]"
          :class="checked[idx]
          ? 'bg-[#4ade80]/15 border-[#4ade80]/45 text-white'
          : 'bg-[#0f111a] border-white/10 text-[#e6edf3] hover:border-[#8b5cf6]/50'"
          @click="toggle(t, idx)"
      >
        <span class="flex items-center gap-2.5">
          <span
              class="w-5 h-5 rounded-md border flex items-center justify-center font-mono text-xs"
              :class="checked[idx] ? 'bg-[#4ade80] text-[#0f111a] border-[#4ade80] font-bold' : 'border-white/25 text-transparent'"
          >✓</span>
          <span>{{ t.title }}</span>
        </span>
        <span class="text-[11px] font-mono text-[#8b949e]">{{ t.lesson }}</span>
      </button>
    </div>

    <div class="p-3 rounded-xl bg-[#090b10] border border-white/10 text-xs text-[#38bdf8] min-h-[2.8rem] flex items-center">
      {{ active ? `${active.title}:${active.desc}` : 'Kliknij dowolny temat powyżej, aby podejrzeć, co da Ci w kolejnych programach.' }}
    </div>
  </div>
</template>
