---
theme: default
title: "Palindromy — algorytm czy tekst jest palindromem"
colorSchema: dark
canvasWidth: 1120
transition: slide-left
highlighter: shiki
fonts:
  sans: Inter
  mono: JetBrains Mono
class: slide-bg-grid flex flex-col items-center justify-center text-center
---

<div class="mb-5 p-3.5 rounded-2xl ide-card mx-auto w-fit shadow-[0_0_30px_rgba(167,139,250,0.2)]">
  <svg class="w-14 h-14" viewBox="0 0 110 110" fill="none">
<path d="M20 55C20 30 35 20 55 20C75 20 90 30 90 55C90 80 75 90 55 90C35 90 20 80 20 55Z" stroke="#a78bfa" stroke-width="5" stroke-dasharray="14 8" />
<path d="M40 70V40M40 40h12a8 8 0 010 16H40m0 0h14a8 8 0 010 16H40" stroke="#4ade80" stroke-width="4" stroke-linecap="round" />
  </svg>
</div>

<div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#a78bfa]/15 text-[#a78bfa] border border-[#a78bfa]/30 mb-5">
  Lekcja o algorytmach • Palindromy
</div>

<h1 class="!text-5xl font-extrabold tracking-tight text-white mb-4">
  Palindromy —<br /><span class="text-[#a78bfa]">algorytm</span> na palindrom
</h1>

<p class="text-lg text-[#8b949e] max-w-2xl mb-5">
  Jeden problem, cztery rozwiązania. Uczymy się myśleć o algorytmach:
  od pomysłu, przez kontrprzykład, po dwa wskaźniki.
</p>

<div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-mono border mb-5"
 style="border-color: var(--border-subtle, rgba(255,255,255,0.14)); background-color: rgba(0,0,0,0.25); color: var(--text-muted);">
  Wymaga: print · zmienne · typy · warunki · listy · pętle · funkcje
</div>

<div class="flex flex-wrap items-center justify-center gap-2 text-xs font-mono">
  <span class="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[#a78bfa]">Problem</span>
  <span class="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[#38bdf8]">3 podejścia</span>
  <span class="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[#facc15]">Wizualizacje</span>
  <span class="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[#4ade80]">Dwa wskaźniki</span>
</div>

<!-- Notatka: To lekcja-powtórka: palindrom to nośnik do przećwiczenia WSZYSTKIEGO z AKT I-VI (pętle, warunki, funkcje, indeksowanie). Załóż, że sala umie te tematy; przy trudnościach wróć do odpowiednich lekcji. Pytanie na start: kto kojarzy słowo palindrom? Przykłady z sali. -->

---

<script setup lang="ts">
import LetterRow from './components/LetterRow.vue'
</script>

<span class="eyebrow text-[#a78bfa]">PROBLEM</span>

# Co to jest palindrom?

<div class="grid grid-cols-12 gap-4 my-4">
  <div class="col-span-7 ide-card p-4 text-sm leading-relaxed">
Palindrom czyta się <strong class="text-[#a78bfa]">tak samo od przodu i od tyłu</strong>:
<code class="font-mono text-[#4ade80]">KAJAK</code>, <code class="font-mono text-[#4ade80]">ANNA</code>,
<code class="font-mono text-[#4ade80]">OKO</code>.
Ale <code class="font-mono text-[#fb7185]">KONIEC</code> od tyłu to
<code class="font-mono text-[#fb7185]">CENIOK</code> — więc nie.
  </div>
  <div class="col-span-5 rounded-xl p-4 bg-[#facc15]/10 border border-[#facc15]/30 text-sm">
<div class="text-[11px] font-mono uppercase text-[#facc15] mb-1">Twoje zadanie dziś</div>
Napisać funkcję <code class="font-mono">czy_palindrom(slowo)</code>,
która zwróci True albo False dla dowolnego słowa.
  </div>
</div>

<LetterRow word="KAJAK" />

<div class="mt-3 text-center text-xs text-[#8b949e]">
  Każda literka to jeden element napisu — dokładnie tak widzi go Python: <code class="font-mono">slowo[0]</code>, <code class="font-mono">slowo[1]</code>…
</div>

<!-- Notatka: Poproś salę o własne przykłady palindromów. Zwróć uwagę na indeksy pod literkami - to klucz do całej lekcji. Pytanie: jak człowiek sprawdza palindrom? (patrzy na pierwszą i ostatnią literę jednocześnie - to będzie finał!). -->

---

<span class="eyebrow text-[#38bdf8]">PODEJŚCIE 1</span>

# Porównujemy litery po indeksach

