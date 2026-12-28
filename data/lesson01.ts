export interface FeatureItem {
    codeLabel: string
    title: string
    desc: string
    sample: string
}

export interface UseCaseItem {
    icon: string
    name: string
    tag: string
    file: string
    desc: string
    examples: string
    sample: string
}

export interface ProConItem {
    label: string
    info: string
}

export interface VerdictItem {
    name: string
    ok: boolean
    msg: string
}

export interface ErrorRiddle {
    code: string
    err: string
    why: string
    fix: string
}

export interface QuizQuestion {
    q: string
    code?: string
    opts: string[]
    ans: number
    exp: string
}

export interface RoadmapTopic {
    lesson: string
    title: string
    desc: string
}

export interface LabPreset {
    label: string
    code: string
    ok: boolean
}

export const lesson1Features: FeatureItem[] = [
    {
        codeLabel: '01',
        title: 'Wysokiego poziomu',
        desc: 'Nie musisz ręcznie zarządzać pamięcią RAM ani sprzętem — skupiasz się na logice problemu.',
        sample: `# Python sam dba o pamięć\nliczby = [3, 1, 4, 1, 5]\nprint(sorted(liczby))`,
    },
    {
        codeLabel: '02',
        title: 'Dynamicznie typowany',
        desc: 'Typ zmiennej ustala się sam podczas działania programu — bez deklaracji int czy str.',
        sample: `x = 42      # int (liczba)\nx = "Hej!"  # teraz str (tekst)\nprint(type(x))`,
    },
    {
        codeLabel: '03',
        title: 'Obiektowy',
        desc: 'Wspiera klasy i obiekty — w Pythonie nawet zwykła liczba lub tekst ma własne metody.',
        sample: `imie = "anna"\nprint(imie.upper())   # ANNA\nprint((5).bit_length())`,
    },
    {
        codeLabel: '04',
        title: 'Czytelna składnia',
        desc: 'Bloki kodu wyznaczają wcięcia zamiast klamer {}, a na końcu linii nie stawiasz średnika ;.',
        sample: `if wiek >= 18:\n    print("Pełnoletni")\nelse:\n    print("Junior")`,
    },
]

export const lesson1UseCases: UseCaseItem[] = [
    {
        icon: '🧠',
        name: 'AI i ML',
        tag: 'PyTorch · scikit-learn',
        file: 'model.py',
        desc: 'Główny język sztucznej inteligencji: od rozpoznawania obrazów po modele językowe.',
        examples: 'Rekomendacje filmów i muzyki (Netflix, Spotify), projekty badawcze AI.',
        sample: `import torch\ny = model(dane_wejsciowe)`,
    },
    {
        icon: '📊',
        name: 'Analiza danych',
        tag: 'Pandas · NumPy',
        file: 'raport.py',
        desc: 'Błyskawiczne wczytywanie tabel CSV/Excel, statystyki oraz generowanie wykresów.',
        examples: 'Finanse, medycyna, NASA, projekty naukowe i analityka sprzedaży.',
        sample: `import pandas as pd\ndf = pd.read_csv("sprzedaz.csv")`,
    },
    {
        icon: '🌐',
        name: 'Web i backend',
        tag: 'Django · FastAPI',
        file: 'api.py',
        desc: 'Obsługa serwerów, logowania, baz danych i szybkich API dla aplikacji internetowych.',
        examples: 'Instagram, Pinterest, elementy infrastruktury YouTube i Dropbox.',
        sample: `@app.get("/status")\ndef ok(): return {"dziala": True}`,
    },
    {
        icon: '⚙️',
        name: 'Automatyzacja',
        tag: 'Skrypty · Boty',
        file: 'sortuj_pliki.py',
        desc: 'Powtarzalne czynności (pliki, PDF-y, raporty, maile) zamieniasz w sekundowy skrypt.',
        examples: 'Boty na Discorda, generowanie faktur, pobieranie danych ze stron.',
        sample: `for p in Path(".").glob("*.txt"):\n    print("Znaleziono:", p.name)`,
    },
    {
        icon: '🎮',
        name: 'Gry i prototypy',
        tag: 'Pygame',
        file: 'gra.py',
        desc: 'Świetny do nauki logiki gier 2D, symulacji i szybkiego testowania mechanik.',
        examples: 'Gry edukacyjne, prototypy indie, skrypty narzędziowe w Blenderze.',
        sample: `gracz_x += 5  # ruch w prawo\nekran.blit(postac, (gracz_x, 100))`,
    },
    {
        icon: '🛡️',
        name: 'Cyberbezpieczeństwo',
        tag: 'CLI · Testy',
        file: 'skan.py',
        desc: 'Analiza logów, testy bezpieczeństwa i pisanie własnych narzędzi wiersza poleceń.',
        examples: 'Audyty sieciowe, analiza malware, automatyzacja testów DevOps.',
        sample: `import hashlib\nprint(hashlib.sha256(b"tajne").hexdigest())`,
    },
]

