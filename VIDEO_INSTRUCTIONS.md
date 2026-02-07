# Video w tle - Instrukcje

## Opcja 1: Dodaj własne video

1. Przygotuj video:
   - Format: MP4
   - Kodek: H.264
   - Rozdzielczość: 1920x1080 lub 1280x720
   - Długość: 10-30 sekund (będzie zapętlone)
   - Rozmiar: maksymalnie 10MB (limit GitHub)

2. Skompresuj video:
   - Użyj HandBrake, Clipchamp lub online-convert.com
   - Ustawienia: Bitrate 2-3 Mbps, 30fps
   - Usuń audio (niepotrzebne)

3. Umieść video:
   - Folder: `assets/videos/`
   - Nazwa: `hero-bg.mp4`

## Opcja 2: Użyj obrazu zamiast video

Jeśli nie chcesz video lub jest za duże:

1. Znajdź wysokiej jakości obraz (1920x1080)
2. Zapisz jako `assets/images/hero-bg.jpg`
3. W `index.html` zamień:

```html
<!-- Było: -->
<video class="hero-video" autoplay muted loop playsinline>
    <source src="assets/videos/hero-bg.mp4" type="video/mp4">
</video>

<!-- Zmień na: -->
<img src="assets/images/hero-bg.jpg" class="hero-video" alt="Background">
```

## Opcja 3: Usuń tło video/obrazu

Jeśli chcesz tylko gradient:

1. W `index.html` usuń całą sekcję `<video>` lub `<img>`
2. W `assets/css/style.css` znajdź `.hero-bg` i zmień:

```css
.hero-bg {
    position: absolute;
    inset: 0;
    z-index: 0;
    background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%);
}
```

## Opcja 4: Użyj YouTube video

1. Znajdź video na YouTube
2. Skopiuj ID video (np. `dQw4w9WgXcQ`)
3. W `index.html` zamień sekcję video na:

```html
<div class="hero-bg">
    <div class="hero-overlay"></div>
    <iframe 
        src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&playlist=dQw4w9WgXcQ"
        frameborder="0"
        allow="autoplay; encrypted-media"
        allowfullscreen
        style="position: absolute; top: 50%; left: 50%; min-width: 100%; min-height: 100%; width: auto; height: auto; transform: translate(-50%, -50%);">
    </iframe>
</div>
```

## Gdzie znaleźć darmowe video?

- **Pexels Videos**: pexels.com/videos
- **Pixabay**: pixabay.com/videos
- **Videvo**: videvo.net
- **Coverr**: coverr.co

Szukaj:
- "city night timelapse"
- "car driving night"
- "abstract red particles"
- "dark technology background"
- "cyberpunk city"

## Wskazówki:

✅ Video powinno być ciemne (żeby tekst był czytelny)
✅ Preferuj video z wolnym ruchem (mniej rozpraszające)
✅ Upewnij się że jest loopable (dobrze się zapętla)
✅ Zawsze testuj na mobile (może nie odtwarzać się automatycznie)

❌ Unikaj jaskrawych kolorów
❌ Nie używaj video z tekstem
❌ Nie używaj zbyt szybkich animacji

---

**Aktualny status:** Panel ma placeholder video tag, ale nie ma pliku video.
**Rekomendacja:** Dodaj własne video lub użyj obrazu (opcja 2).