<div class="grid grid-cols-12 gap-4 mt-3">
  <div class="col-span-5 space-y-3">
<div class="ide-card p-3.5 text-sm">
  <div class="font-bold text-[#e6edf3] mb-1">Pomysł</div>
  Palindrom czyta się tak samo z obu stron. Idziemy po indeksach <code class="font-mono">i</code>
  i porównujemy <code class="font-mono">slowo[i]</code> z lustrem:
  <code class="font-mono text-[#38bdf8]">slowo[len(slowo) - i - 1]</code>.
  Jeśli wszystkie pary się zgadzają — palindrom.
</div>
<div class="ide-card p-3.5 text-sm">
  <div class="font-bold text-[#e6edf3] mb-1">Haczyk</div>
  Przechodzimy po całym słowie, nawet gdy odpowiedź znamy po pierwszej parze.
</div>
  </div>

  <div class="col-span-7">
<div class="ide-card p-4 text-sm text-[#e6edf3]">

```python {1|2|3|4|5}
def czy_palindrom(slowo: str) -> bool:
    for i in range(len(slowo)):
        if slowo[i] != slowo[len(slowo) - 1 - i]:
            return False
    return True
```

</div>
  </div>
</div>

<div class="mt-3 rounded-xl p-3.5 border border-[#4ade80]/30 bg-[#4ade80]/10 text-sm">
  <strong class="text-[#4ade80]">Zaleta:</strong> nie kopiujemy słowa, więc nie potrzebujemy dodatkowej pamięci.
</div>

<!-- Notatka: Kod podświetla linie klikanie po klikaniu - omów każdą. Formula lustra: len(slowo) - i - 1 - wartości wypisać na tablicy dla i=0,1,2. -->

---

<script setup lang="ts">
import LetterRow from './components/LetterRow.vue'
</script>

<span class="eyebrow text-[#38bdf8]">PODEJŚCIE 1 · KROK PO KROKU</span>

# Słowo KAJAK pod mikroskopem

<div class="space-y-4 mt-2">

<div v-click>
  <LetterRow word="KAJAK" :highlight="[0, 4]" mark="ok" />
  <p class="text-center text-xs mt-1 font-mono text-[#8b949e]">i = 0: slowo[0] = K, lustro = slowo[4] = K → zgadza się ✓</p>
</div>

<div v-click>
  <LetterRow word="KAJAK" :highlight="[1, 3]" mark="ok" />
  <p class="text-center text-xs mt-1 font-mono text-[#8b949e]">i = 1: A == A ✓</p>
</div>

<div v-click>
  <LetterRow word="KAJAK" :highlight="[2]" />
  <p class="text-center text-xs mt-1 font-mono text-[#8b949e]">i = 2: środkowa litera J — lustro to ona sama. Koniec słowa → <span class="text-[#4ade80] font-bold">palindrom!</span></p>
</div>

</div>

<!-- Notatka: Klikaj i śledź pary. Środkowa litera słowa o nieparzystej długości jest porównywana sama ze sobą - zapamiętaj, wróci przy optymalizacji. -->

---

<script setup lang="ts">
import LetterRow from './components/LetterRow.vue'
</script>

<span class="eyebrow text-[#facc15]">PODEJŚCIE 2</span>

# Odwrócona kopia słowa

<div class="grid grid-cols-12 gap-4 mt-3">
  <div class="col-span-5 space-y-3">
<div class="ide-card p-3.5 text-sm">
  <div class="font-bold text-[#e6edf3] mb-1">Pomysł</div>
  Robimy kopię słowa, odwracamy ją i porównujemy z oryginałem.
</div>
<div class="ide-card p-3.5 text-sm">
  <div class="font-bold text-[#e6edf3] mb-1">Koszt</div>
  Tworzymy drugi napis — dwa razy tyle pamięci, i zawsze przeglądamy całe słowo.
</div>
  </div>

  <div class="col-span-7">
<div class="ide-card p-4 text-sm text-[#e6edf3]">

```python {1|2|3}
def czy_palindrom(slowo: str) -> bool:
    odwrocone = "".join(reversed(slowo))
    return odwrocone == slowo
```

</div>
<div v-click class="mt-2 p-2.5 rounded-xl border border-[#38bdf8]/30 bg-[#38bdf8]/10 text-xs font-mono text-[#38bdf8]">
  # skrót na przyszłość: return slowo == slowo[::-1]
</div>
  </div>
</div>

<div class="mt-4">
  <LetterRow word="KONIEC" />
</div>

<div v-click class="mt-3 text-center text-sm text-[#facc15]">↺ a teraz odwracamy…</div>

