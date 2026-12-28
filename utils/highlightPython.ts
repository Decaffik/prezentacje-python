const KEYWORDS = new Set([
    'if', 'elif', 'else', 'for', 'while', 'in', 'def', 'return',
    'import', 'from', 'as', 'class', 'and', 'or', 'not', 'pass', 'break', 'continue',
])

const BOOL_LITERALS = new Set(['True', 'False', 'None'])

const BUILTINS = new Set([
    'print', 'sorted', 'type', 'len', 'str', 'int', 'float', 'input', 'range',
])

function escapeHtml(text: string): string {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
}

const TOKEN_RE =
    /(#[^\n]*)|((?:b|r|f)?(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'))|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)|(@[A-Za-z_][\w.]*)|(==|!=|<=|>=|\/\/|\*\*|\+=|-=|[+\-*/%=<>])/g

export function highlightPython(code: string): string {
    let result = ''
    let lastIndex = 0

    for (const match of code.matchAll(TOKEN_RE)) {
        const index = match.index ?? 0
        if (index > lastIndex) {
            result += escapeHtml(code.slice(lastIndex, index))
        }

        const [raw, comment, str, num, ident, decorator, op] = match
        if (comment) {
            result += `<span class="tok-cmt">${escapeHtml(comment)}</span>`
        } else if (str) {
            result += `<span class="tok-str">${escapeHtml(str)}</span>`
        } else if (num) {
            result += `<span class="tok-num">${escapeHtml(num)}</span>`
        } else if (decorator) {
            result += `<span class="tok-op">${escapeHtml(decorator)}</span>`
        } else if (op) {
            result += `<span class="tok-op">${escapeHtml(op)}</span>`
        } else if (ident) {
            if (KEYWORDS.has(ident)) {
                result += `<span class="tok-kw">${ident}</span>`
            } else if (BOOL_LITERALS.has(ident)) {
                result += `<span class="tok-bool">${ident}</span>`
            } else if (BUILTINS.has(ident) || code[index + ident.length] === '(') {
                result += `<span class="tok-fn">${ident}</span>`
            } else {
                result += `<span class="tok-var">${ident}</span>`
            }
        } else {
            result += escapeHtml(raw)
        }

        lastIndex = index + raw.length
    }

    if (lastIndex < code.length) {
        result += escapeHtml(code.slice(lastIndex))
    }
    return result
}
