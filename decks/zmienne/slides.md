---
theme: default
title: "Zmienne i input() — Python dla początkujących, lekcja 2"
colorSchema: dark
canvasWidth: 1120
transition: slide-left
highlighter: shiki
fonts:
  sans: Inter
  mono: JetBrains Mono
class: slide-bg-grid flex flex-col items-center justify-center text-center
---

<div class="mb-5 p-3.5 rounded-2xl ide-card mx-auto w-fit shadow-[0_0_30px_rgba(139,92,246,0.2)]">
  <svg class="w-14 h-14" viewBox="0 0 110 110" fill="none">
    <rect x="18" y="26" width="74" height="58" rx="10" stroke="#a78bfa" stroke-width="5" />
    <path d="M18 44h74" stroke="#a78bfa" stroke-width="5" />
    <circle cx="34" cy="35" r="4" fill="#38bdf8" />
    <path d="M40 62l10 10 20-20" stroke="#4ade80" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
</div>

<div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#a78bfa]/15 text-[#a78bfa] border border-[#a78bfa]/30 mb-5">
  Lekcja 2 • Zmienne i input()
</div>

<h1 class="!text-5xl font-extrabold tracking-tight text-white mb-4">
  Zmienne i <span class="text-[#a78bfa]">input()</span> —<br />pamiętanie i pytanie
</h1>

<p class="text-lg text-[#8b949e] max-w-2xl mb-7">
  Program, który pamięta: cztery typy danych, pytanie gracza o dane
  i f-string, który skleja to w jedno zdanie.
</p>

<div class="flex flex-wrap items-center justify-center gap-2 text-xs font-mono">
  <span class="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[#a78bfa]">Zmienne</span>
  <span class="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[#38bdf8]">int · float · str · bool</span>
  <span class="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[#facc15]">input()</span>
  <span class="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[#4ade80]">f-string</span>
  <span class="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[#fb7185]">Quiz</span>
</div>

<!-- Notatka: Przypomnij lekcję 1 (print, komentarze). Zapowiedz: dziś program ZAPAMIĘTUJE i PYTA. Plan: zmienna -> 4 typy -> input -> f-string -> quiz -> zadanie. -->

---

<span class="eyebrow text-[#a78bfa]">POJĘCIE KLUCZOWE</span>

# Czym jest zmienna?

<div class="grid grid-cols-12 gap-4 my-4">
  <div class="col-span-7 ide-card p-4 text-sm leading-relaxed">
    Zmienna to <strong class="text-[#a78bfa]">etykietowane pudełko</strong> — wkładasz wartość
    i podpinasz pod nią nazwę, którą program pamięta do końca działania.
    Znak <code class="font-mono text-[#facc15]">=</code> to <strong>przypisanie</strong>:
    po lewej nazwa, po prawej wartość.
  </div>
  <div class="col-span-5 rounded-xl p-4 bg-[#fb7185]/10 border border-[#fb7185]/30 text-sm">
    <div class="text-[11px] font-mono uppercase text-[#fb7185] mb-1">Nie myl z matematyką</div>
    <code class="font-mono">poziom = 5</code> oznacza „weź 5 i schowaj w pudełku
    <em>poziom</em>”, a nie „poziom równa się 5”.
  </div>
</div>

```python
poziom = 5
imie = "Gepard"
print(imie)   # Gepard
```

<!-- Notatka: Metafora pudełka z etykietą. Podkreśl: = to przypisanie, nie równanie. Uruchom na żywo i zmień wartość — print pokaże nową. -->

---

<span class="eyebrow text-[#38bdf8]">Dobre praktyki</span>

# Jak nazywać zmienne?