<div v-click class="mt-3">
  <LetterRow word="CENIOK" flip />
  <p class="text-center text-xs mt-1 font-mono text-[#8b949e]">odwrocone = "CENIOK"</p>
</div>

<div v-click class="mt-3 rounded-xl p-3.5 border border-[#fb7185]/40 bg-[#fb7185]/10 text-sm text-center">
  <code class="font-mono">"CENIOK" == "KONIEC"</code> → <strong class="text-[#fb7185]">NIE</strong> → KONIEC nie jest palindromem
</div>

<!-- Notatka: Flip na słowie CENIOK to moment "wow" - daj mu chwilę. Skrót [::-1] warto zapisać na przyszłość. Zaleta podejścia: krótkie i czytelne, używa join() z lekcji o napisach. -->

---

<span class="eyebrow text-[#4ade80]">SPOKOJNIE</span>

# Na maturze wydajność nie ma znaczenia

<div class="grid grid-cols-3 gap-4 mt-5">
  <div class="ide-card p-5">
<div class="font-bold text-[#e6edf3] mb-1.5">Dane są małe</div>
<p class="text-sm leading-relaxed text-[#8b949e]">
  Tysiąc słów po najwyżej 25 liter policzy każdy z tych sposobów w ułamek sekundy.
</p>
  </div>
  <div class="rounded-xl p-5 border-2 border-[#facc15]/50 bg-[#facc15]/10">
<div class="font-bold text-[#facc15] mb-1.5">A jednak</div>
<p class="text-sm leading-relaxed text-[#e6edf3]">
  Uczymy się dobrych nawyków: pytamy, czy da się szybciej i taniej,
  zanim dane urosną do milionów.
</p>
  </div>
  <div class="ide-card p-5">
<div class="font-bold text-[#e6edf3] mb-1.5">Przy okazji</div>
<p class="text-sm leading-relaxed text-[#8b949e]">
  Gdy prosty kod wystarcza, zostaw prosty. Optymalizuj, gdy masz powód.
</p>
  </div>
</div>

<!-- Notatka: Oddech po dwóch podejściach. Ważny message kulturowy: najpierw działa, potem szybkie. Kto słyszał o asymptotycznej złożoności? O(n) vs O(n) - szczegóły na studiach. -->

---

<script setup lang="ts">
import LetterRow from './components/LetterRow.vue'
</script>

<span class="eyebrow text-[#fb7185]">PODEJŚCIE 3</span>

# Zmiana punktu widzenia

<div class="grid grid-cols-12 gap-4 mt-3">
  <div class="col-span-5 space-y-3">
<div class="ide-card p-3.5 text-sm">
  <div class="font-bold text-[#e6edf3] mb-1">Pytanie</div>
  Co łatwiej sprawdzić: że słowo <em>jest</em> palindromem, czy że nim <em>nie jest</em>?
</div>
<div class="ide-card p-3.5 text-sm">
  <div class="font-bold text-[#e6edf3] mb-1">Odpowiedź</div>
  Wystarczy <strong class="text-[#fb7185]">jedna para różnych liter</strong>.
  Zakładamy więc, że słowo jest palindromem, i szukamy kontrprzykładu.
</div>
<div class="rounded-xl p-3.5 border-2 border-[#facc15]/50 bg-[#facc15]/10 text-sm">
  <div class="font-bold text-[#facc15] mb-1">Dla JANA</div>
  Kończymy po pierwszej parze (J i A). Reszty nie sprawdzamy.
</div>
  </div>

  <div class="col-span-7 space-y-4">
<div class="ide-card p-4 text-sm text-[#e6edf3]">

```python {1|2|3|4|5}
for i in range(len(slowo)):
    if slowo[i] != slowo[len(slowo) - i - 1]:
        return False   # kontrprzykład znaleziony!
return True            # żadnej pary nie znaleziono
```

</div>
<div v-click>
  <LetterRow word="KONIEC" :highlight="[0, 5]" mark="bad" :pointers="[0, 5]" />
  <p class="text-center text-xs mt-1 font-mono text-[#8b949e]">KONIEC: pierwsza para K ≠ C ✗ → wychodzimy natychmiast</p>
</div>
  </div>
</div>

<!-- Notatka: Ta sama pętla co w podejściu 1, ale inna interpretacja i wczesne wyjście. "Szukanie kontrprzykładu" to uniwersalna technika myślenia - przyda się na maturze i w życiu. -->

---

<span class="eyebrow text-[#facc15]">OPTYMALIZACJA</span>

# Wystarczy sprawdzić pół słowa

<div class="grid grid-cols-12 gap-4 mt-3">
  <div class="col-span-6">
