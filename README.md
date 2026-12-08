# Core Tracker

Core Tracker to minimalistyczny planer osobisty, który pomaga skupić się na maksymalnie trzech priorytetach dziennie. Projekt powstaje indywidualnie na zaliczenie przedmiotu Techniki WWW na Uniwersytecie Jagiellońskim. Prezentacja odbędzie się 14 grudnia 2026 r. o 18.00.

## Planowany zakres

| Widok | Funkcje |
| --- | --- |
| Dashboard | Dodawanie, edycja i usuwanie maksymalnie trzech zadań na dziś. Oznaczanie zadań jako wykonane i automatyczna aktualizacja postępu. |
| Planner | Wybór przyszłej daty oraz dodawanie, edycja i usuwanie maksymalnie trzech zadań na wybrany dzień. |
| Progress | Historia wykonanych zadań, podstawowe statystyki i seria kolejnych zaliczonych dni. |

Dzień jest zaliczony, gdy zaplanowano co najmniej jedno zadanie i wykonano wszystkie zadania z tego dnia. Dashboard wyświetli wtedy komunikat „Dzień zaliczony”. Dane będą zapisywane lokalnie w przeglądarce za pomocą LocalStorage i dostępne po jej ponownym otwarciu.

Planowany stos to HTML5, CSS3, Bootstrap, Vanilla JavaScript i LocalStorage. Do wersjonowania posłużą Git i GitHub, a docelowym miejscem publikacji jest GitHub Pages. Projekt nie obejmuje Reacta, TypeScriptu, backendu, bazy danych ani logowania.

## Wymagania akademickie

1. Przygotować makiety przed implementacją i dodać je do repozytorium GitHub.
2. Zaprojektować spójny, pragmatyczny i intuicyjny interfejs.
3. Zapewnić minimum dwie podstrony lub sekcje z nawigacją. Projekt przewiduje trzy widoki.
4. Zapewnić responsywność na komputerze i telefonie.
5. Zastosować zarówno Flexbox, jak i CSS Grid.
6. Zadbać o dostępność, w tym obsługę klawiaturą, widoczny fokus, kontrast i czytelne etykiety.
7. Zachować hierarchię dokumentu HTML i nagłówków.
8. Użyć semantycznych elementów HTML, m.in. `nav`, `section` i `article`.
9. Zastosować dziedziczenie CSS i różne kombinacje selektorów.
10. Umieścić grafiki z odpowiednimi atrybutami `alt`.
11. Utrzymać spójną paletę kolorów.
12. Użyć pseudoklas, np. `:hover`, i animacji lub płynnych przejść `transition`.
13. Zróżnicować typografię przez dobór krojów, rozmiarów i grubości pisma.
14. Wykorzystać komponenty Bootstrap, np. formularze lub modale.
15. Zastosować pseudoelementy `::before` i `::after`.

## Paleta Midnight & Cyan

| Zastosowanie | Kolor |
| --- | --- |
| Tło główne | `#0C111A` |
| Karty i panele | `#171F2C` |
| Obramowania | `#2C3949` |
| Tekst pomocniczy | `#93A4B8` |
| Tekst główny | `#F4F7FB` |
| Akcent | `#67D8ED` |

Używaj tej palety we wszystkich widokach. Na przyciskach w kolorze akcentu stosuj ciemny tekst w kolorze tła głównego. Aktywna pozycja nawigacji ma tekst i ikonę w kolorze akcentu oraz tło z tego samego koloru przy 12% krycia.

## Makiety

| Widok | Komputer | Telefon |
| --- | --- | --- |
| Dashboard | [Dashboard na komputerze](mockups/dashboard-desktop.svg) | [Dashboard na telefonie](mockups/dashboard-mobile.svg) |
| Planner | [Planner na komputerze](mockups/planner-desktop.svg) | [Planner na telefonie](mockups/planner-mobile.svg) |
| Progress | [Progress na komputerze](mockups/progress-desktop.svg) | [Progress na telefonie](mockups/progress-mobile.svg) |

Otwórz plik SVG z folderu `mockups` w przeglądarce, np. przeciągając go do okna Edge, Chrome lub Firefox. Makiety działają offline. Pokazują przykładowe dane, a widoczne na nich przyciski i pola są statyczne.

Etap projektu i decyzje są zapisane w [PROJECT_STATUS.md](PROJECT_STATUS.md).
