# Manish & Eshika — Wedding Invitation

A single-page wedding invitation built with hand-drawn SVG art in an olive, ivory and gold rangoli theme.

Open `index.html` in a browser (or serve the folder locally) and click **Open Invitation** to begin.

## What's inside

```
index.html            page markup
css/styles.css        all styling, animation and responsive rules
js/main.js            door reveal, music, countdown, calendar and UI
assets/               artwork, couple photos, map and the background song
art/gen-art.mjs       regenerates the rangoli / divider / corner / leaf / map SVGs
```

- **Door preloader** — two rangoli-covered panels open like doors; the portraits then slide in from the left and right.
- **Background music** — a looping track (`assets/song.mp3`) that starts when the invitation is opened.
- **Countdown** — to 14 March 2027, 6:30 PM IST.
- **Five events** — Haldi, Mehndi, Sangeet, Wedding and Reception, each with its own illustration, palette and dress code.
- **Venue** — illustrated map, Google Maps directions link and copy-address button.
- **Couple portrait** — a full-width feature photo (`assets/both.png`) directly below the hero.
- **Extras** — save-the-date `.ics` download, falling petals, scroll reveals, mobile menu, image-saving guard, reduced-motion support and a print stylesheet.

## Personalising it

Most copy lives directly in `index.html`. The pieces that are wired to logic:

| What | Where |
| --- | --- |
| Wedding date / countdown target | `WEDDING_DATE` in `js/main.js` |
| Calendar file details | `initCalendar()` in `js/main.js` |
| Venue + Google Maps query | venue section of `index.html` and `initCopyAddress()` in `js/main.js` |
| Event names, days, times, dress codes | events section of `index.html` |
| Music track / volume | `assets/song.mp3` and `audio.volume` in `js/main.js` |
| Couple photos | `assets/groom.png`, `assets/bride.png`, `assets/both.png` |
| Colours and fonts | `:root` in `css/styles.css` |

The couple photos and event illustrations are bespoke artwork. Replace the photos with your own at the same 3:4 portrait ratio, or edit the SVGs directly.

Regenerate the geometric ornaments after changing their colours:

```bash
node art/gen-art.mjs
```

## Notes

- Google Fonts (Cormorant Garamond, Great Vibes, Jost, Marcellus) load from the network; the CSS includes serif/sans fallbacks if they are unavailable.
- Browsers only allow audio after a gesture, which is why the invitation opens on a button click.
- The copy-address button falls back to a legacy clipboard method if the Clipboard API is blocked.
- Images are guarded against right-click, drag and long-press saving. This stops casual downloading; screenshots, DevTools and direct asset URLs can never be fully blocked on a static site.
- Serving over `http://localhost` rather than opening the file directly is recommended for clipboard and download behaviour.

Made with love, laughter and a little bit of rangoli.
