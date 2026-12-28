<script setup lang="ts">
import { computed } from 'vue'
import { useNav } from '@slidev/client'

const { currentPage, total } = useNav()
const progress = computed(() => `${(currentPage.value / total.value) * 100}%`)
</script>

<template>
  <!-- Górny pasek postępu -->
  <div class="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-white/5 z-20">
    <div
        class="h-full bg-gradient-to-r from-[#8b5cf6] via-[#38bdf8] to-[#4ade80] transition-all duration-300"
        :style="{ width: progress }"
    />
  </div>

  <!-- Dolna stopka -->
  <footer
      class="pointer-events-none absolute bottom-2 left-6 right-6 flex items-center justify-between text-[11px] font-mono text-[#8b949e]/60 z-20"
  >
    <span>{{ currentPage }} / {{ total }}</span>
    <span>© Damian Wojcieski</span>
  </footer>
</template>
