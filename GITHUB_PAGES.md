# 🚀 Szybki Start - GitHub Pages

## Wrzucenie strony na GitHub Pages w 5 minut

### 1. Utwórz repozytorium GitHub

1. Zaloguj się na GitHub.com
2. Kliknij "New repository" (zielony przycisk)
3. Nazwa: `regnum-panel` (lub dowolna inna)
4. Publiczne repozytorium
5. **NIE** zaznaczaj "Add a README file"
6. Kliknij "Create repository"

### 2. Wrzuć pliki na GitHub

**Opcja A: Przez terminal (zalecane)**

```bash
cd regnum-panel
git init
git add .
git commit -m "Initial commit - REGNUM Panel"
git branch -M main
git remote add origin https://github.com/TWOJA-NAZWA/regnum-panel.git
git push -u origin main
```

**Opcja B: Przez GitHub Desktop**

1. Otwórz GitHub Desktop
2. File → Add Local Repository
3. Wybierz folder `regnum-panel`
4. Commit changes
5. Publish repository

**Opcja C: Przeciągnij i upuść (dla małych zmian)**

1. W repozytorium na GitHub kliknij "uploading an existing file"
2. Przeciągnij wszystkie pliki
3. Commit changes

### 3. Włącz GitHub Pages

1. W repozytorium przejdź do **Settings** (zakładka na górze)
2. W menu po lewej kliknij **Pages**
3. W sekcji "Source":
   - Branch: wybierz `main`
   - Folder: wybierz `/ (root)`
4. Kliknij **Save**
5. Poczekaj 1-2 minuty

### 4. Sprawdź stronę

Twoja strona będzie dostępna pod adresem:
```
https://TWOJA-NAZWA.github.io/regnum-panel/
```

GitHub wyświetli ten link na górze strony Settings → Pages.

## 🔧 Aktualizacja strony

Każda zmiana wymaga:

```bash
git add .
git commit -m "Opis zmian"
git push
```

Strona zaktualizuje się automatycznie w ciągu 1-2 minut.

## 🌐 Własna domena (opcjonalnie)

Jeśli masz domenę (np. `panel.regnum.pl`):

### W GitHub:
1. Settings → Pages → Custom domain
2. Wpisz: `panel.regnum.pl`
3. Kliknij Save

### U dostawcy domeny (np. OVH, home.pl):
Dodaj rekord DNS:
```
Type: CNAME
Name: panel
Value: TWOJA-NAZWA.github.io
TTL: Auto
```

Poczekaj 15-30 minut na propagację DNS.

## ❓ Najczęstsze problemy

### Strona nie działa (404)
- Sprawdź czy GitHub Pages jest włączony (Settings → Pages)
- Sprawdź czy branch to `main` a nie `master`
- Poczekaj 2-3 minuty po pierwszym wrzuceniu

### Zmiany nie widać
- Wyczyść cache przeglądarki (Ctrl+Shift+R)
- Poczekaj 2-3 minuty
- Sprawdź czy zmiany są na GitHubie

### CSS/JS nie działa
- Sprawdź ścieżki w index.html (czy są relatywne)
- Upewnij się że folder `assets` jest w repo

### Video nie działa
- Pliki video mogą być za duże dla GitHub (max 100MB)
- Rozważ hosting video na YouTube lub Vimeo
- Lub usuń video i użyj obrazu tła

## 💡 Porady

1. **Testuj lokalnie przed wysłaniem:**
   - Otwórz `index.html` w przeglądarce
   - Sprawdź czy wszystko działa

2. **Kompresuj zdjęcia:**
   - Używaj TinyPNG.com
   - Maksymalnie 200KB na zdjęcie

3. **Regularnie rób backup:**
   ```bash
   git add .
   git commit -m "Backup $(date)"
   git push
   ```

4. **Używaj opisowych commitów:**
   ```bash
   git commit -m "Dodano nową frakcję: Sheriff"
   git commit -m "Zmieniono kolor na niebieski"
   git commit -m "Naprawiono bug w formularzu"
   ```

## 📱 Testowanie responsywności

Przed wrzuceniem sprawdź na:
- Desktop (1920x1080)
- Tablet (768x1024)
- Mobile (375x667)

W Chrome: F12 → Toggle device toolbar

---

**Gotowe! Twoja strona jest online! 🎉**
