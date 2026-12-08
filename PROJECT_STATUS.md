# Status projektu

## Wykonane etapy

- 8 grudnia 2026 r. Przygotowano README, instrukcje współpracy i sześć makiet SVG dla Dashboard, Planner i Progress.
- 8 grudnia 2026 r. Zastosowano paletę Midnight & Cyan we wszystkich sześciu makietach i zapisano jej wartości w README.
- 8 grudnia 2026 r. Użytkownik zaakceptował wszystkie makiety i przesłał pierwszy commit z dokumentacją i makietami na GitHub.
- 8 grudnia 2026 r. Z pomocą AI (Codex) utworzono `index.html`, `planner.html`, `progress.html`, `style.css` i `assets/logo.svg` oraz zaktualizowano ten plik.

## Podjęte decyzje

- Przyjęto trzy widoki i limit trzech zadań na dzień. Pusty dzień nie jest zaliczony.
- Ustalono stos technologiczny z LocalStorage i docelową publikacją na GitHub Pages.
- Użytkownik zaakceptował strukturę makiet i wybrał paletę Midnight & Cyan. Nawigacja jest boczna na komputerze i dolna na telefonie. W Plannerze wybór daty i zadania są obok siebie na komputerze oraz jedno pod drugim na telefonie.
- Widoczne etykiety nawigacji to „Dzisiaj”, „Planer” i „Postęp”. Pierwszy etap implementacji wykorzystuje przykładowe dane z makiet i nieaktywne kontrolki zadań oraz kalendarza.
- Arkusz Bootstrap 5.3 jest pobierany z CDN. Wspólny lokalny arkusz ustala paletę, układ i style kontrolek. Do podglądu wystarczy otworzyć `index.html` w przeglądarce z dostępem do internetu.

## Kolejne zadania

1. Dodać obsługę dat i zadań w Vanilla JavaScript, z limitem trzech zadań na dzień, oraz zapisywanie danych w LocalStorage.
2. Obliczać postęp, zaliczenie dnia, historię, statystyki i serię zaliczonych dni z zapisanych zadań.
3. Zweryfikować funkcje i wymagania akademickie przed prezentacją 14 grudnia 2026 r. o 18.00.
