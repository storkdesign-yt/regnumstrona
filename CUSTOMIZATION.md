# 🎨 GUIDE: Personalizacja Panelu REGNUM

## Szybkie zmiany które musisz zrobić

### 1. Zmień IP serwera (WAŻNE!)

**Plik:** `assets/js/main.js`
**Linia:** ~12

```javascript
const CONFIG = {
    serverIP: 'connect twoj-serwer.pl', // ← ZMIEŃ TO
    discordLink: 'https://discord.gg/twoj-link', // ← I TO
    maxPlayers: 200, // Jeśli masz inny limit
    serverOnline: false, // true = serwer online, false = offline
    currentPlayers: 0
};
```

### 2. Zmień nazwę serwera

**Wszędzie gdzie jest "REGNUM" zamień na nazwę swojego serwera:**

**index.html** - szukaj i zamień:
- `<title>REGNUM` → `<title>TWOJA NAZWA`
- `<h1 class="hero-title">REGNUM` → `<h1>TWOJA NAZWA`
- Wszystkie pozostałe wystąpienia "REGNUM"

**Najszybsza metoda:** Ctrl+H (Find and Replace) w edytorze

### 3. Zmień linki społecznościowe

**Plik:** `index.html`
**Znajdź wszystkie linki i zamień:**

```html
<!-- Discord -->
https://discord.gg/regnum → https://discord.gg/twoj-discord

<!-- YouTube -->
https://youtube.com/@regnum → https://youtube.com/@twoj-kanal

<!-- TikTok -->
https://tiktok.com/@regnum → https://tiktok.com/@twoj-tiktok

<!-- Instagram -->
https://instagram.com/regnum → https://instagram.com/twoj-instagram
```

### 4. Zmień kolorystykę (opcjonalnie)

**Plik:** `assets/css/style.css`
**Linie:** ~8-12

**Obecna (czerwona):**
```css
--primary: #dc2626;
--primary-light: #ef4444;
--primary-dark: #991b1b;
```

**Gotowe schematy:**

**Niebieski:**
```css
--primary: #2563eb;
--primary-light: #3b82f6;
--primary-dark: #1e40af;
```

**Zielony (jak Enity):**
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

**Pomarańczowy:**
```css
--primary: #f97316;
--primary-light: #fb923c;
--primary-dark: #ea580c;
```

**Złoty:**
```css
--primary: #f59e0b;
--primary-light: #fbbf24;
--primary-dark: #d97706;
```

### 5. Dodaj zdjęcia zespołu

**Folder:** `assets/images/team/`

**Nazwij pliki:**
- `owner.png` - Właściciel
- `avatar1.png` - Co-Owner
- `avatar2.png` - Head Admin
- `avatar3.png` - Developer
- `avatar4.png` - Admin
- `avatar5.png` - Moderator
- `avatar6.png` - Support

**Wskazówki:**
- Rozmiar: 200x200px
- Format: PNG lub JPG
- Okrągłe lub kwadratowe (CSS zrobi je okrągłymi)
- Kompresuj (max 100KB każde)

### 6. Zmień dane zespołu

**Plik:** `index.html`
**Sekcja:** `<section class="team-section">`

**Przykład:**
```html
<div class="team-member">
    <div class="member-avatar">
        <img src="assets/images/team/avatar1.png" alt="Admin">
        <div class="member-status online"></div> <!-- online = zielona kropka -->
    </div>
    <div class="member-role co-owner">CO-OWNER</div>
    <h5>NAZWA_ADMINA</h5> <!-- ← Zmień nazwę -->
    <p>Opis roli...</p> <!-- ← Zmień opis -->
</div>
```

**Status online/offline:**
- `<div class="member-status online">` - Zielona kropka (online)
- `<div class="member-status">` - Szara kropka (offline)

### 7. Dostosuj frakcje

**Plik:** `index.html`
**Sekcja:** `<section class="applications-section">`