<div class="grid grid-cols-12 gap-4 my-3">
  <div class="col-span-6 ide-card p-4 text-sm">
    <div class="text-[11px] font-mono uppercase text-[#4ade80] mb-1.5">✅ Tak</div>
    <div class="font-mono text-[13px] leading-relaxed">
      poziom_gracza<br />
      szansa_na_kryta<br />
      milion = 1_000_000
    </div>
  </div>
  <div class="col-span-6 rounded-xl p-4 border border-[#fb7185]/30 bg-[#fb7185]/10 text-sm">
    <div class="text-[11px] font-mono uppercase text-[#fb7185] mb-1.5">❌ Nie</div>
    <div class="font-mono text-[13px] leading-relaxed">
      PoziomGracza <span class="opacity-70">(camelCase nie dla Pythona)</span><br />
      2gracz <span class="opacity-70">(nie zaczynamy cyfrą)</span><br />
      moja zmienna <span class="opacity-70">(spacja w nazwie!)</span>
    </div>
  </div>
</div>

<div v-click class="mt-4 p-3.5 rounded-xl ide-card text-sm">
  Standard Pythona to <span v-mark.underline.violet><strong>snake_case</strong></span> — słowa oddzielone podkreślnikami.
  A bardzo duża liczba zapisana <span v-mark.circle.cyan>z podkreślnikami co trzy cyfry</span>:
  <code class="font-mono text-[#facc15]">milion = 1_000_000</code> — Python czyta ją jak <code class="font-mono">1000000</code>,
  a człowiek widzi od razu, że to milion.
</div>

<!-- Notatka: snake_case jako standard PEP8. Podkreślniki w liczbach = tylko czytelność, wartość się nie zmienia. Zapytaj: ile to 1_000_000? -->

---

<span class="eyebrow text-[#38bdf8]">CZTERE POSTACIE</span>

# Typy danych — poznajemy bez pośpiechu

<div class="grid grid-cols-2 gap-4 mt-4">

<div class="ide-card p-4">
  <div class="flex items-center justify-between mb-1.5">
    <span class="font-mono text-sm font-bold text-[#38bdf8]">int</span>
    <span class="text-[10px] font-mono text-[#8b949e]">całkowita</span>
  </div>
  <div class="font-mono text-[13px] mb-1.5">poziom = <span class="text-[#facc15]">5</span><br />wiek = <span class="text-[#facc15]">16</span></div>
  <p class="text-xs text-[#8b949e]">Liczby całkowite: poziom gracza, wiek, ilość złota.</p>
</div>

<div class="ide-card p-4">
  <div class="flex items-center justify-between mb-1.5">
    <span class="font-mono text-sm font-bold text-[#4ade80]">float</span>
    <span class="text-[10px] font-mono text-[#8b949e]">z kropką</span>
  </div>
  <div class="font-mono text-[13px] mb-1.5">pi = <span class="text-[#facc15]">3.14159</span><br />szansa_na_kryta = <span class="text-[#facc15]">0.15</span></div>
  <p class="text-xs text-[#8b949e]">Liczby z kropką dziesiętną: pi, szansa na krytyczne trafienie.</p>
</div>

<div class="ide-card p-4">
  <div class="flex items-center justify-between mb-1.5">
    <span class="font-mono text-sm font-bold text-[#facc15]">str</span>
    <span class="text-[10px] font-mono text-[#8b949e]">tekst</span>
  </div>
  <div class="font-mono text-[13px] mb-1.5">imie = <span class="text-[#4ade80]">"Gepard"</span><br />haslo = <span class="text-[#4ade80]">"tajne123"</span></div>
  <p class="text-xs text-[#8b949e]">Tekst w cudzysłowach: imię, hasło — nawet „123" w cudzysłowach to tekst!</p>
</div>

<div class="ide-card p-4">
  <div class="flex items-center justify-between mb-1.5">
    <span class="font-mono text-sm font-bold text-[#fb7185]">bool</span>
    <span class="text-[10px] font-mono text-[#8b949e]">prawda / fałsz</span>
  </div>
  <div class="font-mono text-[13px] mb-1.5">czy_dorosly = <span class="text-[#fb7185]">True</span><br />czy_zyje = <span class="text-[#fb7185]">True</span></div>
  <p class="text-xs text-[#8b949e]">Tylko True lub False — z wielkiej litery: czy dorosły, czy postać żyje.</p>
</div>

</div>

