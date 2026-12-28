<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ProConItem, VerdictItem } from '../data/lesson01'

const props = defineProps<{
  pros: ProConItem[]
  cons: ProConItem[]
  verdicts: VerdictItem[]
}>()

const filter = ref<'all' | 'pros' | 'cons'>('all')
const selected = ref<{ kind: 'pro' | 'con'; item: ProConItem } | null>(null)
const verdictIdx = ref(0)

const activeVerdict = computed(() => props.verdicts[verdictIdx.value])
</script>

<template>
  <div class="flex flex-col gap-3">
    <div class="flex justify-end">
      <div class="inline-flex items-center p-1 rounded-xl ide-card text-xs font-mono">
        <button
            v-for="opt in [
            { id: 'all', label: 'Wszystko' },
            { id: 'pros', label: 'Zalety' },
            { id: 'cons', label: 'Wady' },
          ]"
            :key="opt.id"
            type="button"
            class="px-3 py-1 rounded-lg border transition cursor-pointer"
            :class="filter === opt.id
            ? 'bg-[#8b5cf6]/25 border-[#8b5cf6] text-white'
            : 'border-transparent text-[#8b949e] hover:text-white'"
            @click="filter = opt.id as 'all' | 'pros' | 'cons'"
        >
          {{ opt.label }}
        </button>
      </div>
    </div>

    <div class="grid gap-4" :class="filter === 'all' ? 'grid-cols-2' : 'grid-cols-1'">
      <div v-if="filter !== 'cons'" class="flex flex-col gap-1.5">
        <h3 class="text-xs font-mono font-bold uppercase tracking-wider text-[#4ade80] mb-0.5">✓ Zalety</h3>
        <button
            v-for="item in pros"
            :key="item.label"
            type="button"
            class="text-left px-3.5 py-2 rounded-xl bg-[#131622] border border-white/10 hover:border-[#4ade80]/50 hover:bg-[#4ade80]/10 text-[13px] text-[#e6edf3] transition cursor-pointer"
            @click="selected = { kind: 'pro', item }"
        >
          + {{ item.label }}
        </button>
      </div>

      <div v-if="filter !== 'pros'" class="flex flex-col gap-1.5">
        <h3 class="text-xs font-mono font-bold uppercase tracking-wider text-[#fb7185] mb-0.5">✕ Wady</h3>
        <button
            v-for="item in cons"
            :key="item.label"
            type="button"
            class="text-left px-3.5 py-2 rounded-xl bg-[#131622] border border-white/10 hover:border-[#fb7185]/50 hover:bg-[#fb7185]/10 text-[13px] text-[#e6edf3] transition cursor-pointer"
            @click="selected = { kind: 'con', item }"
        >
          − {{ item.label }}
        </button>
      </div>
    </div>

    <div
        class="px-4 py-2 rounded-xl border text-[13px]"
        :class="!selected
        ? 'bg-white/[0.03] border-white/10 text-[#8b949e]'
        : selected.kind === 'pro'
          ? 'bg-[#4ade80]/10 border-[#4ade80]/35 text-[#4ade80]'
          : 'bg-[#fb7185]/10 border-[#fb7185]/35 text-[#fb7185]'"
    >
      {{ selected ? `${selected.item.label}: ${selected.item.info}` : 'Kliknij dowolną pozycję powyżej, aby zobaczyć krótkie wyjaśnienie.' }}
    </div>

    <div v-if="verdicts.length" class="ide-card p-3.5 flex flex-col gap-2">
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <span class="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#facc15]">
          Czy Python to dobry wybór?
        </span>
        <div class="flex gap-1.5 flex-wrap">
          <button
              v-for="(v, idx) in verdicts"
              :key="v.name"
              type="button"
              class="px-2.5 py-1 rounded-lg text-[11px] font-mono border transition cursor-pointer"
              :class="idx === verdictIdx
              ? 'bg-[#8b5cf6]/25 border-[#8b5cf6] text-white'
              : 'bg-[#0f111a] border-white/10 text-[#8b949e] hover:border-white/30'"
              @click="verdictIdx = idx"
          >
            {{ v.name }}
          </button>
        </div>
      </div>
      <div v-if="activeVerdict" class="flex items-center gap-2.5 text-[13px]">
        <span
            class="px-2 py-0.5 rounded font-mono text-[11px] font-bold"
            :class="activeVerdict.ok ? 'bg-[#4ade80]/20 text-[#4ade80]' : 'bg-[#fb7185]/20 text-[#fb7185]'"
        >
          {{ activeVerdict.ok ? 'TAK' : 'NIE' }}
        </span>
        <span>{{ activeVerdict.msg }}</span>
      </div>
    </div>
  </div>
</template>
