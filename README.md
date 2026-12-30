# Velora Studios — Conversion-Driven Photography Studio Website

> *"Every Frame Tells a Story."*

A luxury, international, single-page website concept for **Velora Studios** — designed and engineered to solve the core business problems most photography studios face: **pricing confusion, slow DM-based booking friction, and missed inquiries.**

Built with **zero frameworks** — clean semantic HTML5, modern CSS, and vanilla ES6 JavaScript — showcasing business-focused UI/UX, transparent sales flow, accessibility, and fast asset performance.

---

## Business Problems Solved

| Studio Bottleneck | Solution Built Into This Site |
| :--- | :--- |
| **"How much do you charge?" DMs** | Interactive 3-tier **Packages & Pricing** grid (*Essential*, *Signature / Most Booked*, *Luxury Collection*) across all 4 shoot categories with transparent 30% deposit math. |
| **Visitors bouncing before enquiring** | **Live Quote Estimator** synced to the booking form + optional add-ons (*24-Hr Express Edits*, *Linen Album*, *2nd Photographer*, *Extra Outfit/Set*) that calculate total, deposit, and balance in real time. |
| **Slow booking confirmation** | Instant **Booking Reference Card** (`#VLR-2026-XXXX`) with itemized summary, one-click **Copy Summary**, and pre-filled **Continue on WhatsApp** handoff. |
| **Hesitation & common objections** | Calm 3-step **How Booking Works** section, **5.0★ client reviews**, case-study modals with deliverables/outcomes, and an accessible **FAQ accordion** answering deposit, turnaround, posing, travel, and rescheduling questions. |
| **Gallery visitors not converting** | Direct **`Book This Style`** CTA inside the full-screen Lightbox that jumps straight to booking with that category pre-selected. |

---

## Highlights & Tech Features

- **International Luxury Editorial Design:** Warm ivory (`#FAF7F2`), soft parchment (`#F3EDE3`), deep espresso (`#201813`), and muted champagne gold (`#A88958`), paired with `Cormorant Garamond` and `DM Sans`.
- **Full-Bleed Editorial Hero:** Restored widescreen hero with subtle trust metrics (`5.0★ Rating`, `48 hr Sneak Peeks`, `600+ Sessions`, `30% Deposit Locks Your Date`).
- **Diverse Global Portfolio:** Balanced gallery spanning weddings, traditional Nigerian ceremonies (Igba Nkwu, gele, aso-oke & agbada), pre-weddings, Sweet 16 & milestone birthdays, university inductions/convocations, corporate portraits, and couture/product campaigns.
- **Accessible & Modern Web APIs:** Native `<dialog>` modals with scroll containment & light-dismiss fallback, native `<details>` FAQ accordion, `:user-invalid` post-interaction form validation synced with `aria-invalid` and a polite live-region announcer, scroll-driven reveal animations with `IntersectionObserver` fallback, and `prefers-reduced-motion` support.
- **Performance Optimized:** Compressed local WebP photography (~1.7 MB total), `fetchpriority="high"` on the hero, `loading="lazy"` below the fold, custom SVG monogram favicon, and a `1200×630` Open Graph share cover (`og-cover.jpg`).

---

## Project Structure

```text
VELORA/
├── index.html          # Semantic HTML5 markup (11 sections + modal dialogs)
├── styles.css          # Mobile-first editorial design system & conversion UI
├── script.js           # Pricing tabs, live quote estimator, lightbox, validation
├── assets/
│   ├── favicon.svg     # Custom monogram SVG favicon
│   └── images/         # Optimized WebP photography + 1200×630 og-cover.jpg
├── .gitignore
├── LICENSE
└── README.md
```

---

## Run Locally

No build step or `npm install` needed. Serve the folder with any static server:

```bash
python3 -m http.server 4173
```

Open **http://localhost:4173/** in your browser.

---

## Note

This is a **portfolio concept website** for a fictional brand. Contact details (`bookings@velorastudios.com`, placeholder WhatsApp number `447700900000`) and payment/CRM steps are frontend-only demonstrations ready to be wired to a real backend, Stripe/Paystack deposit link, and studio WhatsApp line.

---

## Deploy

Works out of the box on **GitHub Pages** (`Settings → Pages → Deploy from branch main /root`), **Netlify**, or **Vercel** with zero build configuration.

## License

Released under the [MIT License](LICENSE).
