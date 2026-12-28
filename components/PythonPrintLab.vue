<script setup lang="ts">
import { computed, ref } from 'vue'
import type { LabPreset } from '../data/lesson01'

const props = withDefaults(defineProps<{
  initialCode?: string
  filename?: string
  presets?: LabPreset[]
}>(), {
  initialCode: 'print("Hello, World!")',
  filename: 'lab_print.py',
  presets: () => [],
})

type PyVal =
    | { type: 'str'; val: string }
    | { type: 'int' | 'float'; val: number }
    | { type: 'bool'; val: boolean }
    | { type: 'none'; val: null }

interface PyErrorShape {
  type: string
  msg: string
  hint: string
  lineNum: number
}

type Token =
    | { kind: 'str'; val: string }
    | { kind: 'int' | 'float'; val: number }
    | { kind: 'op' | '(' | ')'; val: string }
    | { kind: 'id'; val: string }

const code = ref(props.initialCode)
const output = ref('')
const statusText = ref('gotowy')
const statusKind = ref<'ok' | 'err' | 'idle'>('idle')
const hints = ref<string[]>([])
const errHint = ref('')

const lineCount = computed(() => Math.max(1, code.value.split('\n').length))

function pyErr(type: string, msg: string, hint: string, lineNum: number): PyErrorShape {
  return { type, msg, hint, lineNum }
}
const typeName = (v: PyVal) => (v.type === 'none' ? 'NoneType' : v.type)
const isNumLike = (v: PyVal) => v.type === 'int' || v.type === 'float' || v.type === 'bool'
const numVal = (v: PyVal) => (v.type === 'bool' ? (v.val ? 1 : 0) : (v.val as number))
const formatPy = (v: PyVal) => {
  if (v.type === 'str') return v.val
  if (v.type === 'bool') return v.val ? 'True' : 'False'
  if (v.type === 'none') return 'None'
  if (v.type === 'float') return Number.isInteger(v.val) ? v.val.toFixed(1) : String(v.val)
  return String(v.val)
}

function stripCommentSafe(line: string, lineNum: number): string {
  let inQ: string | null = null
  let out = ''
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (inQ) {
      out += ch
      if (ch === '\\' && i + 1 < line.length) out += line[++i]
      else if (ch === inQ) inQ = null
    } else if (ch === '"' || ch === "'") {
      inQ = ch
      out += ch
    } else if (ch === '#') {
      break
    } else {
      out += ch
    }
  }
  if (inQ !== null) {
    throw pyErr(
        'SyntaxError',
        `unterminated string literal (detected at line ${lineNum})`,
        'Brakuje zamykającego cudzysłowu (lub mieszasz " z \'). Zamknij tekst tym samym znakiem.',
        lineNum,
    )
  }
  return out
}

function splitTopLevelArgs(argStr: string): string[] {
  const args: string[] = []
  let cur = ''
  let inQ: string | null = null
  let depth = 0
  for (let i = 0; i < argStr.length; i++) {
    const ch = argStr[i]
    if (inQ) {
      cur += ch
      if (ch === '\\' && i + 1 < argStr.length) cur += argStr[++i]
      else if (ch === inQ) inQ = null
    } else if (ch === '"' || ch === "'") {
      inQ = ch; cur += ch
    } else if (ch === '(') {
      depth++; cur += ch
    } else if (ch === ')') {
      depth--; cur += ch
    } else if (ch === ',' && depth === 0) {
      args.push(cur); cur = ''
    } else {
      cur += ch
    }
  }
  args.push(cur)
  return args
}

