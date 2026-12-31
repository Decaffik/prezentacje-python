---
theme: default
title: "Python dla początkujących: Pierwsze kroki"
colorSchema: dark
canvasWidth: 1120
transition: slide-left
highlighter: shiki
fonts:
  sans: Inter
  mono: JetBrains Mono
class: slide-bg-grid flex flex-col items-center justify-center text-center
---

<div class="mb-5 p-3.5 rounded-2xl ide-card mx-auto w-fit shadow-[0_0_30px_rgba(56,189,248,0.18)]">
  <svg class="w-14 h-14" viewBox="0 0 110 110" fill="none">
    <path d="M54.6 10c-22.4 0-21 9.7-21 9.7v10h21.4v3H25.2S10 31 10 53.5c0 22.4 13.3 21.6 13.3 21.6h8v-10.4s-.4-13.3 13.1-13.3h22.5s12.7.2 12.7-12.3V22.3S81.5 10 54.6 10zm-11.8 7.1a3.8 3.8 0 110 7.6 3.8 3.8 0 010-7.6z" fill="#38bdf8"/>
    <path d="M55.4 100c22.4 0 21-9.7 21-9.7v-10H55v-3h29.8S100 79 100 56.5c0-22.4-13.3-21.6-13.3-21.6h-8v10.4s.4 13.3-13.1 13.3H43.1s-12.7-.2-12.7 12.3v16.8S28.5 100 55.4 100zm11.8-7.1a3.8 3.8 0 110-7.6 3.8 3.8 0 010 7.6z" fill="#facc15"/>
  </svg>
</div>

<div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#8b5cf6]/15 text-[#8b5cf6] border border-[#8b5cf6]/30 mb-5">
  Lekcja 1 • Hello, World!
</div>

<h1 class="!text-5xl font-extrabold tracking-tight text-white mb-4">
  Python dla <span class="text-[#38bdf8]">początkujących</span>
</h1>

<p class="text-lg text-[#8b949e] max-w-2xl mb-7">
  Pierwsze kroki: od pomysłu na język do Twojego pierwszego programu, komentarzy i żywego laboratorium kodu.
</p>

<div class="flex flex-wrap items-center justify-center gap-2 text-xs font-mono">
  <span class="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[#38bdf8]">Historia</span>
  <span class="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[#8b5cf6]">Zastosowania</span>
  <span class="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[#4ade80]">Hello, World!</span>
  <span class="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[#facc15]">Lab na żywo</span>
  <span class="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[#fb7185]">Quiz</span>
</div>

<!-- Notatka: Powitanie; pytanie kto programował wcześniej. Plan: historia -> zastosowania -> Hello World -> lab -> quiz. ~45 min. -->

---

<script setup lang="ts">
import { lesson1Features } from './data/lesson01'
</script>

<span class="eyebrow text-[#38bdf8]">WPROWADZENIE</span>

# Czym jest Python i kto go stworzył?

<div class="grid grid-cols-12 gap-4 my-4">
  <div class="col-span-8 ide-card p-4 text-sm leading-relaxed">
    Python to język ogólnego przeznaczenia o składni bliskiej angielskiemu. Stworzył go
    <strong class="text-[#38bdf8]">Guido van Rossum</strong> — pierwsza publiczna wersja ukazała się w
    <strong class="text-[#facc15] font-mono">1991</strong> roku.
  </div>
  <div class="col-span-4 rounded-xl p-4 bg-[#8b5cf6]/10 border border-[#8b5cf6]/30 text-sm">
    <div class="text-[11px] font-mono uppercase text-[#8b5cf6] mb-1">Ciekawostka</div>
    Nazwa pochodzi od grupy komediowej <em class="text-[#facc15]">Monty Python's Flying Circus</em>, nie od węża.
  </div>
</div>

<PythonFeatures :items="lesson1Features" />

<!-- Notatka: Guido van Rossum, 1991, nazwa od Monty Pythona. Karty cech omawiaj swobodnie - szczegóły "dynamicznego typowania" wrócą na lekcji 3. -->

---

<script setup lang="ts">
import { lesson1UseCases } from './data/lesson01'
</script>

<span class="eyebrow text-[#8b5cf6]">EKOSYSTEM</span>

# Gdzie wykorzystuje się Pythona?

<div class="mt-5">
  <UseCasesExplorer :items="lesson1UseCases" />

<!-- Notatka: Zapytaj, kogo co ciekawi. Bot na Discorda jest najbliższy uczestnikom - pokaż jego jako przykład. -->
</div>

---

<script setup lang="ts">
import { lesson1Cons, lesson1Pros, lesson1Verdicts } from './data/lesson01'
</script>

<span class="eyebrow text-[#4ade80]">BILANS JĘZYKA</span>

# Zalety i wady Pythona

<ProsConsBoard :pros="lesson1Pros" :cons="lesson1Cons" :verdicts="lesson1Verdicts" />

<!-- Notatka: Uczciwie o wadach (wolniejszy od C++, GIL). Werdykty: odgadnijcie razem przed odsłonięciem odpowiedzi. -->

---

<span class="eyebrow text-[#facc15]">PIERWSZY PROGRAM</span>

# Twój pierwszy program: `Hello, World!`

<div class="mt-4">
  <PrintAnatomy sample-text="Hello, World!" />

<!-- Notatka: Pierwszy program! Czytaj elementy po kolei: nazwa print, nawiasy, cudzysłów, średnik zbędny. -->
</div>

---

<span class="eyebrow text-[#38bdf8]">PIERWSZE KROKI • KLIKAJ KOLEJNO</span>

# Sposoby na `print()` — każde kliknięcie odkrywa kolejny

<div class="mt-2 text-[13px]">

```python
print('Hello world')
```

