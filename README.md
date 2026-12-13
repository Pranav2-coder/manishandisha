# Manish & Eshika — Wedding Invitation

A single-page wedding invitation built with hand-drawn SVG art in an olive, ivory and gold rangoli theme.

Open `index.html` in a browser (or serve the folder locally) and click **Open Invitation** to begin.

## What's inside

```
index.html            page markup
css/styles.css        all styling, animation and responsive rules
js/main.js            door reveal, music, countdown, RSVP, calendar and UI
assets/               SVG artwork (portraits, rangoli, icons, map, favicon)
art/gen-art.mjs       regenerates the rangoli / divider / corner / leaf / map SVGs
```

- **Door preloader** — two rangoli-covered panels open like doors; the portraits then slide in from the left and right.
- **Background music** — an original ambient piece generated live with the Web Audio API (sitar-like plucks, tanpura drone and bells). No audio file to host.
- **Countdown** — to 12 December 2026, 6:30 PM IST.
- **Five events** — Haldi, Mehndi, Sangeet, Wedding and Reception, each with its own illustration, palette and dress code.
- **Venue** — illustrated map, Google Maps directions link and copy-address button.
- **RSVP** — client-side validation and a thank-you state. Responses are saved to `localStorage` only.
- **Extras** — save-the-date `.ics` download, falling petals, scroll reveals, mobile menu, reduced-motion support and a print stylesheet.

## Personalising it

Most copy lives directly in `index.html`. The pieces that are wired to logic:

| What | Where |
| --- | --- |
| Wedding date / countdown target | `WEDDING_DATE` in `js/main.js` |
| Calendar file details | `initCalendar()` in `js/main.js` |
| Venue + Google Maps query | venue section of `index.html` and `initCopyAddress()` in `js/main.js` |
| RSVP deadline / contact | RSVP section of `index.html` |
| Event names, times, dress codes | events section of `index.html` |
| Music volume | `VOLUME` in `js/main.js` |
| Colours and fonts | `:root` in `css/styles.css` |

The couple portraits (`assets/groom.svg`, `assets/bride.svg`) and event illustrations are bespoke SVGs. Replace them with your own transparent-background art at the same aspect ratio, or edit the SVGs directly.

Regenerate the geometric ornaments after changing their colours:

```bash
node art/gen-art.mjs
```

## Notes

- Google Fonts (Cormorant Garamond, Great Vibes, Jost, Marcellus) load from the network; the CSS includes serif/sans fallbacks if they are unavailable.
- Browsers only allow audio after a gesture, which is why the invitation opens on a button click.
- The copy-address button falls back to a legacy clipboard method if the Clipboard API is blocked.
- RSVPs are **not sent to a server**. To collect real responses, post the form data to a service (Formspree, Netlify Forms, Google Apps Script, etc.) inside the submit handler in `initRSVP()`.
- Serving over `http://localhost` rather than opening the file directly is recommended for clipboard and download behaviour.

Made with love, laughter and a little bit of rangoli.