<div class="mt-3 text-xs text-[#8b949e]">
  Dziś tylko <em>poznajemy</em> te typy — operacje na nich (dodawanie, porównywanie) dopiero na kolejnych lekcjach.
</div>

<!-- Notatka: Cztery karty = cztery typy. Rzeczywiste przykłady z gier. Podkreśl: True/False wielką literą; tekst zawsze w cudzysłowach; kropka (nie przecinek!) w float. Operacje na typach - lekcja 3. -->

---

<span class="eyebrow text-[#facc15]">PYTANIE GRACZA</span>

# `input()` — program, który zadaje pytania

<div class="mt-3">

```python
imie = input("Jak masz na imię? ")
print(f"Witaj, {imie}!")
```

</div>

<div v-click class="mt-4 p-4 rounded-xl border-2 border-[#fb7185]/50 bg-[#fb7185]/10">
  <div class="flex items-start gap-3">
    <span class="text-2xl">⚠️</span>
    <div class="text-sm leading-relaxed">
      <strong class="text-[#fb7185]">Największa pułapka dzisiejszej lekcji:</strong>
      <code class="font-mono">input()</code> <strong>ZAWSZE</strong> zwraca tekst (str) —
      nawet jeśli gracz wpisze liczbę! Po pytaniu o wiek w zmiennej siedzi
      <code class="font-mono">"16"</code>, a nie <code class="font-mono">16</code>.
      Zamianą zajmiemy się na lekcji 3.
    </div>
  </div>
</div>

<div v-click class="mt-3 p-3.5 rounded-xl ide-card text-sm">
  Tekst wpisywany przez gracza ląduje w zmiennej — i od tej chwili program
  <span v-mark.underline.yellow>działa inaczej dla każdej osoby</span>, która go uruchomi.
</div>

<!-- Notatka: Pokaż na żywo: wpisz swoje imię, potem liczbę. Zapytaj: jakim typem jest to, co wpisał gracz? (str!) Konwersja typów = lekcja 3, dziś tylko pamiętamy ostrzeżenie. -->

---

<span class="eyebrow text-[#4ade80]">SKLEJANIE TEKSTU</span>

# f-string — zdanie szyte na miarę

<div class="mt-3">

```python
imie = "Gepard"
miasto = "Kraków"
print(f"Witaj, {imie} z {miasto}!")
# Witaj, Gepard z Kraków!
```

</div>

<div v-click class="mt-4 grid grid-cols-3 gap-3 text-sm">
  <div class="ide-card p-3.5">
    <div class="font-mono text-[#facc15] font-bold mb-1">f przed cudzysłowem</div>
    <p class="text-xs text-[#8b949e]">Bez „f" klamry { } są zwykłym tekstem.</p>
  </div>
  <div class="ide-card p-3.5">
    <div class="font-mono text-[#4ade80] font-bold mb-1">{ nazwa }</div>
    <p class="text-xs text-[#8b949e]">W klamry wstawiasz zmienną — Python podstawia jej wartość.</p>
  </div>
  <div class="ide-card p-3.5">
    <div class="font-mono text-[#38bdf8] font-bold mb-1">czytaj się samo</div>
    <p class="text-xs text-[#8b949e]">Zdanie widać od razu — bez sklejania kawałków przecinkami.</p>
  </div>
</div>

<div v-click class="mt-3 p-3 rounded-xl ide-card text-sm">
  Ćwiczenie: zmień program tak, żeby witał gracza imieniem <em>i</em> mówił jego poziom:
  <code class="font-mono text-[#4ade80]">print(f"{imie} startuje na poziomie {poziom}!")</code>
</div>

<!-- Notatka: f-string to skrót od formatted string. Pokaż na żywo co się stanie po usunięciu litery f (klamry zostaną tekstem). Ćwiczenie z poziomem zrobi część sali na głos. -->

---

<script setup lang="ts">
import PythonQuiz from './components/PythonQuiz.vue'
import { lesson2Quiz } from './data/lesson02'
</script>

<span class="eyebrow text-[#fb7185]">SPRAWDŹ SIĘ</span>

# Quiz: jakim typem jest ta zmienna?

<PythonQuiz :questions="lesson2Quiz" />

