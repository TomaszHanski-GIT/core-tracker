# Status projektu

## Wykonane etapy

- 8 grudnia 2026 r. Przygotowano README, instrukcje współpracy i sześć makiet SVG dla Dashboard, Planner i Progress.
- 8 grudnia 2026 r. Zastosowano paletę Midnight & Cyan we wszystkich sześciu makietach i zapisano jej wartości w README.
- 8 grudnia 2026 r. Użytkownik zaakceptował wszystkie makiety i przesłał pierwszy commit z dokumentacją i makietami na GitHub.
- 8 grudnia 2026 r. Z pomocą AI (Codex) utworzono `index.html`, `planner.html`, `progress.html`, `style.css` i `assets/logo.svg` oraz zaktualizowano ten plik.
- 14 grudnia 2026 r. Użytkownik zaakceptował wygląd aplikacji na komputerze i telefonie. Z pomocą AI (Codex) dodano logikę w `app.js`, podłączono trzy widoki do LocalStorage i usunięto dane demonstracyjne z działającej aplikacji.

## Podjęte decyzje

- Przyjęto trzy widoki i limit trzech zadań na dzień. Pusty dzień nie jest zaliczony.
- Ustalono stos technologiczny z LocalStorage i docelową publikacją na GitHub Pages.
- Użytkownik zaakceptował strukturę makiet i wybrał paletę Midnight & Cyan. Nawigacja jest boczna na komputerze i dolna na telefonie. W Plannerze wybór daty i zadania są obok siebie na komputerze oraz jedno pod drugim na telefonie.
- Widoczne etykiety nawigacji to „Dzisiaj”, „Planer” i „Postęp”. Kalendarz służy do wyboru daty i planowania, a wykonanie zadania zmienia się w widoku Dzisiaj.
- Kluczem dnia jest data lokalna. Historia pokazuje wykonane zadania w kolejności od najnowszego dnia. Aktualna seria kończy się dziś, jeśli dzień zaliczono, lub wczoraj, jeśli dziś jeszcze trwa.
- Arkusz Bootstrap 5.3 jest pobierany z CDN. Wspólny lokalny arkusz ustala paletę, układ i style kontrolek. Instrukcja uruchomienia przez lokalny serwer HTTP jest w README.

## Weryfikacja

- Automatyczny test w Chrome na lokalnym HTTP objął trzy widoki w podkatalogu, operacje na zadaniach, limit i walidację, postęp, daty lokalne, planowanie, historię, statystyki, serię, nawigację, obsługę klawiaturą i wyświetlanie danych jako tekstu. Konsola JavaScript nie zgłosiła błędów w testowanych przebiegach.
- Sprawdzono pobranie Bootstrap i trwałość zadań po odświeżeniu oraz zamknięciu i ponownym uruchomieniu Chrome z tym samym profilem.
- Sprawdzono brak poziomego przewijania i położenie nawigacji w każdym widoku przy 320, 390, 896 i 1200 px. Sprawdzono strukturę HTML, etykiety, tekst alternatywny i kontrast podstawowych par kolorów. Podgląd wizualny Planera wykonano przy 390 i 1200 px.
- Lokalna historia Git potwierdza, że komplet sześciu makiet powstał w pierwszym commicie, przed implementacją. Makiety nie zostały zmienione w tym etapie. Wersja pod docelowym adresem GitHub Pages czeka na publikację i sprawdzenie.

## Kolejne zadania

1. Po uzyskaniu zgody zapisać zmiany w repozytorium i opublikować projekt na GitHub Pages.
2. Po publikacji sprawdzić trzy podstrony i zapis danych pod docelowym adresem.