function tokenizeExpr(src: string, lineNum: number): Token[] {
  const tokens: Token[] = []
  let i = 0
  while (i < src.length) {
    const ch = src[i]
    if (/\s/.test(ch)) { i++; continue }
    if (ch === '"' || ch === "'") {
      const q = ch; i++
      let str = '', closed = false
      while (i < src.length) {
        const c = src[i++]
        if (c === '\\' && i < src.length) {
          const esc = src[i++]
          str += esc === 'n' ? '\n' : esc === 't' ? '\t' : esc === '\\' ? '\\' : esc === '"' ? '"' : esc === "'" ? "'" : '\\' + esc
        } else if (c === q) { closed = true; break }
        else str += c
      }
      if (!closed) throw pyErr('SyntaxError', `unterminated string literal (detected at line ${lineNum})`, 'Brakuje zamykającego cudzysłowu.', lineNum)
      tokens.push({ kind: 'str', val: str })
      continue
    }
    if (/\d/.test(ch) || (ch === '.' && i + 1 < src.length && /\d/.test(src[i + 1]))) {
      let raw = ''
      while (i < src.length && /[A-Za-z0-9_.]/.test(src[i])) raw += src[i++]
      if (/[A-Za-z_]/.test(raw)) {
        throw pyErr('SyntaxError', 'invalid decimal literal', `Liczba nie może zawierać liter (${raw}). Tekst zapisz w cudzysłowach.`, lineNum)
      }
      const dots = (raw.match(/\./g) || []).length
      if (dots > 1) throw pyErr('SyntaxError', 'invalid syntax', `Ułamek może mieć tylko jedną kropkę (zamiast ${raw}).`, lineNum)
      if (dots === 0 && /^0\d+/.test(raw)) {
        throw pyErr('SyntaxError', 'leading zeros in decimal integer literals are not permitted', `Usuń zero na początku liczby (${raw} → ${parseInt(raw, 10)}).`, lineNum)
      }
      tokens.push({ kind: dots === 1 ? 'float' : 'int', val: Number(raw) })
      continue
    }
    const two = src.slice(i, i + 2)
    if (two === '//' || two === '**') { tokens.push({ kind: 'op', val: two }); i += 2; continue }
    if ('+-*/%()'.includes(ch)) { tokens.push({ kind: ch === '(' || ch === ')' ? ch : 'op', val: ch }); i++; continue }
    if (/[A-Za-z_]/.test(ch)) {
      let id = ''
      while (i < src.length && /[A-Za-z0-9_]/.test(src[i])) id += src[i++]
      tokens.push({ kind: 'id', val: id })
      continue
    }
    throw pyErr('SyntaxError', 'invalid syntax', `Niespodziewany znak „${ch}” w wyrażeniu.`, lineNum)
  }
  return tokens
}

