# Portfolio — Fotomodelka

Prosty, responsywny landing page z animacjami przeznaczony jako portfolio dla fotomodelki. Zawiera sekcje: header, hero z wizualizacją, siatka portfolio, about, services, contact oraz lightbox do przeglądania zdjęć.

Funkcje:
- Responsywny layout (mobile → desktop)
- Animacje "reveal on scroll" przy użyciu IntersectionObserver
- Lightbox do powiększania zdjęć
- Prosty, dostępny markup i przyjazne klasy CSS

Struktura plików:

- index.html — główna strona
- styles/main.css — główne style i animacje
- styles/responsive.css — reguły responsywne i breakpointy
- js/script.js — interaktywność: reveal, lightbox, menu
- images/ — folder na zdjęcia (zawiera .gitkeep)

Jak dodać zdjęcia:
1. Wypakuj swoje zoptymalizowane pliki JPEG/WEBP do folderu `images/`.
2. Nazwij zdjęcia w formacie photo1.jpg, photo2.jpg... lub zaktualizuj atrybuty `data-photo` w elementach `.card-link` w `index.html`.
3. Używaj formatu WebP (gdzie to możliwe) aby zmniejszyć rozmiary i przyspieszyć ładowanie.

Uruchomienie lokalne:
1. Sklonuj repozytorium
2. Otwórz `index.html` w przeglądarce lub użyj prostego serwera dev (np. `npx serve` lub `python -m http.server`)

Wdrożenie (GitHub Pages):
1. W ustawieniach repozytorium włącz GitHub Pages z gałęzi `main` (folder root)
2. Strona powinna być dostępna pod `https://<USERNAME>.github.io/portfolio-fotomodelka-YYYYMMDD/` po kilku minutach.

Dodatkowe wskazówki:
- Optymalizuj zdjęcia (kompresja, zmniejszanie rozdzielczości, WebP) przed dodaniem.
- Zmieniaj kolory i fonty w `styles/main.css` przez edycję zmiennych CSS w :root.

