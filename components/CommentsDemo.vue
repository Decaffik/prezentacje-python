<script setup lang="ts">
import { computed, ref } from 'vue'

interface ToggleLine {
  code: string
  output: string
  commented: boolean
}

const props = withDefaults(defineProps<{
  lines?: ToggleLine[]
}>(), {
  lines: () => [
    { code: 'print("Tajna wiadomość")', output: 'Tajna wiadomość', commented: true },
    { code: 'print("Gotowe!")', output: 'Gotowe!', commented: false },
  ],
})

const pythonView = ref(false)
const state = ref<ToggleLine[]>(props.lines.map(l => ({ ...l })))

const consoleOutput = computed(() => [
  'Start programu',
  ...state.value.filter(l => !l.commented).map(l => l.output),
])

function toggle(idx: number) {
  state.value[idx].commented = !state.value[idx].commented
}
</script>

<template>
  <div class="flex flex-col gap-3.5">
    <div class="flex justify-end">
      <div class="inline-flex p-1 rounded-xl ide-card text-xs font-mono">
        <button
            type="button"
            class="px-3 py-1.5 rounded-lg border transition cursor-pointer"
            :class="!pythonView ? 'bg-[#8b5cf6]/25 border-[#8b5cf6] text-white' : 'border-transparent text-[#8b949e] hover:text-white'"
            @click="pythonView = false"
        >Widok programisty</button>
        <button
            type="button"
            class="px-3 py-1.5 rounded-lg border transition cursor-pointer"
            :class="pythonView ? 'bg-[#38bdf8]/20 border-[#38bdf8] text-[#38bdf8]' : 'border-transparent text-[#8b949e] hover:text-white'"
            @click="pythonView = true"
        >Widok Pythona</button>
      </div>
    </div>

    <div class="grid grid-cols-12 gap-5 items-stretch">
      <div class="col-span-7 flex flex-col gap-3">
        <div class="ide-card overflow-hidden">
          <div class="ide-window-bar">
            <span class="text-xs font-mono text-[#8b949e]">komentarze.py</span>
            <span class="text-[11px] font-mono text-[#8b5cf6]">
              {{ pythonView ? 'Python pomija #' : 'widzisz wszystko' }}
            </span>
          </div>
          <div class="p-4 font-mono text-[14px] leading-8 space-y-0.5">
            <div class="flex gap-3 transition-all duration-300" :class="pythonView && 'opacity-10 blur-[1px] line-through'">
              <span class="text-[#8b949e]/40 w-4 select-none">1</span>
              <span class="tok-cmt"># To jest notatka tylko dla ludzi</span>
            </div>
            <div class="flex gap-3">
              <span class="text-[#8b949e]/40 w-4 select-none">2</span>
              <span>
                <span class="tok-fn">print</span>(<span class="tok-str">"Start programu"</span>)
                <span
                    class="tok-cmt ml-2 transition-all duration-300"
                    :class="pythonView && 'opacity-10 blur-[1px] line-through'"
                ># koniec linii</span>
              </span>
            </div>
            <div class="flex gap-3 transition-all duration-300" :class="pythonView && 'opacity-10 blur-[1px] line-through'">
              <span class="text-[#8b949e]/40 w-4 select-none">3</span>
              <span class="tok-cmt"># Kliknij linie poniżej, aby przełączyć #:</span>
            </div>
            <button
                v-for="(line, idx) in state"
                :key="line.output"
                type="button"
                class="w-full text-left flex gap-3 px-1.5 -mx-1.5 rounded-lg hover:bg-white/5 transition cursor-pointer"
                @click="toggle(idx)"
            >
              <span class="text-[#8b949e]/40 w-4 select-none">{{ idx + 4 }}</span>
              <span
                  v-if="line.commented"
                  class="tok-cmt transition-all duration-300"
                  :class="pythonView && 'opacity-10 blur-[1px] line-through'"
              ># {{ line.code }}</span>
              <span v-else class="text-[#e6edf3]">{{ line.code }}</span>
            </button>
          </div>
        </div>

        <div class="p-3 rounded-xl bg-[#facc15]/10 border border-[#facc15]/30 text-[13px] leading-relaxed">
          <strong class="text-[#facc15]">Ważne:</strong> do komentarzy służy <code class="font-mono text-[#facc15]">#</code> (na wiele linii stawiamy go w każdej linii). Potrójne cudzysłowy <code class="font-mono">"""..."""</code> to oficjalnie napisy / docstringi, nie prawdziwe komentarze.
        </div>
      </div>

      <div class="col-span-5 flex flex-col gap-3">
        <div class="ide-terminal p-4 flex-1 flex flex-col">
          <div class="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#8b949e] mb-2 pb-2 border-b border-white/10">
            <span>Wynik w konsoli</span>
            <span class="text-[#4ade80]">na żywo</span>
          </div>
          <div class="flex flex-col gap-1.5 text-[#4ade80] font-semibold text-base">
            <div v-for="out in consoleOutput" :key="out">
              <span class="text-[#8b949e] mr-2">&gt;</span>{{ out }}
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <button
              v-for="(_, idx) in state"
              :key="idx"
              type="button"
              class="px-3 py-2 rounded-xl ide-card hover:bg-[#1a1e2e] text-xs font-mono text-[#e6edf3] cursor-pointer transition"
              @click="toggle(idx)"
          >
            Przełącz linię {{ idx + 4 }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