function evalExpr(exprStr: string, lineNum: number): PyVal {
  const tokens = tokenizeExpr(exprStr, lineNum)
  if (!tokens.length) throw pyErr('SyntaxError', 'invalid syntax', 'Brak wyrażenia — usuń zbędny przecinek lub wpisz wartość.', lineNum)
  let pos = 0
  const peek = () => tokens[pos]
  const next = () => tokens[pos++]

  function parseAddSub(): PyVal {
    let left = parseMulDiv()
    while (peek()?.kind === 'op' && (peek().val === '+' || peek().val === '-')) {
      const op = next().val
      const right = parseMulDiv()
      if (op === '+') {
        if (left.type === 'str' && right.type === 'str') left = { type: 'str', val: left.val + right.val }
        else if (isNumLike(left) && isNumLike(right)) {
          left = { type: left.type === 'float' || right.type === 'float' ? 'float' : 'int', val: numVal(left) + numVal(right) }
        } else if (left.type === 'str') {
          throw pyErr('TypeError', `can only concatenate str (not "${typeName(right)}") to str`, 'Nie łącz tekstu z liczbą znakiem +. Użyj przecinka: print("Tekst:", 15) albo str(15).', lineNum)
        } else {
          throw pyErr('TypeError', `unsupported operand type(s) for +: '${typeName(left)}' and '${typeName(right)}'`, 'Nie można dodać tych typów. Użyj przecinka albo str(...).', lineNum)
        }
      } else {
        if (isNumLike(left) && isNumLike(right)) {
          left = { type: left.type === 'float' || right.type === 'float' ? 'float' : 'int', val: numVal(left) - numVal(right) }
        } else {
          throw pyErr('TypeError', `unsupported operand type(s) for -: '${typeName(left)}' and '${typeName(right)}'`, 'Odejmowanie działa tylko na liczbach.', lineNum)
        }
      }
    }
    return left
  }

  function parseMulDiv(): PyVal {
    let left = parseUnary()
    while (peek()?.kind === 'op' && ['*', '/', '//', '%'].includes(peek().val)) {
      const op = next().val
      const right = parseUnary()
      if (op === '*') {
        if (left.type === 'str' && (right.type === 'int' || right.type === 'bool')) {
          const n = numVal(right)
          left = { type: 'str', val: n <= 0 ? '' : left.val.repeat(Math.min(n, 200)) }
        } else if ((left.type === 'int' || left.type === 'bool') && right.type === 'str') {
          const n = numVal(left)
          left = { type: 'str', val: n <= 0 ? '' : right.val.repeat(Math.min(n, 200)) }
        } else if (isNumLike(left) && isNumLike(right)) {
          left = { type: left.type === 'float' || right.type === 'float' ? 'float' : 'int', val: numVal(left) * numVal(right) }
        } else {
          throw pyErr('TypeError', `can't multiply sequence by non-int of type '${typeName(right)}'`, 'Napis można mnożyć tylko przez liczbę całkowitą, np. "ha" * 3.', lineNum)
        }
      } else {
        if (!isNumLike(left) || !isNumLike(right)) {
          throw pyErr('TypeError', `unsupported operand type(s) for ${op}: '${typeName(left)}' and '${typeName(right)}'`, 'Dzielenie i modulo działają tylko na liczbach.', lineNum)
        }
        const a = numVal(left), b = numVal(right)
        if (b === 0) throw pyErr('ZeroDivisionError', op === '/' ? 'division by zero' : 'integer division or modulo by zero', 'Nie można dzielić przez zero!', lineNum)
        if (op === '/') left = { type: 'float', val: a / b }
        else if (op === '//') left = { type: left.type === 'float' || right.type === 'float' ? 'float' : 'int', val: Math.floor(a / b) }
        else left = { type: left.type === 'float' || right.type === 'float' ? 'float' : 'int', val: ((a % b) + b) % b }
      }
    }
    return left
  }

  function parseUnary(): PyVal {
    if (peek()?.kind === 'op' && (peek().val === '+' || peek().val === '-')) {
      const op = next().val
      const operand = parseUnary()
      if (!isNumLike(operand)) throw pyErr('TypeError', `bad operand type for unary ${op}: '${typeName(operand)}'`, `Znak ${op} działa tylko przed liczbą.`, lineNum)
      return { type: operand.type === 'float' ? 'float' : 'int', val: op === '-' ? -numVal(operand) : numVal(operand) }
    }
    return parsePow()
  }

  function parsePow(): PyVal {
    const base = parsePrimary()
    if (peek()?.kind === 'op' && peek().val === '**') {
      next()
      const exp = parseUnary()
      if (!isNumLike(base) || !isNumLike(exp)) throw pyErr('TypeError', `unsupported operand type(s) for **: '${typeName(base)}' and '${typeName(exp)}'`, 'Potęgowanie działa tylko na liczbach.', lineNum)
      const a = numVal(base), b = numVal(exp)
      if (Math.abs(b) > 1000) throw pyErr('OverflowError', 'result too large', 'Zbyt duży wykładnik potęgi.', lineNum)
      return { type: base.type === 'float' || exp.type === 'float' || b < 0 ? 'float' : 'int', val: Math.pow(a, b) }
    }
    return base
  }

  function parsePrimary(): PyVal {
    const tok = peek()
    if (!tok) throw pyErr('SyntaxError', 'invalid syntax', 'Niekompletne wyrażenie.', lineNum)
    if (tok.kind === 'str') { next(); return { type: 'str', val: tok.val } }
    if (tok.kind === 'int' || tok.kind === 'float') { next(); return { type: tok.kind, val: tok.val } }
    if (tok.kind === '(') {
      next()
      const inner = parseAddSub()
      if (peek()?.kind !== ')') throw pyErr('SyntaxError', "'(' was never closed", 'Brakuje nawiasu zamykającego ).', lineNum)
      next()
      return inner
    }
    if (tok.kind === 'id') {
      next()
      if (tok.val === 'True') return { type: 'bool', val: true }
      if (tok.val === 'False') return { type: 'bool', val: false }
      if (tok.val === 'None') return { type: 'none', val: null }
      if (['str', 'int', 'float', 'len'].includes(tok.val) && peek()?.kind === '(') {
        next()
        const arg = parseAddSub()
        if (peek()?.kind !== ')') throw pyErr('SyntaxError', "'(' was never closed", `Brakuje nawiasu zamykającego w ${tok.val}(...).`, lineNum)
        next()
        if (tok.val === 'str') return { type: 'str', val: formatPy(arg) }
        if (tok.val === 'len') {
          if (arg.type !== 'str') throw pyErr('TypeError', `object of type '${typeName(arg)}' has no len()`, 'Tutaj len(...) obsługuje napisy (str).', lineNum)
          return { type: 'int', val: arg.val.length }
        }
        if (tok.val === 'int') {
          if (isNumLike(arg)) return { type: 'int', val: Math.trunc(numVal(arg)) }
          if (arg.type === 'str' && /^\s*-?\d+\s*$/.test(arg.val)) return { type: 'int', val: parseInt(arg.val, 10) }
          throw pyErr('ValueError', `invalid literal for int(): '${formatPy(arg)}'`, 'Tego tekstu nie da się zamienić na liczbę całkowitą.', lineNum)
        }
        if (isNumLike(arg)) return { type: 'float', val: numVal(arg) }
        if (arg.type === 'str' && /^\s*-?\d+(\.\d+)?\s*$/.test(arg.val)) return { type: 'float', val: parseFloat(arg.val) }
        throw pyErr('ValueError', `could not convert string to float: '${formatPy(arg)}'`, 'Tego tekstu nie da się zamienić na ułamek (użyj kropki).', lineNum)
      }
      throw pyErr('NameError', `name '${tok.val}' is not defined`, `Bez cudzysłowów Python szuka zmiennej „${tok.val}”. Tekst zapisz jako "${tok.val}".`, lineNum)
    }
    throw pyErr('SyntaxError', 'invalid syntax', `Niespodziewany element „${tok.val}”.`, lineNum)
  }

  const res = parseAddSub()
  if (pos < tokens.length) throw pyErr('SyntaxError', 'invalid syntax. Perhaps you forgot a comma?', 'Brakuje przecinka lub operatora między wartościami.', lineNum)
  return res
}

