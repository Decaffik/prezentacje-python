<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  word: string
  highlight?: number[]
  mark?: 'ok' | 'bad' | null
  pointers?: number[]
  flip?: boolean
}>()

const chars = computed(() => [...props.word])

function arrowLabel(i: number): string {
  const p = props.pointers ?? []
  if (p.length >= 2) {
    if (i === Math.min(...p)) return 'L'
    if (i === Math.max(...p)) return 'P'
  }
  return 'L·P'
}

function isPointed(i: number): boolean {
  return (props.pointers ?? []).includes(i)
}
</script>

<template>
  <div class="letter-row" :class="{ 'row-flip': flip }">
    <div
      v-for="(ch, i) in chars"
      :key="i"
      class="letter-cell"
      :class="{
        'is-hi': highlight?.includes(i),
        'is-ok': mark === 'ok' && highlight?.includes(i),
        'is-bad': mark === 'bad' && highlight?.includes(i),
      }"
    >
      <div class="letter-box">{{ ch }}</div>
      <div class="letter-idx">{{ i }}</div>
      <div class="letter-arrow">
        <template v-if="isPointed(i)">
          <span class="arrow">▲</span>
          <span class="arrow-label">{{ arrowLabel(i) }}</span>
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.letter-row {
  display: flex;
  gap: 8px;
  justify-content: center;
  width: fit-content;
  margin: 0 auto;
}
.row-flip {
  animation: flipIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes flipIn {
  from { transform: rotateY(180deg); opacity: 0; }
  to { transform: rotateY(0deg); opacity: 1; }
}
.letter-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
}
.letter-box {
  width: 54px;
  height: 54px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'JetBrains Mono', monospace;
  font-size: 26px;
  font-weight: 600;
  background: #0d1117;
  border: 1.5px solid rgba(255, 255, 255, 0.16);
  border-radius: 12px;
  color: #e6edf3;
  transition: border-color 0.3s ease, background-color 0.3s ease, color 0.3s ease;
}
.letter-cell.is-hi .letter-box {
  border-color: #a78bfa;
  background-color: rgba(167, 139, 250, 0.16);
}
.letter-cell.is-hi.is-ok .letter-box {
  border-color: #4ade80;
  background-color: rgba(74, 222, 128, 0.16);
  color: #4ade80;
}
.letter-cell.is-hi.is-bad .letter-box {
  border-color: #fb7185;
  background-color: rgba(251, 113, 133, 0.16);
  color: #fb7185;
}
.letter-idx {
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px;
  color: #8b949e;
}
.letter-arrow {
  height: 34px;
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1;
}
.arrow {
  color: #facc15;
  font-size: 15px;
}
.arrow-label {
  color: #facc15;
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  font-weight: 600;
}
</style>
