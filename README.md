# Portfolio Fotomodelki

To nowoczesny, animowany landing page zaprojektowany jako portfolio dla fotomodelki. Celem jest szybkie zaprezentowanie zdjęć, umiejętności, usług oraz umożliwienie kontaktu w eleganckiej, responsywnej i atrakcyjnej formie.

⚡ Cecha wyróżniająca:
- Minimalistyczny, nowoczesny design z akcentami animacyjnymi
- Responsywność i optymalizacja dla urządzeń mobilnych
- Prosty system dodawania zdjęć i sekcja portfolio
- Brak backendu — statyczne pliki HTML/CSS/JS (łatwe wdrożenie na GitHub Pages)

## Struktura plików

- index.html - główna strona
- styles/main.css - główne style, typografia, animacje
- styles/responsive.css - breakpointy i dostosowania responsive
- js/script.js - animacje, reveal-on-scroll, preloader
- images/ - katalog na zdjęcia (umieść zoptymalizowane pliki JPG/WEBP)
- README.md - dokumentacja (ten plik)
- .gitignore - plik ignorujący node_modules, .DS_Store itp.

## Uruchomienie lokalne

1. Sklonuj repozytorium:

   git clone https://github.com/arturwyroslak/portfolio-fotomodelka-20260211.git

2. Otwórz plik index.html w przeglądarce (nie jest wymagany serwer). Dla lepszej obsługi CORS i szybszego developmentu możesz użyć prostego serwera:

   - Python 3: `python -m http.server 8000`
   - Node (http-server): `npx http-server -c-1`

3. Dodaj swoje zdjęcia do folderu `images/` i zaktualizuj znaczniki `<img>` w `index.html` zgodnie z potrzebą.

## Optymalizacja zdjęć

- Używaj formatów WebP lub skompresowanych JPG (80% quality)
- Przytnij obrazy do proporcji 3:2 lub 4:3 i wygeneruj miniaturki
- Używaj narzędzi: Squoosh, ImageOptim, jpegoptim

## Wdrożenie (GitHub Pages)

1. W ustawieniach repozytorium przejdź do sekcji Pages.
2. Wybierz branch: `main` (lub `default`) i folder: `/ (root)`.
3. Zapisz ustawienia — strona będzie dostępna pod `https://<username>.github.io/portfolio-fotomodelka-20260211/`.

## Dalsze ulepszenia (opcjonalne)

- Integracja z Netlify lub Vercel
- Dodanie CMS (NetlifyCMS) do łatwiejszego zarządzania zdjęciami
- Formularz kontaktowy z backendem (SendGrid, Formspree)

## Licencja

MIT