function runCode() {
  hints.value = []
  errHint.value = ''
  try {
    const lines = code.value.split('\n')
    const out: string[] = []
    let executed = false

    for (let i = 0; i < lines.length; i++) {
      const lineNum = i + 1
      const clean = stripCommentSafe(lines[i], lineNum)
      if (!clean.trim()) continue
      executed = true
      if (/^[ \t]+/.test(clean)) throw pyErr('IndentationError', 'unexpected indent', 'Usuń spacje na początku linii.', lineNum)
      const trimmed = clean.trim()

      if (trimmed === 'print') {
        out.push('<built-in function print>')
        hints.value.push('Aby wypisać tekst, dodaj nawiasy: print("Hello, World!").')
        continue
      }
      if (/^print\s+(?!\()/.test(trimmed)) {
        throw pyErr('SyntaxError', "Missing parentheses in call to 'print'. Did you mean print(...)?", 'W Pythonie 3 funkcja print wymaga nawiasów okrągłych.', lineNum)
      }
      const m = trimmed.match(/^([A-Za-z_]\w*)\s*\(/)
      if (m && m[1] !== 'print') {
        const typo = ['print', 'prnt', 'pritn', 'pirnt', 'prin'].includes(m[1].toLowerCase())
        throw pyErr(
            'NameError',
            typo ? `name '${m[1]}' is not defined. Did you mean: 'print'?` : `name '${m[1]}' is not defined`,
            typo ? 'Python rozróżnia wielkość liter — wpisz małymi: print(...).' : `Nieznana funkcja „${m[1]}”.`,
            lineNum,
        )
      }
      if (!trimmed.startsWith('print')) throw pyErr('SyntaxError', 'invalid syntax', 'Wpisz wywołanie print(...) lub komentarz #.', lineNum)

      const openIdx = trimmed.indexOf('(')
      if (openIdx === -1 || trimmed.slice(5, openIdx).trim() !== '') throw pyErr('SyntaxError', 'invalid syntax', 'Poprawny zapis to print(...).', lineNum)

      let depth = 0, inQ: string | null = null, closeIdx = -1
      for (let j = openIdx; j < trimmed.length; j++) {
        const ch = trimmed[j]
        if (inQ) {
          if (ch === '\\' && j + 1 < trimmed.length) j++
          else if (ch === inQ) inQ = null
        } else if (ch === '"' || ch === "'") inQ = ch
        else if (ch === '(') depth++
        else if (ch === ')') {
          depth--
          if (depth === 0) { closeIdx = j; break }
        }
      }
      if (closeIdx === -1) throw pyErr('SyntaxError', "'(' was never closed", 'Otwarto nawias (, ale go nie zamknięto.', lineNum)

      const tail = trimmed.slice(closeIdx + 1).trim()
      if (tail === ';') hints.value.push('Średnik ; na końcu linii nie jest w Pythonie potrzebny.')
      else if (tail.startsWith(')')) throw pyErr('SyntaxError', "unmatched ')'", 'Masz o jeden nawias zamykający ) za dużo.', lineNum)
      else if (tail !== '') throw pyErr('SyntaxError', 'invalid syntax', `Nieoczekiwany tekst po nawiasie: „${tail}”.`, lineNum)

      const inside = trimmed.slice(openIdx + 1, closeIdx)
      if (!inside.trim()) { out.push(''); continue }

      if (/^-?\d+,\d+$/.test(inside.trim())) {
        const [a, b] = inside.trim().split(',')
        hints.value.push(`Uwaga: w Pythonie ułamki zapisujemy z kropką (${a}.${b}). Przecinek rozdzielił dwa osobne argumenty!`)
      }

      const rawArgs = splitTopLevelArgs(inside)
      if (rawArgs.length > 1 && !rawArgs[rawArgs.length - 1].trim()) rawArgs.pop()
      out.push(rawArgs.map(a => formatPy(evalExpr(a, lineNum))).join(' '))
    }

    if (!executed) {
      output.value = ''
      hints.value.push('Brak aktywnego kodu (same puste linie lub komentarze #).')
    } else {
      output.value = out.join('\n') || '(puste wyjście)'
    }
    statusKind.value = 'ok'
    statusText.value = 'Kod zakończony (0)'
  } catch (e) {
    const err = e as PyErrorShape
    output.value = `Traceback (most recent call last):\n  File "${props.filename}", line ${err.lineNum}\n${err.type}: ${err.msg}`
    errHint.value = err.hint
    statusKind.value = 'err'
    statusText.value = 'Wystąpił błąd (1)'
  }
}

function loadPreset(presetCode: string) {
  code.value = presetCode
  runCode()
}

function onEditorKeydown(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault()
    runCode()
  }
}

function clearConsole() {
  output.value = ''
  hints.value = []
  errHint.value = ''
  statusKind.value = 'idle'
  statusText.value = 'wyczyszczono'
}

runCode()
</script>

<template>
  <div class="flex flex-col gap-2.5 h-full">
    <div v-if="presets.length" class="flex flex-wrap gap-1.5">
      <button
          v-for="p in presets"
          :key="p.label"
          type="button"
          class="px-2.5 py-1 rounded-lg text-[11px] font-mono border transition cursor-pointer"
          :class="p.ok
          ? 'bg-[#131622] border-white/10 text-[#e6edf3] hover:border-[#38bdf8]/60 hover:text-[#38bdf8]'
          : 'bg-[#fb7185]/5 border-[#fb7185]/30 text-[#fb7185] hover:bg-[#fb7185]/15'"
          @click="loadPreset(p.code)"
      >
        {{ p.label }}
      </button>
    </div>

    <div class="grid grid-cols-12 gap-3.5 flex-1 min-h-[250px]">
      <!-- Edytor -->
      <div class="col-span-7 ide-card overflow-hidden flex flex-col">
        <div class="ide-window-bar">
          <div class="flex items-center gap-2">
            <span class="dot-r" /><span class="dot-y" /><span class="dot-g" />
            <span class="text-xs font-mono text-[#8b949e] ml-1">{{ filename }}</span>
          </div>
          <div class="flex items-center gap-1.5">
            <button type="button" class="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono text-[#8b949e] hover:text-white cursor-pointer" @click="loadPreset(initialCode)">
              Resetuj
            </button>
            <button type="button" class="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono text-[#8b949e] hover:text-white cursor-pointer" @click="clearConsole">
              Wyczyść
            </button>
            <button type="button" class="px-3 py-1 rounded-lg bg-[#4ade80]/20 hover:bg-[#4ade80]/35 border border-[#4ade80]/50 text-[#4ade80] text-xs font-semibold cursor-pointer" @click="runCode">
              ▶ Wykonaj
            </button>
          </div>
        </div>
        <div class="flex flex-1 bg-[#0b0d14] overflow-hidden">
          <div class="w-9 py-3 pr-2 text-right font-mono text-[13px] leading-6 text-[#8b949e]/40 border-r border-white/5 select-none">
            <div v-for="n in lineCount" :key="n">{{ n }}</div>
          </div>
          <textarea
              v-model="code"
              spellcheck="false"
              placeholder='Wpisz np. print("Hello, World!")'
              class="flex-1 p-3 bg-transparent text-[#e6edf3] font-mono text-[13px] leading-6 outline-none resize-none select-text"
              @keydown.stop="onEditorKeydown"
              @keyup.stop
              @keypress.stop
          />
        </div>
      </div>

      <!-- Konsola -->
      <div class="col-span-5 ide-terminal overflow-hidden flex flex-col">
        <div class="ide-window-bar">
          <span class="text-xs font-mono text-[#8b949e]">TERMINAL</span>
          <span
              class="px-2 py-0.5 rounded-full text-[11px] font-mono border"
              :class="statusKind === 'ok'
              ? 'bg-[#4ade80]/15 text-[#4ade80] border-[#4ade80]/30'
              : statusKind === 'err'
                ? 'bg-[#fb7185]/15 text-[#fb7185] border-[#fb7185]/30'
                : 'bg-white/10 text-[#8b949e] border-white/10'"
          >{{ statusText }}</span>
        </div>
        <div class="flex-1 p-3.5 overflow-y-auto flex flex-col gap-3">
          <pre
              class="whitespace-pre-wrap break-words text-[13px] leading-6 m-0"
              :class="statusKind === 'err' ? 'text-[#fb7185]' : 'text-[#4ade80]'"
          >{{ output }}</pre>

          <div
              v-if="errHint"
              class="p-2.5 rounded-xl bg-[#fb7185]/10 border border-[#fb7185]/35 font-sans text-xs text-[#e6edf3] leading-relaxed"
          >
            <strong class="block text-[#fb7185] mb-0.5">Dlaczego? Jak naprawić?</strong>
            {{ errHint }}
          </div>

          <div
              v-if="hints.length"
              class="p-2.5 rounded-xl bg-[#facc15]/10 border border-[#facc15]/35 font-sans text-xs text-[#facc15] leading-relaxed"
          >
            <div v-for="h in hints" :key="h">💡 {{ h }}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="text-[11px] text-[#8b949e] flex justify-between">
      <span>Skrót: <code class="font-mono text-white">Ctrl+Enter</code> — działa lokalnie bez <code class="font-mono">eval()</code></span>
      <span>Obsługa: <code class="font-mono text-[#38bdf8]">print()</code>, <code class="font-mono">#</code>, <code class="font-mono">+ - * / // % **</code>, <code class="font-mono">str()</code>, <code class="font-mono">len()</code></span>
    </div>
  </div>
</template>