<div class="ide-card p-4 text-sm text-[#e6edf3]">

```python {1|2}
# po całej długości
for i in range(len(slowo)):
    ...

# tylko do połowy
for i in range(len(slowo) // 2):
    ...
```

</div>
<table class="mt-3 w-full text-xs font-mono">
  <thead>
    <tr class="text-left text-[#a78bfa]">
      <th class="py-1 pr-3">Słowo</th><th class="py-1 pr-3">Długość</th><th class="py-1">Sprawdzane i</th>
    </tr>
  </thead>
  <tbody class="text-[#e6edf3]">
    <tr><td class="py-1 pr-3">ABBA</td><td class="py-1 pr-3">4</td><td class="py-1">0, 1</td></tr>
    <tr><td class="py-1 pr-3">HAHAJAJAH</td><td class="py-1 pr-3">9</td><td class="py-1">0, 1, 2, 3</td></tr>
  </tbody>
</table>
  </div>

  <div class="col-span-6 space-y-3">
<div class="ide-card p-4 text-sm">
  <div class="font-bold text-[#e6edf3] mb-1">Dlaczego?</div>
  <p class="leading-relaxed text-[#8b949e]">
    Para (i, len − i − 1) powtarza się po przejściu połowy. Środkowa litera słowa
    o nieparzystej długości jest porównywana sama ze sobą.
  </p>