export const lesson1Pros: ProConItem[] = [
    { label: 'Prosty i czytelny start', info: 'Kod czyta się niemal jak angielskie zdania, więc szybko widać efekty.' },
    { label: 'Ogromna biblioteka i PyPI', info: 'Setki tysięcy gotowych paczek — od wykresów i PDF-ów po AI i web.' },
    { label: 'Wieloplatformowy', info: 'Ten sam skrypt działa na Windowsie, Linuxie i macOS.' },
    { label: 'Wielka społeczność', info: 'Niemal każdy błąd został już opisany w dokumentacji lub na forach.' },
    { label: 'Szybkie prototypowanie', info: 'Pomysł na narzędzie przetestujesz w 20 linijkach zamiast w 200.' },
]

export const lesson1Cons: ProConItem[] = [
    { label: 'Wolniejszy od C++ / Rust', info: 'Pętle obliczeniowe na CPU działają wolniej niż skompilowany kod maszynowy.' },
    { label: 'Większe zużycie pamięci', info: 'Każda wartość jest obiektem, więc zajmuje więcej RAM-u niż typy proste w C.' },
    { label: 'Błędy typów w trakcie pracy', info: 'Np. "wiek: " + 15 ujawni się dopiero przy uruchomieniu tej linii.' },
    { label: 'Rzadziej w mobile i AAA 3D', info: 'Natywne apki iOS/Android i duże gry 3D częściej powstają w Swift/Kotlin/C++.' },
    { label: 'Ograniczenia wątków na CPU', info: 'Klasyczny GIL ograniczał równoległe wątki CPU (choć nowsze wersje to zmieniają).' },
]

export const lesson1Verdicts: VerdictItem[] = [
    { name: 'Bot na Discorda', ok: true, msg: 'Świetny wybór! Z discord.py postawisz działającego bota w kilkanaście minut.' },
    { name: 'Analiza CSV', ok: true, msg: 'Strzał w dziesiątkę! Pandas i matplotlib to branżowy standard.' },
    { name: 'Silnik gry AAA 3D', ok: false, msg: 'Lepiej C++ lub Rust — tu liczy się każda milisekunda i kontrola pamięci.' },
    { name: 'Natywna apka iOS', ok: false, msg: 'Lepiej Swift (lub Kotlin dla Androida) z pełnym dostępem do funkcji systemu.' },
]

export const lesson1LabPresets: LabPreset[] = [
    { label: 'Hello, World!', code: 'print("Hello, World!")', ok: true },
    { label: 'Z komentarzem', code: '# Mój pierwszy skrypt\nprint("Cześć!")  # powitanie\n# print("Tego nie widać")', ok: true },
    { label: 'Tekst i liczba', code: 'print("Poziom:", 5)\nprint("Wynik:", 2 + 3 * 4)\nprint("ha" * 3)', ok: true },
    { label: 'Pułapka 3,14', code: 'print(3,14)', ok: true },
    { label: 'Zepsuj: brak ()', code: 'print "Hello"', ok: false },
    { label: 'Zepsuj: bez ""', code: 'print(Hello)', ok: false },
    { label: 'Zepsuj: zła liczba', code: 'print(12abc)', ok: false },
    { label: 'Zepsuj: zły typ', code: 'print("Wiek: " + 15)', ok: false },
]

