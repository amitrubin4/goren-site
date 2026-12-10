# Goren — Galilean Kitchen (sample site)

A one-page sample website for a fictional chef's restaurant in the Upper Galilee.
Available in Hebrew (RTL), English and French, with a language switcher in the header.

All images and the hero video were generated with ImagineArt. The business, names,
reviews and prices are fictional, and the booking form doesn't send anything.

## Run locally

No build step — plain HTML, CSS and JavaScript:

```
python -m http.server 5517
```

Then open http://localhost:5517 (add `?lang=en` or `?lang=fr` to open in English or French).

## Files

- `index.html` — page markup (Hebrew is the default text)
- `i18n.js` — English and French translations, language switching
- `script.js` — navigation, menu tabs, gallery, testimonials, booking form
- `styles.css` — styles, including right-to-left / left-to-right handling
- `assets/` — images (WebP) and the hero video loop (MP4)