<div v-click>

```python
print("Welcome in Damian's World!")  # cudzysłowy "ratują" apostrof w Damian's
```

</div>

<div v-click>

```python
print("""3 cudzysłowia
działają w
wielu liniach""")
```

</div>

<div v-click>

```python
print("🐍", "lubi", "teksty", "w", "wielu", "liniach")  # przecinek wstawia spację
```

</div>

<div v-click>

```python
print()  # pusta linia — tak robisz przerwę w konsoli
```

</div>

</div>

<div v-click class="mt-3 p-3 rounded-xl ide-card text-[13px] text-[#e6edf3]">
  W Pythonie nie potrzebujesz średnika <code>;</code> na końcu linii, a wielkość liter ma znaczenie (<code>print</code> ≠ <code>Print</code>).
</div>

<!-- Notatka: Klikaj kolejno. Pytanie do sali: dlaczego tu cudzysłów, a nie apostrof? (apostrof w Damian's). Potrójny cudzysłów = wiele linii. -->

---

<span class="eyebrow text-[#38bdf8]">DOBRE PRAKTYKI</span>

# Komentarze — notatki dla człowieka

<div class="mt-3">
  <CommentsDemo />

<!-- Notatka: # to notatka dla człowieka; zakomentowany kod = "wyłączona" linia. Pokaż na żywo w edytorze. -->
</div>

---

<script setup lang="ts">
import { lesson1LabPresets } from './data/lesson01'
</script>

<span class="eyebrow text-[#4ade80]">LABORATORIUM NA ŻYWO</span>

# Przetestuj `print()` w praktyce!

<div class="mt-2">
  <PythonPrintLab :presets="lesson1LabPresets" />

<!-- Notatka: Każdy odpala Hello World i potem wariant po swojemu. Presety "Zepsuj" pokazują, że błędy są normalne i nic nie psują. -->
</div>

---

<script setup lang="ts">
import { lesson1ErrorRiddles } from './data/lesson01'
</script>

<span class="eyebrow text-[#fb7185]">MINI-ROZGRZEWKA</span>

# Co tu jest nie tak? <span class="text-lg font-normal text-[#8b949e]">(kliknij kartę)</span>

<div class="mt-6">
  <ErrorCards :riddles="lesson1ErrorRiddles" />

<!-- Notatka: Sala zgaduje PRZED kliknięciem karty. Ucz czytania błędów od dołu (traceback). -->
</div>

---

<script setup lang="ts">
import { lesson1Quiz } from './data/lesson01'
</script>

<span class="eyebrow text-[#facc15]">SPRAWDŹ SIĘ</span>

# Quiz końcowy

<PythonQuiz :questions="lesson1Quiz" />

<!-- Notatka: 5 pytań. Po każdym krótkie omówienie czemu taka odpowiedź. -->

---

<script setup lang="ts">
import { lesson1Roadmap } from './data/lesson01'
</script>

<span class="eyebrow text-[#38bdf8]">PODSUMOWANIE</span>

# To dopiero początek — co dalej?

<div class="grid grid-cols-12 gap-5 items-center mt-5">
  <div class="col-span-6 grid grid-cols-2 gap-3">
    <div class="ide-card p-4">
      <div class="text-xs font-mono text-[#38bdf8] mb-1">01 • Charakter</div>
      <p class="text-sm leading-relaxed">Python (1991, Guido van Rossum) jest czytelny i świetny na start.</p>
    </div>
    <div class="ide-card p-4">
      <div class="text-xs font-mono text-[#4ade80] mb-1">02 • Wyjście</div>
      <p class="text-sm leading-relaxed">Funkcja <code>print()</code> wyświetla tekst w konsoli.</p>
    </div>
    <div class="ide-card p-4">
      <div class="text-xs font-mono text-[#facc15] mb-1">03 • Notatki</div>
      <p class="text-sm leading-relaxed">Znak <code>#</code> zaczyna komentarz ignorowany przez interpreter.</p>
    </div>
    <div class="ide-card p-4">
      <div class="text-xs font-mono text-[#fb7185] mb-1">04 • Błędy</div>
      <p class="text-sm leading-relaxed"><code>SyntaxError</code> i <code>NameError</code> uczą szybciej.</p>
    </div>
  </div>

  <div class="col-span-6">
    <NextStepsChecklist :topics="lesson1Roadmap" />
  </div>
</div>

<!-- Notatka: 4 karty to streszczenie lekcji. Zapowiedz lekcję 2: zmienne i input(). -->

---

<span class="eyebrow text-[#4ade80]">ZADANIE NA KONIEC</span>

# Przedstaw się kodem 🎯

<div class="grid grid-cols-12 gap-5 mt-3">
  <div class="col-span-7">

```python
print('Cześć, jestem ...')
print("Ulubione powiedzisko: ...")
print()

print("""Trzy prawdy o mnie:
- ...
- ...
- ...""")
```

  </div>
  <div class="col-span-5 rounded-xl p-4 bg-[#4ade80]/10 border border-[#4ade80]/30 text-sm">
    <div class="text-[11px] font-mono uppercase text-[#4ade80] mb-2">Wymagania</div>
    <div class="space-y-1.5">
      <div>✅ apostrofy <code>'...'</code></div>
      <div>✅ cudzysłowy tam, gdzie w tekście jest apostrof</div>
      <div>✅ potrójny cudzysłów <code>"""..."""</code> dla wielu linii</div>
      <div>✅ pusta linia przez <code>print()</code></div>
    </div>
  </div>
</div>

<!-- Notatka: Zadanie na żywo lub domowe. Kluczowy haczyk: apostrof w tekście wymusza cudzysłów. Opcjonalnie na następnych zajęciach: kto pokaże swój kod. -->
