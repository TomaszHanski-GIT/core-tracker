# Core Tracker

Core Tracker to minimalistyczny planer osobisty, który pomaga skupić się na maksymalnie trzech priorytetach dziennie. Projekt powstaje indywidualnie na zaliczenie przedmiotu Techniki WWW na Uniwersytecie Jagiellońskim. Prezentacja odbędzie się 14 grudnia 2026 r. o 18.00.

## Funkcje

| Widok | Funkcje |
| --- | --- |
| Dashboard | Dodawanie, edycja i usuwanie maksymalnie trzech zadań na dziś. Oznaczanie zadań jako wykonane i automatyczna aktualizacja postępu. |
| Planner | Kalendarz z wyborem dnia i zmianą miesiąca. Dodawanie, edycja i usuwanie maksymalnie trzech zadań na wybrany dzień. Zaplanowane zadania pojawiają się w widoku Dzisiaj w odpowiednim dniu. |
| Progress | Historia wykonanych zadań według dat, liczba zaliczonych dni i wykonanych zadań oraz aktualna seria. |

Dzień jest zaliczony, gdy zaplanowano co najmniej jedno zadanie i wykonano wszystkie zadania z tego dnia. Dashboard wyświetla wtedy komunikat „Dzień zaliczony”. Aktualna seria obejmuje kolejne zaliczone dni do dziś włącznie, a jeśli dziś jeszcze nie został zaliczony, do wczoraj włącznie. Przerwa w tych dniach kończy serię.

Trzy widoki korzystają z jednego wpisu LocalStorage. Zadania pozostają w tej samej przeglądarce pod tym samym adresem witryny także po jej zamknięciu. Daty są wyznaczane w lokalnej strefie czasowej.

Projekt wykorzystuje HTML5, CSS3, Bootstrap, Vanilla JavaScript, LocalStorage, Git i GitHub. Pliki można publikować jako stronę statyczną na GitHub Pages. Przy tworzeniu dokumentacji, makiet, interfejsu i logiki korzystano z pomocy AI (Codex).

## Uruchomienie lokalne

1. Otwórz terminal w katalogu projektu. Mając Python 3, uruchom polecenie `python -m http.server 8000 --bind 127.0.0.1`.
2. Otwórz w przeglądarce `http://127.0.0.1:8000/`. Wszystkie trzy widoki korzystają wtedy z tego samego obszaru LocalStorage. Połączenie z internetem pozwala przeglądarce pobrać arkusz Bootstrap z CDN.
3. Aby zatrzymać lokalny serwer plików, naciśnij `Ctrl+C` w terminalu.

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