<!-- Notatka: 5 pytań, ostatnie to pułapka z input() (zawsze str). Po każdym pytaniu jedno zdanie podsumowania. -->

---

<span class="eyebrow text-[#4ade80]">ZADANIE NA KONIEC</span>

# Przywitanie gracza 🎯

<div class="grid grid-cols-12 gap-5 mt-3">
  <div class="col-span-7">

```python
imie = input("Jak masz na imię? ")
miasto = input("Skąd grasz? ")
print(f"Witaj w grze, {imie} z {miasto}!")
print("Powodzenia — gra zaczyna się teraz!")
```

  </div>
  <div class="col-span-5 rounded-xl p-4 bg-[#4ade80]/10 border border-[#4ade80]/30 text-sm">
    <div class="text-[11px] font-mono uppercase text-[#4ade80] mb-2">Wymagania</div>
    <div class="space-y-1.5">
      <div>✅ dwa razy <code>input()</code> z pytaniem</div>
      <div>✅ obie odpowiedzi trafiają do zmiennych</div>
      <div>✅ powitanie przez <code>f"..."</code> z klamrami</div>
      <div>✅ zdanie zależne od tego, co wpisał gracz</div>
    </div>
  </div>
</div>

<div v-click class="mt-4 p-4 rounded-xl border-2 border-[#facc15]/40 bg-[#facc15]/10 text-sm">
  <strong class="text-[#facc15]">🏆 Bonus dla szybkich:</strong> generator nazwy drużyny!
  Program pyta o <em>ulubione zwierzę</em> i <em>miasto</em>, po czym wypisuje
  <code class="font-mono">Twoja nazwa drużyny to: Gepard Kraków</code> —
  ten sam przepis, inna przygoda.
</div>

<!-- Notatka: Zadanie na żywo lub domowe. Bonus = zaczęty we wczesnym szkicu pomysł na generator klubu; wróci rozbudowany po lekcji o operacjach. Kto skończy — niech pokaże wyjście programu. -->

---

<span class="eyebrow text-[#38bdf8]">PODSUMOWANIE</span>

# Co dziś zapamiętaliśmy?

<div class="grid grid-cols-2 gap-4 mt-5">
  <div class="ide-card p-4">
    <div class="text-xs font-mono text-[#a78bfa] mb-1">01 • Zmienne</div>
    <p class="text-sm leading-relaxed">Pudełko z etykietą: <code>poziom = 5</code>. Nazwy w stylu <code>snake_case</code>, a <code>1_000_000</code> to czytelny milion.</p>
  </div>
  <div class="ide-card p-4">
    <div class="text-xs font-mono text-[#38bdf8] mb-1">02 • Typy</div>
    <p class="text-sm leading-relaxed"><code>int</code> (poziom), <code>float</code> (szansa na kryta), <code>str</code> (imię, hasło), <code>bool</code> (czy dorosły, czy żyje).</p>
  </div>
  <div class="ide-card p-4">
    <div class="text-xs font-mono text-[#facc15] mb-1">03 • input()</div>
    <p class="text-sm leading-relaxed">Pyta gracza i… zawsze daje <code>str</code>. Tekst <code>"25"</code> to nie liczba — naprawimy to na lekcji 3.</p>
  </div>
  <div class="ide-card p-4">
    <div class="text-xs font-mono text-[#4ade80] mb-1">04 • f-string</div>
    <p class="text-sm leading-relaxed"><code>f"Witaj, {imie}!"</code> — klamry podstawiają zmienne wprost do zdania.</p>
  </div>
</div>

<div v-click class="mt-4 p-3.5 rounded-xl ide-card text-sm">
  <strong class="text-[#a78bfa]">Lekcja 3:</strong> operacje na typach i konwersje — wtedy
  <code class="font-mono">"25"</code> w końcu stanie się liczbą i będziemy mogli liczyć punkty gracza. 📈
</div>

<!-- Notatka: 4 karty = streszczenie. Zapowiedz lekcję 3 (operacje i konwersje typów) i przypomnij o zadaniu "Przywitanie gracza". -->
