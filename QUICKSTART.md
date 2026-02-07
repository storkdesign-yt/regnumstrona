# ⚡ QUICK START - 5 MINUT DO URUCHOMIENIA

## 🎯 Co musisz zrobić TERAZ:

### 1️⃣ Podstawowa konfiguracja (2 minuty)

**Plik: `assets/js/main.js`**
```javascript
// Linia ~12 - ZMIEŃ TE 2 RZECZY:
serverIP: 'connect twoj-serwer.pl',    // ← Twoje IP
discordLink: 'https://discord.gg/xyz',  // ← Twój Discord
```

### 2️⃣ Zmień nazwę serwera (1 minuta)

**W pliku `index.html`:**
- Ctrl+H (Find & Replace)
- Znajdź: `REGNUM`
- Zamień na: `TWOJA NAZWA`
- Replace All

### 3️⃣ Testuj lokalnie (30 sekund)

- Otwórz `index.html` w przeglądarce
- Sprawdź czy wszystko działa
- Kliknij "POŁĄCZ" - czy kopiuje IP?

### 4️⃣ Wrzuć na GitHub Pages (2 minuty)

```bash
cd regnum-panel
git init
git add .
git commit -m "Panel REGNUM"
git remote add origin https://github.com/TWOJA-NAZWA/nazwa-repo.gitgit push
git push -u origin main
```

Następnie:
- GitHub → Settings → Pages
- Source: main branch
- Save
- **Gotowe!** Strona działa pod: `https://twoja-nazwa.github.io/nazwa-repo/`

---

## 🎨 Co możesz zmienić PÓŹNIEJ:

### Kolorystyka
**Plik:** `assets/css/style.css` (linia ~8)
```css
--primary: #dc2626;  /* Czerwony - zmień na swój kolor */
```

### Zdjęcia zespołu
**Folder:** `assets/images/team/`
- Dodaj: `owner.png`, `avatar1.png`, `avatar2.png` itd.
- Rozmiar: 200x200px

### Video w tle
**Folder:** `assets/videos/`
- Dodaj: `hero-bg.mp4`
- Max 10MB
- Lub zobacz: `VIDEO_INSTRUCTIONS.md`

### Frakcje
**Plik:** `index.html`
- Sekcja: `<section class="applications-section">`
- Dodaj/usuń frakcje według potrzeb

---

## 📚 Więcej informacji:

- **Pełna dokumentacja:** `README.md`
- **Personalizacja:** `CUSTOMIZATION.md`
- **GitHub Pages:** `GITHUB_PAGES.md`
- **Video instrukcje:** `VIDEO_INSTRUCTIONS.md`

---

## ✅ TO WSZYSTKO!

Twój panel jest gotowy do użycia! 🎉

**Minimum required:** Kroki 1-4 powyżej (5 minut)
**Recommended:** Dodaj zdjęcia zespołu i video (15 minut)
**Optional:** Pełna personalizacja (30-60 minut)

---

## 🆘 Pomoc

**Problem:** Strona nie działa na GitHub Pages
**Rozwiązanie:** Sprawdź Settings → Pages, poczekaj 2-3 minuty

**Problem:** CSS nie działa
**Rozwiązanie:** Sprawdź czy folder `assets` jest w repo

**Problem:** Nie działa łączenie z serwerem
**Rozwiązanie:** Sprawdź IP w `assets/js/main.js`

**Problem:** Video nie działa
**Rozwiązanie:** Zobacz `VIDEO_INSTRUCTIONS.md`

---

**Powodzenia! 🚀**