</div>
<div class="rounded-xl p-4 border-2 border-[#facc15]/50 bg-[#facc15]/10 text-sm">
  <div class="font-bold text-[#facc15] mb-1">Uwaga na +1</div>
  <code class="font-mono">range(len(slowo) // 2 + 1)</code> też zadziała,
  ale ostatni obrót jest zbędny: wystarczy <code class="font-mono">len(slowo) // 2</code>.
</div>
  </div>
</div>

<!-- Notatka: Tablicę przejdź słowo po słowie z salą (ABBA: pary 0-3 i 1-2; HAHAJAJAH: 0-8, 1-7, 2-6, 3-5, środek 4). Uwaga na // 2 + 1 - częsty błąd maturalny, omów czemu nie szkodzi. -->

---

<script setup lang="ts">
import LetterRow from './components/LetterRow.vue'
</script>

<span class="eyebrow text-[#4ade80]">NAJLEPSZE Z OBU ŚWIATÓW</span>

# Dwa wskaźniki — zbliżają się co iterację

<div class="space-y-4 mt-2">

<div v-click>
  <LetterRow word="KAJAK" :highlight="[0, 4]" mark="ok" :pointers="[0, 4]" />
  <p class="text-center text-xs mt-1 font-mono text-[#8b949e]">L = 0, P = 4: slowo[L] = K == slowo[P] = K ✓ → L++, P--</p>
</div>

<div v-click>
  <LetterRow word="KAJAK" :highlight="[1, 3]" mark="ok" :pointers="[1, 3]" />
  <p class="text-center text-xs mt-1 font-mono text-[#8b949e]">L = 1, P = 3: A == A ✓ → L++, P--</p>
</div>

<div v-click>
  <LetterRow word="KAJAK" :highlight="[2]" :pointers="[2]" />
  <p class="text-center text-xs mt-1 font-mono text-[#8b949e]">L = 2, P = 2: warunek L &lt; P nie jest już prawdziwy → koniec → <span class="text-[#4ade80] font-bold">palindrom ✓</span></p>
</div>

</div>

<div class="mt-4 grid grid-cols-12 gap-4">
  <div class="col-span-7">
<div class="ide-card p-4 text-sm text-[#e6edf3]">

```python {1|2|3|4|5|6|7}
def czy_palindrom(slowo: str) -> bool:
    lewy, prawy = 0, len(slowo) - 1
    while lewy < prawy:
        if slowo[lewy] != slowo[prawy]:
            return False
        lewy += 1
        prawy -= 1
    return True
```

</div>
  </div>
  <div class="col-span-5">
<div class="rounded-xl p-3.5 border border-[#4ade80]/30 bg-[#4ade80]/10 text-sm h-full">
  <div class="font-bold text-[#4ade80] mb-1">Czym to jest?</div>
  <p class="leading-relaxed text-[#e6edf3]">
    Podejście 1 + wczesne wyjście + tylko pół słowa — wszystko w jednym,
    bez żadnej dodatkowej pamięci. Ta technika wróci przy wielu innych zadaniach!
  </p>
</div>
  </div>
</div>

<!-- Notatka: Finał lekcji. Wskaźniki L i P zbliżają się co klikanie. Zwróć uwagę na warunek while lewy < prawy (nie <=) - dla środkowej litery wystarczy. Dwa wskaźniki toTechnika kluczowa na przyszłość (np. scalanie list). -->

---

<span class="eyebrow text-[#38bdf8]">PORÓWNANIE</span>

# Cztery drogi do tego samego celu

<div class="grid grid-cols-4 gap-3 mt-4 text-sm">

<div class="ide-card p-4">
  <div class="font-mono text-[11px] text-[#38bdf8] mb-1">PODEJŚCIE 1</div>
  <div class="font-serif text-xl font-semibold mb-2">Indeksy</div>
  <p class="text-xs text-[#8b949e] leading-relaxed">Pamięć: O(1)<br />Porównań: zawsze n<br />Czytelne, ale nie wychodzi wcześniej</p>
</div>

<div class="ide-card p-4">
  <div class="font-mono text-[11px] text-[#facc15] mb-1">PODEJŚCIE 2</div>
  <div class="font-serif text-xl font-semibold mb-2">Odwrócona kopia</div>
  <p class="text-xs text-[#8b949e] leading-relaxed">Pamięć: O(n)<br />Operacji: zawsze n<br />Najkrótszy kod</p>
</div>

<div class="ide-card p-4">
  <div class="font-mono text-[11px] text-[#fb7185] mb-1">PODEJŚCIE 3</div>
  <div class="font-serif text-xl font-semibold mb-2">Kontrprzykład + pół</div>
  <p class="text-xs text-[#8b949e] leading-relaxed">Pamięć: O(1)<br />Porównań: ≤ n/2<br />Myślenie o pesymistycznym przypadku</p>
</div>

<div class="rounded-xl p-4 border-2 border-[#4ade80]/50 bg-[#4ade80]/10">
  <div class="font-mono text-[11px] text-[#4ade80] mb-1">FINAŁ</div>
  <div class="font-serif text-xl font-semibold mb-2">Dwa wskaźniki</div>
  <p class="text-xs leading-relaxed text-[#e6edf3]">Pamięć: O(1)<br />Porównań: ≤ n/2<br />Wychodzi przy pierwszej różnicy</p>
</div>

</div>

<div class="mt-4 p-3.5 rounded-xl ide-card text-sm">
  Wszystkie cztery zwracają ten sam wynik. Różnica pojawia się, gdy dane są duże
  albo gdy liczy się pamięć — i wtedy wybieramy świadomie.
</div>

<!-- Notatka: Tabela mentalna do matury: najpierw czytelność, potem optymalizacja. Dwa wskaźniki = technika na kolejne lata (merge sort, sumy par, usunięcie duplikatów). -->

---

<span class="eyebrow text-[#4ade80]">ZADANIE NA KONIEC</span>

# Zdanie też może być palindromem

<div class="grid grid-cols-12 gap-4 mt-3">
  <div class="col-span-7 ide-card p-4 text-sm leading-relaxed">
Słynne zdanie: <code class="font-mono text-[#4ade80]">"Kobyła ma mały bok"</code>.
Twoja funkcja <code class="font-mono">czy_palindrom</code> obecnie odpowie
<strong class="text-[#fb7185]">False</strong> — bo widzi spacje i wielką literę.
  </div>
  <div class="col-span-5 rounded-xl p-4 border border-[#facc15]/30 bg-[#facc15]/10 text-sm">
<div class="text-[11px] font-mono uppercase text-[#facc15] mb-1">Twoje zadanie</div>
Zmodyfikuj program tak, aby ignorował <strong>wielkość liter</strong>
i <strong>spacje</strong> — wtedy zdanie dostanie zasłużone <code class="font-mono text-[#4ade80]">True</code>.
  </div>
</div>

<div v-click class="mt-4 p-3.5 rounded-xl ide-card text-sm">
  <strong class="text-[#38bdf8]">Podpowiedź na deszczowy dzień:</strong>
  sprawdź metody <code class="font-mono text-[#e6edf3]">.lower()</code> i
  <code class="font-mono text-[#e6edf3]">.replace(" ", "")</code> —
  reszta algorytmu zostaje bez zmian.
</div>

<div v-click class="mt-3 text-center text-xs text-[#8b949e]">
  A dla ambitnych: czy <code class="font-mono">"Zażyłe mam stały zażółć kielich mojej玛 małżonki"</code> przejdzie Twój test? 😉
</div>

<!-- Notatka: Zadanie domowe. Rozwiązanie: slowo = slowo.lower().replace(" ", "") przed petlą. Dla ambitnych: pełne zdanie palindromowe (ignorując znaki diakrytyczne i przecinki). -->

