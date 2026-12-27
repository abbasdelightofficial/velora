# Velora Studios — Photography Studio Website

> *"Every Frame Tells Forever."*

A responsive, single-page website concept for **Velora Studios**, a modern photography studio offering Sweet 16 & birthday shoots, pre-wedding & engagement pictures, weddings, portraits, graduations, private events, and brand photography.

Built with **zero frameworks** — pure semantic HTML5, modern CSS, and vanilla ES6 JavaScript — to demonstrate editorial layout design, responsive craftsmanship, accessibility, and fast asset performance.

---

## Note

This is a **portfolio concept website** created for a fictional photography brand. The contact details (`hello@velorastudios.com`, `+1 (555) 234-8901`) and social links are placeholders, and the booking/updates forms run purely in the browser (no backend required).

---

## Highlights & Features

- **Editorial Design System:** Warm ivory (`#FAF7F2`), soft parchment (`#F3EDE3`), deep espresso (`#201813`), and muted champagne gold (`#A88958`), paired with `Cormorant Garamond` and `DM Sans`.
- **Responsive Navigation:** Fixed split-balanced header that transitions from transparent over the hero to frosted warm ivory on scroll, plus a full-screen mobile `<dialog>` drawer.
- **Filterable Portfolio & Lightbox:** Asymmetric responsive photo grid with category tabs (`All Shoots`, `Birthdays`, `Pre-Wedding & Weddings`, `Portraits`, `Events`, `Brands`) and a full-screen keyboard-accessible lightbox (`←`, `→`, `Esc`, and light-dismiss).
- **Interactive Services Section:** Accordion packages (*Birthday & Sweet 16*, *Pre-Wedding & Weddings*, *Portraits, Graduation & Family*, *Events & Brand Shoots*) synced to a sticky desktop preview image and inline mobile photography. Clicking any *"Book..."* link jumps to the booking form and pre-selects that shoot type.
- **Featured Stories Modals:** High-contrast espresso showcase where each shoot opens a detailed `<dialog>` card with setting, turnaround, and story notes.
- **Client Reviews Carousel:** Accessible quote slider with dot/arrow navigation, numeric counter, and auto-pause on hover or focus.
- **Accessible Form Validation:** Post-interaction validation using CSS `:user-invalid` synchronized with `aria-invalid`, `aria-describedby`, a polite live-region announcer, and a JavaScript fallback for older browsers.
- **Performance & Motion:** Optimized local WebP photography (cut from ~7.7 MB down to ~1.6 MB), `fetchpriority="high"` on the hero image, `loading="lazy"` below the fold, native `<dialog>` scroll containment, scroll-driven reveal animations with `IntersectionObserver` fallback, and full `prefers-reduced-motion` support.

---

## Project Structure

```text
VELORA/
├── index.html          # Semantic HTML5 markup for all 9 sections & modal dialogs
├── styles.css          # Mobile-first CSS design system & responsive layouts
├── script.js           # Vanilla ES module (filtering, modals, carousel, validation)
├── assets/
│   ├── favicon.svg     # Custom monogram SVG favicon
│   └── images/         # Optimized WebP photography + 1200×630 og-cover.jpg
├── .gitignore
├── LICENSE
└── README.md
```

---

## Run Locally

No build step or package installation needed. Clone the repo and serve the folder with any static server:

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
python3 -m http.server 4173
```

Then open **http://localhost:4173/** in your browser.

---

## Deploy

Works out of the box on any static host:

- **GitHub Pages:** Repo Settings → Pages → Deploy from branch `main` (`/root`).
- **Netlify / Vercel:** Connect the repository with no build command and publish directory `.`.

---

## Tech Stack

- **HTML5** (semantic landmarks, native `<dialog>`, ARIA roles & live regions)
- **CSS3** (custom properties, Grid/Flexbox, `clamp()`, scroll-driven animations, `:user-invalid`, `overscroll-behavior`)
- **JavaScript (ES6 Module)** (progressive enhancement, zero external libraries)
- **Google Fonts** (`Cormorant Garamond`, `DM Sans`)

---

## License

Released under the [MIT License](LICENSE).

