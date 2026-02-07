# 🚀 REGNUM - FiveM RolePlay Panel

Profesjonalny, w pełni funkcjonalny panel zarządzania serwerem FiveM w czerwonej kolorystyce.

## 📋 Spis treści

- [Funkcje](#-funkcje)
- [Instalacja](#-instalacja)
- [Konfiguracja](#-konfiguracja)
- [Struktura projektu](#-struktura-projektu)
- [Dostosowanie](#-dostosowanie)
- [Hosting na GitHub Pages](#-hosting-na-github-pages)
- [Wsparcie](#-wsparcie)

## ✨ Funkcje

### 🎨 Nowoczesny Design
- ✅ Dark Mode + Glassmorphism
- ✅ Czerwona kolorystyka (łatwa do zmiany)
- ✅ Płynne animacje i efekty
- ✅ W pełni responsywny (PC, tablet, mobile)

### 🖥️ Sekcje Strony
- ✅ **Hero** - Efektowna sekcja powit alna z video w tle
- ✅ **O Nas** - Prezentacja serwera ze statystykami
- ✅ **Systemy** - Showcase wszystkich systemów serwera
- ✅ **Jak Zacząć** - 3-stopniowy przewodnik dla nowych graczy
- ✅ **Ekipa** - Prezentacja zespołu administracyjnego
- ✅ **Podania** - System rekrutacji do frakcji
- ✅ **FAQ** - Często zadawane pytania (accordion)
- ✅ **Footer** - Kompletna stopka z linkami

### ⚡ Funkcjonalności
- ✅ Dynamiczny status serwera (online/offline)
- ✅ Licznik graczy online
- ✅ System połączenia z serwerem (FiveM protocol)
- ✅ Modal z formularzem podań
- ✅ System powiadomień
- ✅ Smooth scroll navigation
- ✅ Mobile-friendly menu
- ✅ FAQ accordion
- ✅ Animacje on scroll

### 🔧 Technologie
- HTML5
- CSS3 (Custom Properties, Flexbox, Grid)
- Vanilla JavaScript (ES6+)
- RemixIcon (ikony)
- Brak zewnętrznych zależności (jQuery, Bootstrap etc.)

## 📦 Instalacja

### Metoda 1: GitHub Pages (Zalecana)

1. **Fork lub sklonuj repozytorium**
```bash
git clone https://github.com/twoj-username/regnum-panel.git
cd regnum-panel
```

2. **Wrzuć pliki na GitHub**
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

3. **Włącz GitHub Pages**
   - Przejdź do Settings → Pages
   - Source: Deploy from a branch
   - Branch: main / (root)
   - Kliknij Save

4. **Gotowe!**
   - Strona będzie dostępna pod: `https://twoj-username.github.io/regnum-panel/`

### Metoda 2: Lokalnie

1. **Pobierz pliki**
2. **Otwórz `index.html` w przeglądarce**

Gotowe! Strona działa lokalnie.

## ⚙️ Konfiguracja

### Podstawowa konfiguracja (assets/js/main.js)

```javascript
const CONFIG = {
    serverIP: 'connect twoj-serwer.pl', // Zmień na IP swojego serwera
    discordLink: 'https://discord.gg/twoj-discord', // Link do Discorda
    maxPlayers: 200, // Maksymalna liczba graczy
    serverOnline: false, // true jeśli serwer online, false jeśli offline
    currentPlayers: 0 // Aktualna liczba graczy
};
```

### Zmiana kolorystyki

Kolory są zdefiniowane w CSS Variables w `assets/css/style.css`:

```css
:root {
    /* Zmień te wartości aby zmienić kolorystykę */
    --primary: #dc2626; /* Główny kolor (czerwony) */
    --primary-light: #ef4444; /* Jasny wariant */
    --primary-dark: #991b1b; /* Ciemny wariant */
}
```

**Przykłady innych kolorystyk:**

**Niebieski:**
```css
--primary: #2563eb;
--primary-light: #3b82f6;
--primary-dark: #1e40af;
```

**Zielony:**
```css
--primary: #10b981;
--primary-light: #34d399;
--primary-dark: #059669;
```

**Fioletowy:**
```css
--primary: #7c3aed;
--primary-light: #a78bfa;
--primary-dark: #6d28d9;
```

### Zmiana treści

1. **Logo i nazwa serwera** - Edytuj w `index.html`:
```html
<div class="logo-name">REGNUM</div> <!-- Zmień nazwę -->
```

2. **Linki społecznościowe** - Zaktualizuj wszystkie linki Discord/YouTube/TikTok w pliku

3. **Zdjęcia zespołu** - Umieść zdjęcia w `assets/images/team/` i zaktualizuj ścieżki:
```html
<img src="assets/images/team/owner.png" alt="Owner">
```

4. **Video w tle** - Umieść video w `assets/videos/` i zaktualizuj:
```html
<source src="assets/videos/hero-bg.mp4" type="video/mp4">
```

## 📁 Struktura projektu

```
regnum-panel/
├── index.html              # Główny plik HTML
├── README.md              # Dokumentacja
├── assets/
│   ├── css/
│   │   └── style.css      # Wszystkie style
│   ├── js/
│   │   └── main.js        # Cała funkcjonalność JS
│   ├── images/
│   │   ├── logo.svg       # Logo (opcjonalne)
│   │   └── team/          # Zdjęcia zespołu
│   │       ├── owner.png
│   │       ├── avatar1.png
│   │       ├── avatar2.png
│   │       └── ...
│   └── videos/
│       └── hero-bg.mp4    # Video w tle (opcjonalne)
```

## 🎨 Dostosowanie

### Dodanie nowej sekcji

1. Dodaj HTML do `index.html`:
```html
<section class="nowa-sekcja" id="nowa-sekcja">
    <div class="container">
        <h2>Tytuł sekcji</h2>
        <p>Treść...</p>
    </div>
</section>
```

2. Dodaj style do `assets/css/style.css`:
```css
.nowa-sekcja {
    padding: var(--spacing-2xl) 0;
    background: var(--bg-secondary);
}
```

3. Dodaj link w nawigacji:
```html
<a href="#nowa-sekcja" class="nav-link">NOWA SEKCJA</a>
```

### Dodanie nowej frakcji

Edytuj sekcję "Podania" w `index.html`:

```html
<div class="faction-card">
    <div class="faction-status open">● OTWARTE</div>
    <div class="faction-icon nazwa-frakcji">
        <i class="ri-ikona-line"></i>
    </div>
    <h4>NAZWA FRAKCJI</h4>
    <p>Opis frakcji...</p>
    <div class="faction-meta">
        <span><i class="ri-user-line"></i> Min. 16 lat</span>
        <span><i class="ri-time-line"></i> Min. 20h gry</span>
    </div>
    <button class="btn-apply" data-faction="nazwa">
        APLIKUJ <i class="ri-arrow-right-line"></i>
    </button>
</div>
```

Dodaj style dla ikony frakcji w CSS:

```css
.faction-icon.nazwa-frakcji {
    background: linear-gradient(135deg, #kolor1, #kolor2);
}
```

## 🌐 Hosting na GitHub Pages

### Krok po kroku:

1. **Stwórz nowe repozytorium na GitHub**
   - Nazwa: `nazwa-twojego-serwera` (np. `regnum-panel`)
   - Publiczne
   - Bez README (masz już swój)

2. **Wrzuć pliki**
```bash
cd regnum-panel
git init
git add .
git commit -m "Panel REGNUM - first commit"
git branch -M main
git remote add origin https://github.com/twoj-username/nazwa-repo.git
git push -u origin main
```

3. **Włącz GitHub Pages**
   - Settings → Pages
   - Source: Deploy from a branch
   - Branch: `main`, folder: `/ (root)`
   - Save

4. **Poczekaj 1-2 minuty**
   - Strona będzie dostępna pod: `https://twoj-username.github.io/nazwa-repo/`

5. **Własna domena (opcjonalnie)**
   - Settings → Pages → Custom domain
   - Wpisz domenę (np. `panel.regnum.pl`)
   - Skonfiguruj DNS u dostawcy domeny:
     ```
     Type: CNAME
     Name: panel
     Value: twoj-username.github.io
     ```

### Aktualizacja strony:

```bash
# Wprowadź zmiany w plikach, potem:
git add .
git commit -m "Opis zmian"
git push
```

Strona zaktualizuje się automatycznie w ciągu 1-2 minut.

## 🔌 Integracja z API serwera (Opcjonalnie)

Jeśli chcesz wyświetlać prawdziwy status serwera:

1. **Utwórz endpoint API** który zwraca:
```json
{
    "online": true,
    "players": 145,
    "maxPlayers": 200
}
```

2. **Zaktualizuj `fetchServerStatus()` w main.js:**
```javascript
async fetchServerStatus() {
    try {
        const response = await fetch('https://api.twoj-serwer.pl/status');
        const data = await response.json();
        return {
            online: data.online,
            players: data.players
        };
    } catch (error) {
        return { online: false, players: 0 };
    }
}
```

## 📝 Checklist przed wrzuceniem online

- [ ] Zmienione IP serwera w `CONFIG`
- [ ] Zaktualizowane linki Discord/YouTube/social media
- [ ] Zmienione zdjęcia zespołu
- [ ] Zmienione logo (opcjonalnie)
- [ ] Dodane video w tle (opcjonalnie)
- [ ] Dostosowana kolorystyka (jeśli chcesz inną niż czerwoną)
- [ ] Przetestowane na mobile
- [ ] Przetestowane łączenie z serwerem
- [ ] Sprawdzone wszystkie linki

## 🆘 Wsparcie

Jeśli napotkasz problemy:

1. Sprawdź konsolę przeglądarki (F12) - czy są błędy?
2. Upewnij się, że wszystkie pliki są w odpowiednich folderach
3. Sprawdź czy ścieżki do plików są poprawne
4. Wyczyść cache przeglądarki (Ctrl+F5)

## 📄 Licencja

Ten projekt jest dostępny do wolnego użytku. Możesz go modyfikować i wykorzystywać dla swojego serwera.

## 🎯 Autor

Panel stworzony dla serwera **REGNUM FiveM RolePlay**

---

**Powodzenia z Twoim serwerem! 🚀**

© 2026 REGNUM. Wszelkie prawa zastrzeżone.
