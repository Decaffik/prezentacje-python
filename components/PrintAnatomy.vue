<script setup lang="ts">
import { onUnmounted, ref } from 'vue'

type PartKey = 'fn' | 'parens' | 'quotes' | 'text'

const props = withDefaults(defineProps<{
  sampleText?: string
}>(), {
  sampleText: 'Hello, World!',
})

const parts: Record<PartKey, { title: string; color: string; desc: string }> = {
  fn: {
    title: 'print',
    color: 'text-[#38bdf8]',
    desc: 'Wbudowana funkcja Pythona, która wypisuje przekazane dane w konsoli (terminalu).',
  },
  parens: {
    title: '( oraz )',
    color: 'text-[#8b5cf6]',
    desc: 'Nawiasy okrągłe, w których przekazujemy argument do funkcji — bez nich Python 3 zgłosi błąd składni.',
  },
  quotes: {
    title: '"..." lub \'...\'',
    color: 'text-[#facc15]',
    desc: 'Cudzysłowy oznaczają napis (typ str). Pojedyncze apostrofy działają dokładnie tak samo.',
  },
  text: {
    title: props.sampleText,
    color: 'text-[#4ade80]',
    desc: 'Właściwa treść wypisana w konsoli. W Pythonie nie stawiamy średnika ; na końcu linii.',
  },
}

const active = ref<PartKey>('fn')
const consoleOut = ref(props.sampleText)
const status = ref<'gotowy' | 'uruchamianie...' | 'zakończono (0)'>('gotowy')
let timer: ReturnType<typeof setInterval> | null = null

function runPreview() {
  if (timer) clearInterval(timer)
  consoleOut.value = ''
  status.value = 'uruchamianie...'
  let i = 0
  timer = setInterval(() => {
    consoleOut.value += props.sampleText[i++]
    if (i >= props.sampleText.length) {
      if (timer) clearInterval(timer)
      status.value = 'zakończono (0)'
    }
  }, 45)
}

onUnmounted(() => { if (timer) clearInterval(timer) })
</script>

<template>
  <div class="flex flex-col gap-4 max-w-4xl mx-auto w-full">
    <div class="ide-card overflow-hidden">
      <div class="ide-window-bar">
        <div class="flex items-center gap-1.5">
          <span class="dot-r" /><span class="dot-y" /><span class="dot-g" />
        </div>
        <span class="text-xs font-mono text-[#8b949e]">hello.py — kliknij fragment kodu</span>
        <button
            type="button"
            class="px-3 py-1 rounded-lg bg-[#4ade80]/20 hover:bg-[#4ade80]/30 text-[#4ade80] border border-[#4ade80]/40 text-xs font-semibold cursor-pointer transition"
            @click="runPreview"
        >
          ▶ Uruchom podgląd
        </button>
      </div>

      <div class="p-7 flex flex-col items-center gap-5">
        <div class="flex items-center font-mono text-4xl font-bold select-none">
          <button
              type="button"
              class="px-2 py-1 rounded-lg transition cursor-pointer tok-fn border-2"
              :class="active === 'fn' ? 'border-[#38bdf8] bg-[#38bdf8]/10' : 'border-transparent hover:bg-white/5'"
              @click="active = 'fn'"
          >print</button>
          <button
              type="button"
              class="px-1 py-1 rounded-lg transition cursor-pointer text-[#94a3b8] border-2"
              :class="active === 'parens' ? 'border-[#8b5cf6] bg-[#8b5cf6]/10' : 'border-transparent hover:bg-white/5'"
              @click="active = 'parens'"
          >(</button>
          <button
              type="button"
              class="px-0.5 py-1 rounded-lg transition cursor-pointer tok-str border-2"
              :class="active === 'quotes' ? 'border-[#facc15] bg-[#facc15]/10' : 'border-transparent hover:bg-white/5'"
              @click="active = 'quotes'"
          >"</button>
          <button
              type="button"
              class="px-1 py-1 rounded-lg transition cursor-pointer tok-str border-2"
              :class="active === 'text' ? 'border-[#4ade80] bg-[#4ade80]/10' : 'border-transparent hover:bg-white/5'"
              @click="active = 'text'"
          >{{ sampleText }}</button>
          <button
              type="button"
              class="px-0.5 py-1 rounded-lg transition cursor-pointer tok-str border-2"
              :class="active === 'quotes' ? 'border-[#facc15] bg-[#facc15]/10' : 'border-transparent hover:bg-white/5'"
              @click="active = 'quotes'"
          >"</button>
          <button
              type="button"
              class="px-1 py-1 rounded-lg transition cursor-pointer text-[#94a3b8] border-2"
              :class="active === 'parens' ? 'border-[#8b5cf6] bg-[#8b5cf6]/10' : 'border-transparent hover:bg-white/5'"
              @click="active = 'parens'"
          >)</button>
        </div>

        <div class="w-full max-w-2xl p-3.5 rounded-xl bg-[#1a1e2e] border border-white/10 text-center">
          <div class="font-mono font-bold text-sm mb-1" :class="parts[active].color">
            {{ parts[active].title }}
          </div>
          <p class="text-sm text-[#e6edf3]">{{ parts[active].desc }}</p>
        </div>
      </div>
    </div>

    <div class="ide-terminal p-4">
      <div class="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#8b949e] mb-1">
        <span>Wyjście konsoli</span>
        <span :class="status === 'uruchamianie...' ? 'text-[#facc15]' : 'text-[#4ade80]'">{{ status }}</span>
      </div>
      <div class="text-lg font-semibold text-[#4ade80] min-h-[1.8rem]">
        <span class="text-[#8b949e] mr-2">$</span>{{ consoleOut }}
      </div>
    </div>
  </div>
</template>
