# Core Tracker

Core Tracker to minimalistyczny planer osobisty, który pomaga skupić się na maksymalnie trzech najważniejszych zadaniach każdego dnia.

Aplikacja powstała jako projekt indywidualny na przedmiot Techniki WWW na Uniwersytecie Jagiellońskim.

## Funkcjonalności

### Dzisiaj
- Dodawanie, edytowanie i usuwanie zadań.
- Maksymalnie trzy priorytety dziennie.
- Oznaczanie zadań jako wykonane.
- Automatyczne aktualizowanie paska postępu.
- Komunikat o zaliczeniu dnia po wykonaniu wszystkich zadań.

### Planer
- Kalendarz z możliwością wyboru daty.
- Przechodzenie między miesiącami.
- Planowanie zadań na kolejne dni.

### Postęp
- Historia wykonanych zadań.
- Liczba zaliczonych dni.
- Liczba wykonanych zadań.
- Seria kolejnych zaliczonych dni.

Dane są zapisywane lokalnie w przeglądarce za pomocą LocalStorage. Aplikacja nie wymaga zakładania konta ani korzystania z bazy danych. Dane nie są synchronizowane między urządzeniami.

## Technologie

- HTML5 – struktura strony.
- CSS3 – wygląd i responsywność.
- Bootstrap – stylizacja elementów interfejsu.
- JavaScript – funkcjonalność aplikacji.
- LocalStorage – przechowywanie danych.
- Git i GitHub – kontrola wersji.

## Struktura projektu

| Plik | Przeznaczenie |
| --- | --- |
| index.html | Strona główna i dzisiejsze priorytety |
| planner.html | Kalendarz i planowanie zadań |
| progress.html | Historia i statystyki |
| style.css | Wspólny arkusz stylów |
| app.js | Logika aplikacji |
| assets/ | Grafiki i logo |
| mockups/ | Makiety aplikacji |

## Zastosowane rozwiązania

Projekt wykorzystuje:

- Semantyczne elementy HTML, takie jak `nav`, `main`, `section` i `article`.
- Hierarchiczną strukturę nagłówków.
- CSS Grid oraz Flexbox do rozmieszczania elementów.
- Media queries do dostosowania strony do wielkości ekranu.
- Dziedziczenie właściwości CSS i kombinacje selektorów.
- Pseudoklasy `:hover`, `:checked` i `:focus-visible`.
- Pseudoelementy `::before` i `::after`.
- Płynne przejścia za pomocą `transition`.
- Komponenty Bootstrap, między innymi formularze, przyciski i pasek postępu.

Dostępność strony wspierają teksty alternatywne grafik, etykiety formularzy, odpowiedni kontrast, widoczny fokus oraz możliwość obsługi za pomocą klawiatury.

## Wygląd i responsywność

Aplikacja wykorzystuje paletę Midnight & Cyan. Wszystkie podstrony korzystają ze wspólnej kolorystyki, typografii i arkusza stylów.

| Zastosowanie | Kolor |
| --- | --- |
| Tło główne | #0C111A |
| Karty i panele | #171F2C |
| Obramowania | #2C3949 |
| Tekst pomocniczy | #93A4B8 |
| Tekst główny | #F4F7FB |
| Akcent | #67D8ED |

W wersji komputerowej nawigacja znajduje się po lewej stronie, natomiast w wersji mobilnej na dole ekranu.

## Makiety

Przed rozpoczęciem implementacji przygotowano sześć makiet przedstawiających wygląd wszystkich podstron na komputerze i telefonie.

| Widok | Komputer | Telefon |
| Dzisiaj | [Desktop](mockups/dashboard-desktop.svg) | [Mobile](mockups/dashboard-mobile.svg) |
| Planer | [Desktop](mockups/planner-desktop.svg) | [Mobile](mockups/planner-mobile.svg) |
| Postęp | [Desktop](mockups/progress-desktop.svg) | [Mobile](mockups/progress-mobile.svg) |

## Uruchomienie lokalne

W terminalu, w katalogu projektu, należy wykonać polecenie:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Następnie otworzyć w przeglądarce:

http://127.0.0.1:8000/

Do pobrania arkusza stylów Bootstrap wymagane jest połączenie z internetem.

## Realizacja projektu

Projekt rozwija mój wcześniejszy pomysł na osobisty planer. Określałem jego funkcjonalności, wybierałem wygląd interfejsu i testowałem działanie aplikacji.

Podczas projektowania i implementacji korzystałem z pomocy ChatGPT oraz Codexa w Visual Studio Code.
