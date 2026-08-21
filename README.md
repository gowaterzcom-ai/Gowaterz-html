# Gowaterz — Website

Static HTML/CSS/JS site, built for GitHub Pages. No build step — the contents of this
repo are the deployable site as-is.

Gowaterz is the consumer brand for **MRR Technology Solutions Private Limited**, a
Karnataka-born marine tourism company running premium yacht charters today and
building **Project Blue Horizon** — India's first indigenous hybrid solar yacht
platform — for tomorrow.

## Folder structure

```
index.html            Home
about.html             About / founders
experiences.html        Charter experiences
fleet.html               Fleet showcase
innovation.html          Project Blue Horizon (hybrid solar yacht platform)
contact.html              Enquiry form + destinations
assets/
  css/style.css           All site styling (design tokens at the top of the file)
  js/main.js                Nav toggle + image placeholder logic
  images/
    brand/
      logo-BUV-m6Ai.png      Full Gowaterz wordmark (nav + footer)
      gowaterz-icon.png        Icon-only crop, used as the favicon
    ...                       Real site photography — see checklist below
```

## Deploying to GitHub

Commit and push to the branch GitHub Pages is set to build from (repo root, no
subfolder). If the site is served on a custom domain, add a `CNAME` file back to the
repo root containing that domain.

## Design system

Dark, cinematic aesthetic: true-black ground, oversized Space Grotesk display type,
full-bleed vignetted photography on the hero and page headers, hairline-grid poster
cards, and a floating glass pill nav. Color tokens (blue primary, lavender accent) and
spacing/radius scale live at the top of `assets/css/style.css`.

## How the image placeholder system works

Every image on the site is a real `<img>` tag pointing at a file under
`assets/images/`. If that file is ever missing, a styled placeholder (icon + filename
+ recommended size) shows in its place automatically — no code needs to change.

**To replace a photo:** save the new file into `assets/images/` using the *exact*
filename from the table below.

**Why photos aren't cropped:** each image panel has a fixed aspect ratio (so the page
layout never jumps). Content-grid photos use `object-fit: contain` — the whole image
is always shown, letterboxed if needed. The hero and page-header banners use
`object-fit: cover` for full-bleed edge-to-edge coverage instead.

## Image checklist

| Filename | Used on | Recommended size (W×H) | Ratio |
|---|---|---|---|
| `hero-yacht-sunset-main.jpg` | Home hero | 2400×1000 | 21:9 |
| `experience-luxury-charter.jpg` | Home, Experiences | 1200×900 | 4:3 |
| `experience-sundowner-cruise.jpg` | Experiences hero + card | 2200×1000 / 1200×900 | 21:9 / 4:3 |
| `experience-private-event-prewedding.jpg` | Home, Experiences | 1200×900 | 4:3 |
| `experience-corporate-charter.jpg` | Home, Experiences | 1200×900 | 4:3 |
| `experience-resort-mobility.jpg` | Experiences | 1200×900 | 4:3 |
| `experience-family-escape.jpg` | Experiences | 1200×900 | 4:3 |
| `fleet-yacht-01-exterior.jpg` | Fleet hero + cards, Home | 2200×1000 / 1200×900 | 21:9 / 4:3 |
| `fleet-yacht-01-interior.jpg` | Home, Fleet | 1200×1800 | 2:3 |
| `fleet-yacht-02-exterior.jpg` | Home, Fleet | 1200×900 | 4:3 |
| `fleet-yacht-03-exterior.jpg` | Home, Fleet | 1200×900 | 4:3 |
| `gallery-guests-onboard-01.jpg` | Home, Fleet | 1200×900 | 4:3 |
| `gallery-guests-onboard-02.jpg` | Fleet | 1200×900 | 4:3 |
| `gallery-sunset-couple.jpg` | Fleet | 1200×900 | 4:3 |
| `gallery-aerial-yacht-01.jpg` | Fleet | 1200×900 | 4:3 |
| `innovation-hybrid-solar-yacht-render.jpg` | Home, Innovation hero | 2200×1000 / 1200×1500 | 21:9 / 4:5 |
| `innovation-composite-hull-closeup.jpg` | Innovation | 1200×1500 | 4:5 |
| `about-founders-preetham-michelle.jpg` | About hero | 2200×1000 | 21:9 |
| `about-story-karnataka-waters.jpg` | About | 1200×1500 | 4:5 |
| `destination-mangalore-coast.jpg` | About, Contact, Destinations | 1200×1500 / 1200×1600 | 4:5 / 3:4 |
| `destination-udupi-backwaters.jpg` | Destinations | 1200×1600 | 3:4 |
| `destination-karwar-coastline.jpg` | Destinations | 1200×1600 | 3:4 |
| `destination-goa-cruise.jpg` | Destinations | 1200×1600 | 3:4 |
| `team-preetham-pinto-portrait.jpg` | About — founders | 1000×1000 | 1:1 |
| `team-michelle-dsouza-portrait.jpg` | About — founders | 1000×1000 | 1:1 |
| `contact-marina-background.jpg` | Contact hero | 2200×800 | 21:8 |

All images above are currently in place under `assets/images/`.

## Known placeholders that still need real wiring

- **Contact form** (`contact.html`) is a static HTML form with no backend. Before
  launch, connect it to a form service (e.g. Formspree, Getform) or a small serverless
  function — GitHub Pages cannot process form submissions on its own.
- **Map** on the Contact page currently uses the Mangalore coast photo as a stand-in;
  swap for an embedded Google Maps iframe once you have the exact marina/office pin.

## Content sources

Copy is drawn from the MRR Technology Solutions concept note, business model note,
the ELEVATE 2026 pitch deck, and waterz.in (for tone/format reference). Geography is
scoped to Karnataka's coastline (Mangalore, Udupi, Karwar) as the primary focus, with
Goa and further expansion positioned as secondary/growth markets, per direction from
RIED.

## Version history

- **v1** — first draft: 6 pages, full navigation, placeholder images, initial brand
  palette + type.
- **v2** — Gowaterz rebrand (logo, favicon, brand text across all pages); real
  photography dropped in across every page, replacing all placeholders; full redesign
  to the current dark cinematic design system.
