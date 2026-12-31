export interface QuizQuestion {
    q: string
    code?: string
    opts: string[]
    ans: number
    exp: string
}

export const lesson2Quiz: QuizQuestion[] = [
    {
        q: 'Jakim typem jest zmienna poziom?',
        code: 'poziom = 5',
        opts: ['str — tekst', 'int — liczba całkowita', 'float — liczba z kropką', 'bool — prawda/fałsz'],
        ans: 1,
        exp: 'Liczba całkowita zapisana bez kropki i cudzysłowów to int (np. poziom gracza, wiek).',
    },
    {
        q: 'Jakim typem jest zmienna szansa_na_kryta?',
        code: 'szansa_na_kryta = 0.15',
        opts: ['int', 'bool', 'float', 'str'],
        ans: 2,
        exp: 'Kropka dziesiętna oznacza float — liczby takie jak 3.14159 czy szansa na krytyczne trafienie.',
    },
    {
        q: 'Jakim typem jest zmienna haslo?',
        code: "haslo = 'tajne123'",
        opts: ['str — wszystko w cudzysłowach to tekst', 'int — bo zawiera cyfry', 'bool', 'float'],
        ans: 0,
        exp: 'Cudzysłowy (podwójne albo pojedyncze) czynią zawartość tekstem (str) — nawet jeśli w środku są cyfry!',
    },
    {
        q: 'Jakim typem jest zmienna czy_dorosly?',
        code: 'czy_dorosly = True',
        opts: ['str', 'int', 'float', 'bool'],
        ans: 3,
        exp: 'True i False (z wielkiej litery, bez cudzysłowów) to bool — typ odpowiedzi tak/nie, np. czy postać żyje.',
    },
    {
        q: 'Gracz wpisuje 25. Jakim typem będzie zmienna wiek?',
        code: 'wiek = input("Ile masz lat? ")',
        opts: ['int — bo gracz wpisał liczbę', 'float', 'str — input() ZAWSZE zwraca tekst', 'bool'],
        ans: 2,
        exp: 'Największa pułapka lekcji: input() zawsze daje str. Tekst "25" zamienimy na liczbę dopiero na lekcji 3.',
    },
]