export const lesson1ErrorRiddles: ErrorRiddle[] = [
    {
        code: 'Print("Cześć!")',
        err: 'NameError',
        why: 'Python rozróżnia wielkość liter — funkcja nazywa się print (z małej litery).',
        fix: 'print("Cześć!")',
    },
    {
        code: 'print("Poziom: " + 7)',
        err: 'TypeError',
        why: 'Znak + nie łączy bezpośrednio napisu (str) z liczbą całkowitą (int).',
        fix: 'print("Poziom:", 7)',
    },
    {
        code: 'print("Start)',
        err: 'SyntaxError',
        why: 'Brakuje zamykającego cudzysłowu " przed nawiasem zamykającym.',
        fix: 'print("Start")',
    },
]

export const lesson1Quiz: QuizQuestion[] = [
    {
        q: 'Kto stworzył Pythona i w którym roku ukazała się pierwsza publiczna wersja?',
        opts: ['Linus Torvalds, 1991', 'Guido van Rossum, 1991', 'James Gosling, 1995', 'Bjarne Stroustrup, 1985'],
        ans: 1,
        exp: 'Guido van Rossum opublikował pierwszą wersję Pythona w 1991 roku.',
    },
    {
        q: 'Który opis najlepiej pasuje do Pythona?',
        opts: ['Niskiego poziomu, ręczna pamięć', 'Wysokiego poziomu, dynamicznie typowany', 'Wymaga średnika po każdej linii', 'Działa tylko na Windowsie'],
        ans: 1,
        exp: 'Python ukrywa zarządzanie pamięcią, sam dobiera typy i stawia na czytelność.',
    },
    {
        q: 'Która cecha jest typową wadą Pythona względem języków kompilowanych jak C++?',
        opts: ['Brak gotowych bibliotek', 'Wolniejsze wykonywanie pętli CPU', 'Nieczytelna składnia', 'Nie działa na Linuxie'],
        ans: 1,
        exp: 'Jako język interpretowany Python jest wolniejszy i zużywa więcej pamięci niż C++ czy Rust.',
    },
    {
        q: 'Do czego służy znak # w kodzie Pythona?',
        code: 'print("Start")  # notatka',
        opts: ['Oznacza koniec instrukcji', 'Rozpoczyna komentarz do końca linii', 'Wykonuje mnożenie liczb', 'Tworzy nową zmienną'],
        ans: 1,
        exp: 'Wszystko po znaku # (poza cudzysłowem) jest komentarzem ignorowanym przez interpreter.',
    },
    {
        q: 'Co się stanie po uruchomieniu poniższej linii kodu?',
        code: 'print(Hello)',
        opts: ['Wypisze słowo Hello', 'SyntaxError — brak średnika', 'NameError — Python szuka zmiennej', 'Nic się nie wypisze'],
        ans: 2,
        exp: 'Bez cudzysłowów Python traktuje Hello jak nazwę zmiennej, która nie istnieje.',
    },
    {
        q: 'Która z poniższych linii wywoła błąd typu (TypeError)?',
        opts: ['print("Punkty:", 10)', 'print("Punkty: " + 10)', 'print("ha" * 3)', 'print(10 + 5)'],
        ans: 1,
        exp: 'Operator + nie łączy napisu (str) z liczbą (int) bez str(...) lub przecinka.',
    },
]

export const lesson1Roadmap: RoadmapTopic[] = [
    { lesson: 'Lekcja 2', title: 'Zmienne i input()', desc: 'Zapamiętywanie danych użytkownika i reagowanie na wpis z klawiatury.' },
    { lesson: 'Lekcja 3', title: 'Typy danych', desc: 'Rozróżnianie int, float, str, bool oraz świadoma konwersja typów.' },
    { lesson: 'Lekcja 4', title: 'Warunki if / elif / else', desc: 'Podejmowanie decyzji w kodzie zależnie od danych.' },
    { lesson: 'Lekcja 5', title: 'Listy', desc: 'Przechowywanie wielu wartości w jednej zmiennej (np. ekwipunek gracza).' },
    { lesson: 'Lekcja 6', title: 'Pętle for i while', desc: 'Automatyzacja powtarzalnych czynności bez kopiowania linii kodu.' },
]