**Dodaj nową frakcję:**
```html
<div class="faction-card">
    <div class="faction-status open">● OTWARTE</div>
    <div class="faction-icon nazwa">
        <i class="ri-ikona-line"></i> <!-- Wybierz ikonę z remixicon.com -->
    </div>
    <h4>NAZWA FRAKCJI</h4>
    <p>Opis...</p>
    <div class="faction-meta">
        <span><i class="ri-user-line"></i> Min. 16 lat</span>
        <span><i class="ri-time-line"></i> Min. 20h gry</span>
    </div>
    <div class="faction-requirement">
        <i class="ri-mic-line"></i> Mikrofon
    </div>
    <button class="btn-apply" data-faction="nazwa">
        APLIKUJ <i class="ri-arrow-right-line"></i>
    </button>
</div>
```

**Dodaj kolor dla ikony frakcji w CSS:**
```css
.faction-icon.nazwa {
    background: linear-gradient(135deg, #kolor1, #kolor2);
}
```

**Status frakcji:**
- `<div class="faction-status open">` - Otwarta (zielona)
- `<div class="faction-status closed-status">` - Zamknięta (czerwona)

**Zamknięta frakcja:**
```html
<div class="faction-card closed">
    <div class="faction-status closed-status">ZAMKNIĘTE</div>
    <!-- ... -->
    <button class="btn-apply" disabled>
        <i class="ri-lock-line"></i> NIEDOSTĘPNE
    </button>
</div>
```

### 8. Zmień statystyki serwera

**Plik:** `index.html`
**Sekcja:** Statystyki w "O Nas"

```html
<div class="stat-card">
    <i class="ri-group-line"></i>
    <div class="stat-info">
        <span class="stat-label">WSZYSTKICH GRACZY</span>
        <span class="stat-value">15000+</span> <!-- ← Zmień liczbę -->
    </div>
</div>
```

### 9. Dodaj video w tle (opcjonalnie)

**Plik:** `index.html`
**Sekcja:** Hero

```html
<video class="hero-video" autoplay muted loop playsinline>
    <source src="assets/videos/hero-bg.mp4" type="video/mp4">
</video>
```

**Umieść video:** `assets/videos/hero-bg.mp4`

**Wskazówki:**
- Maksymalnie 10MB (GitHub limit)
- Format: MP4 (H.264)
- Rozdzielczość: 1920x1080 lub mniejsza
- Długość: 10-30 sekund (loop)
- Kompresuj: HandBrake, Clipchamp

**Jeśli nie masz video:** Usuń tag `<video>` lub zastąp obrazem:
```html
<img src="assets/images/hero-bg.jpg" class="hero-video" alt="Background">
```

### 10. Zmień FAQ

**Plik:** `index.html`
**Sekcja:** FAQ

**Dodaj nowe pytanie:**
```html
<div class="faq-item">
    <button class="faq-question">
        <i class="ri-question-line"></i>
        <span>Twoje pytanie?</span>
        <i class="ri-add-line"></i>
    </button>
    <div class="faq-answer">
        <p>Twoja odpowiedź...</p>
    </div>
</div>
```

## 📝 Checklist przed publikacją

- [ ] Zmienione IP serwera
- [ ] Zmienione linki Discord i social media
- [ ] Zmieniona nazwa serwera (wszędzie)
- [ ] Dodane zdjęcia zespołu
- [ ] Zmienione dane członków zespołu
- [ ] Dostosowane frakcje
- [ ] Zaktualizowane statystyki
- [ ] Zmienione FAQ (jeśli potrzebne)
- [ ] Przetestowane lokalnie (otwórz index.html)
- [ ] Sprawdzone na mobile (F12 → Toggle device)

## 🚀 Gotowe do publikacji!

Teraz możesz wrzucić panel na GitHub Pages według instrukcji w `GITHUB_PAGES.md`

---

**Potrzebujesz pomocy?** Sprawdź sekcję "Wsparcie" w README.md
