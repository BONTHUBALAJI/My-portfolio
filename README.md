# My portfolio — Balaji Bonthu

A paper-desk portfolio: a folding-paper hero, a pinned pile of work sheets, a green cutting-mat About section with draggable notes, a flight-path timeline, and a letter/airmail contact form.

Built with plain HTML, CSS and JavaScript (no build step). Animations use GSAP + ScrollTrigger and smooth scrolling uses Lenis, loaded from CDN.

## Files

- `index.html` — the one-page home (fold hero, statement, work, about, timeline, contact)
- `flat.html` — the "laid flat" plain version (press `F` on the desktop page, or the button in the header)
- `work/python-mini-projects.html` — the project sheet
- `404.html` — not-found page
- `styles.css` — all styles
- `app.js` — interactions
- `assets/photo.jpg` — profile photo

## Run locally

Open `index.html` in a browser, or:

```sh
python3 -m http.server 8000
# then http://localhost:8000
```

## Deploy

Hosted with GitHub Pages from the `main` branch root:
`https://bonthubalaji.github.io/My-portfolio/`

Any static host works the same way (Netlify, Vercel, Cloudflare Pages), no build command needed.

## Edit content

All text lives in `index.html` (and `work/python-mini-projects.html` for the project page). Colors and fonts are CSS variables at the top of `styles.css`. Swap `assets/photo.jpg` to change the picture.
