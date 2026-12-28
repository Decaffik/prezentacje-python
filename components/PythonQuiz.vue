<script setup lang="ts">
import { computed, ref } from 'vue'
import type { QuizQuestion } from '../data/lesson01'

const props = defineProps<{ questions: QuizQuestion[] }>()

const idx = ref(0)
const score = ref(0)
const chosen = ref<number | null>(null)
const finished = ref(false)
const history = ref<{ q: string; ok: boolean; correct: string }[]>([])

const current = computed(() => props.questions[idx.value])
const progressPct = computed(() => `${((idx.value + 1) / props.questions.length) * 100}%`)
const summaryMsg = computed(() => {
  if (score.value === props.questions.length) return 'Perfekcyjnie! Świetne podstawy — czas na zmienne i pętle.'
  if (score.value >= Math.ceil(props.questions.length * 0.65)) return 'Bardzo dobry wynik! Jeszcze chwila w laboratorium i będzie 100%.'
  return 'Dobry start! Przejrzyj slajdy i spróbuj ponownie.'
})

function answer(optIdx: number) {
  if (chosen.value !== null || !current.value) return
  chosen.value = optIdx
  const ok = optIdx === current.value.ans
  if (ok) score.value++
  history.value.push({ q: current.value.q, ok, correct: current.value.opts[current.value.ans] })
}

function next() {
  if (idx.value < props.questions.length - 1) {
    idx.value++
    chosen.value = null
  } else {
    finished.value = true
  }
}

function restart() {
  idx.value = 0
  score.value = 0
  chosen.value = null
  finished.value = false
  history.value = []
}
</script>

<template>
  <div class="flex flex-col gap-3 max-w-4xl mx-auto w-full">
    <div v-if="!finished" class="flex flex-col gap-3">
      <div class="flex items-center justify-between text-xs font-mono">
        <span class="text-[#8b949e]">Pytanie {{ idx + 1 }} / {{ questions.length }}</span>
        <span class="px-3 py-1 rounded-full bg-[#8b5cf6]/15 border border-[#8b5cf6]/35 text-[#8b5cf6] font-bold">
          Wynik: {{ score }}
        </span>
      </div>
      <div class="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
        <div class="h-full bg-gradient-to-r from-[#8b5cf6] to-[#38bdf8] transition-all duration-300" :style="{ width: progressPct }" />
      </div>

      <div v-if="current" class="ide-card p-5">
        <h3 class="text-xl font-bold text-white leading-snug">{{ current.q }}</h3>
        <pre v-if="current.code" class="mt-3 p-3 rounded-xl bg-[#090b10] border border-white/10 font-mono text-sm text-[#38bdf8]">{{ current.code }}</pre>
      </div>

      <div v-if="current" class="grid grid-cols-2 gap-3">
        <button
            v-for="(opt, i) in current.opts"
            :key="opt"
            type="button"
            class="text-left p-3.5 rounded-xl border text-sm transition flex items-center gap-3"
            :class="chosen === null
            ? 'bg-[#131622] border-white/10 hover:border-[#8b5cf6]/60 hover:bg-[#1a1e2e] cursor-pointer text-[#e6edf3]'
            : i === current.ans
              ? 'bg-[#4ade80]/20 border-2 border-[#4ade80] text-white'
              : i === chosen
                ? 'bg-[#fb7185]/20 border-2 border-[#fb7185] text-white'
                : 'bg-[#131622] border-white/10 opacity-45 text-[#8b949e]'"
            @click="answer(i)"
        >
          <span class="w-6 h-6 shrink-0 rounded-md bg-white/10 flex items-center justify-center font-mono text-xs text-[#8b5cf6] font-bold">
            {{ 'ABCD'[i] }}
          </span>
          <span>{{ opt }}</span>
        </button>
      </div>

      <div
          v-if="chosen !== null && current"
          class="p-3 rounded-xl border text-sm"
          :class="chosen === current.ans
          ? 'bg-[#4ade80]/15 border-[#4ade80]/40 text-[#4ade80]'
          : 'bg-[#fb7185]/15 border-[#fb7185]/40 text-[#fb7185]'"
      >
        {{ chosen === current.ans ? 'Świetnie! ' : 'Nie tym razem. ' }}{{ current.exp }}
      </div>

      <div class="flex justify-end min-h-[2.4rem]">
        <button
            v-if="chosen !== null"
            type="button"
            class="px-5 py-2 rounded-xl bg-[#8b5cf6] hover:bg-[#6d28d9] text-white font-semibold text-sm cursor-pointer transition"
            @click="next"
        >
          {{ idx === questions.length - 1 ? 'Zobacz wynik →' : 'Następne pytanie →' }}
        </button>
      </div>
    </div>

    <div v-else class="flex flex-col items-center gap-4">
      <div class="text-center">
        <div class="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#38bdf8] via-[#8b5cf6] to-[#4ade80]">
          {{ score }} / {{ questions.length }}
        </div>
        <p class="text-sm text-[#e6edf3] mt-1">{{ summaryMsg }}</p>
      </div>

      <div class="w-full grid grid-cols-2 gap-2.5 max-h-[220px] overflow-y-auto pr-1">
        <div
            v-for="(h, i) in history"
            :key="i"
            class="p-3 rounded-xl ide-card text-xs"
            :class="h.ok ? 'border-[#4ade80]/35' : 'border-[#fb7185]/35'"
        >
          <div class="font-bold mb-0.5" :class="h.ok ? 'text-[#4ade80]' : 'text-[#fb7185]'">
            {{ h.ok ? '✓' : '✕' }} Pytanie {{ i + 1 }}
          </div>
          <div class="text-[#8b949e] truncate">{{ h.q }}</div>
          <div class="text-[#e6edf3] font-mono text-[11px] mt-0.5">Odp.: {{ h.correct }}</div>
        </div>
      </div>

      <button
          type="button"
          class="px-6 py-2.5 rounded-xl bg-[#8b5cf6]/25 hover:bg-[#8b5cf6]/40 border border-[#8b5cf6] text-white font-semibold text-sm cursor-pointer transition"
          @click="restart"
      >
        ↺ Zagraj ponownie
      </button>
    </div>
  </div>
</template>
