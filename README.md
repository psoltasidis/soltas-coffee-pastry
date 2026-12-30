# Soltas Coffee & Pastry

Static bilingual (`EL` / `EN`) website for **Soltas Coffee & Pastry** in Pylaia, East Thessaloniki, built for GitHub Pages hosting with an editorial craft showcase, lookbook gallery, and a newest-first custom cake feed.

## Overview

* **Business:** Soltas Coffee & Pastry
* **Address:** Grigoriou Lampraki 230, 55534 Pylaia, East Thessaloniki (`40.6112° N, 22.9864° E`)
* **Hours:** Monday – Saturday, 07:00 – 21:00 (with Athens-time open/closed indicator)
* **Mobile / Viber:** `+30 6974700602`
* **Landline:** `+30 2310 920 688`
* **Contact Form Routing:** Email (`mailto:info@soltaspastry.gr`) & Viber (`+30 6974700602`)
* **Socials:** Instagram `@soltaspastry`, TikTok `@soltas.pastry`, Facebook `SoltasCoffeePastry`
* **Repository:** `psoltasidis/soltas-coffee-pastry` (`main` branch, root deployment)

## Project Structure

```text
.
├── index.html                        # 4-view application shell (Home, Craft, Gallery, Contact)
├── styles.css                        # Obsidian & warm alabaster styling, film grain, mobile hardening
├── app.js                            # EL/EN dictionary, gallery lightbox, Viber/Email inquiry & studio logic
├── cakes.js                          # Dynamic cake dataset (sorted newest-first)
├── update-cakes.ps1                  # PowerShell helper for local folder cake updates
├── images/
│   └── cakes/                        # Custom cake photographs
└── .github/
    └── workflows/
        └── update-cakes.yml          # Rebuilds cakes.js on image changes in images/cakes/
```

## Key Features

* **Bilingual Engine (`EL | EN`):** Persists the selected language in `localStorage` (`soltas_lang`) and translates navigation, editorial copy, gallery captions, dynamic cake category badges, and contact flows.
* **Cinematic Presentation:** Full-bleed ambient hero backdrop with Ken Burns motion, scroll progress bar, staggered scroll reveals, and a crop-aware lightbox viewer.
* **Direct Viber & Email Inquiry Flow:** Pre-fills structured multi-line inquiries for either `mailto:info@soltaspastry.gr` or Viber (`viber://chat?number=%2B306974700602`, with automatic clipboard backup and URI-safe slash encoding) without exposing raw email addresses on the page.
* **Newest-First Custom Cake Feed:** Combines `window.SOLTAS_CAKES` with browser-stored additions/removals and sorts entries in descending order by date, translating category tags dynamically between Greek and English.
* **Owner Cake Studio:**
  * Unlock via URL hash `#admin` (or `?admin=1`) or keyboard shortcut `Ctrl+Shift+A` / `Cmd+Shift+A`.
  * Add photos (compressed client-side for `localStorage`) with localized Greek/English category tags, remove entries, reset overrides, or export an updated `cakes.js` file.

## Local Preview

Because `app.js` and `cakes.js` are loaded as local static assets, serve the folder over HTTP rather than relying only on `file://` if you want to test browser caching and asset paths accurately:

```bash
# Python
python -m http.server 8080

# Node (npx)
npx serve .
```

## GitHub Pages & Custom Domain (`soltaspastry.gr`)

1. Publish from the `main` branch at `/ (root)` in **Settings → Pages**.
2. Set `soltaspastry.gr` as the **Custom domain** so GitHub maintains the `CNAME` file at the repository root.
3. In the DNS zone for `soltaspastry.gr` (at Papaki), remove conflicting default parking `A` records and configure:
   * Root `A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   * `www` `CNAME` record: `psoltasidis.github.io.`
4. After `.gr` delegation and DNS propagation complete, re-run the DNS check in **Settings → Pages** and enable **Enforce HTTPS**.

## Managing Cake Photos

* **Automated workflow:** Upload or delete images in `images/cakes/` on GitHub so `.github/workflows/update-cakes.yml` regenerates `cakes.js`.
* **Local scripting:** Use `update-cakes.ps1` when preparing updates from a local Windows folder.
