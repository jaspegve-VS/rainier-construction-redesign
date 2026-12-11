# Rainier Construction: website redesign mockup

**Live preview:** https://jaspegve-vs.github.io/rainier-construction-redesign/ · **Reviewing this?** Start with [REVIEW.md](REVIEW.md).

A static, dependency-free redesign of [rainierconstructionllc.com](https://www.rainierconstructionllc.com/) for **Rainier Construction, LLC** (Gig Harbor, WA). Built with plain HTML, CSS and JavaScript so it opens in VS Code and runs anywhere.

It uses Rainier's real logo, project photos, brand red, services, process, FAQs and client testimonials from the current site. Nothing about licenses, reviews or awards was invented; anything still to verify is marked as a placeholder.

## Preview it in VS Code

1. Open this folder in VS Code (**File > Open Folder…**).
2. Install the recommended **Live Server** extension when VS Code prompts you (or search "Live Server" by Ritwick Dey in Extensions).
3. Right-click `index.html` and choose **Open with Live Server**. The site opens at `http://127.0.0.1:5500/`.

No Live Server? Double-click `index.html` to open it straight in your browser, or run `python -m http.server 8000` in this folder and visit `http://localhost:8000`.

## What's in the box

```
index.html            One-page site: hero, services, projects, about, process, reviews, service areas, FAQ, contact
assets/css/styles.css All styles (brand colors at the top in :root)
assets/js/main.js     Animations and interactions (no libraries)
assets/img/           Logo, favicon, OG share image and project photos (WebP, 800 px + 480 px)
assets/fonts/         Self-hosted Anton, Barlow and Barlow Condensed (latin, woff2)
robots.txt            Allows search engines and AI crawlers (GPTBot, ClaudeBot, PerplexityBot…)
sitemap.xml           Sitemap for Google/Bing
llms.txt              Plain-text company summary for AI assistants (LLMO/GEO)
site.webmanifest      App icon / theme color
CRITIQUE.md           Review of the current website
REVIEW.md             Reviewer guide: sources, intentional choices, known limitations, QA results
```

## Design direction

- **Look:** heavy condensed type (Anton, the font the current site already uses, plus Barlow Condensed), black and concrete fields, Rainier red from the logo, steel grid lines, angled "cut steel" buttons, a red "caution tape" ticker.
- **Motion:** hero headline rises in, slow hero zoom and parallax, scroll reveals, count-up stats, service rows that reveal a project photo following the cursor, draggable project rail, animated FAQ. Everything turns off for visitors who set "reduce motion".
- **Inspiration:** the BMB Kislitsa construction site on Awwwards was used for mood only (bold type, big numbers, industrial grid). Layout, code and content are original.

## SEO, GEO and LLM optimization built in

- Keyword-led `<title>` and meta description with city, services and phone.
- One real H1, logical H2/H3 outline, descriptive alt text on every image with project type and town.
- JSON-LD `@graph` with **GeneralContractor** (address, hours, phone, license, 20 cities in `areaServed`, service catalog, social `sameAs`), **Person** (Jeremy Nelson), **WebSite** and **FAQPage** (11 Q&As taken from the real FAQ page).
- A plain-language "who we are" paragraph and fact list near the top so AI answer engines can quote it directly.
- `llms.txt` and an AI-friendly `robots.txt`.
- Open Graph and Twitter cards with a 1200×630 share image.
- Fast: no frameworks, WebP photos with `srcset`, lazy-loaded images, preloaded hero, self-hosted preloaded fonts with fallback metrics (no layout shift).

## Before going live (placeholders and to-dos)

- [ ] **Robots meta:** switch `noindex, nofollow` back to `index, follow, max-image-preview:large` and remove the yellow preview bar (both marked in `index.html`).
- [ ] **Share image:** upload `assets/img/og-image.jpg` with the site so the `og:image` URL resolves.

- [ ] **Photos:** images were captured from the current site at about 800 px wide for this mockup. Swap in the original full-resolution files (1600–2000 px, WebP) for production.
- [ ] **Contact form:** the project survey is a front-end mockup. Connect it to the real survey (Squarespace form, Formspree, HubSpot, Jobber, etc.).
- [ ] **Member badges** (KBA, NAHB, Master Builders, Gig Harbor Chamber, Gig Harbor's Finest): confirm exact names and add the logos in the footer.
- [ ] **Google reviews:** add the Google Business Profile rating and review count only once verified. Don't add `AggregateRating` schema without a real source.
- [ ] **Hours:** the current site's schema says 8:00–3:00 but its text says 7:00–5:00. This mockup uses 7:00–5:00; confirm with the client and keep Google Business Profile matching.
- [ ] Optional next pages for SEO: one page per service and per key town (e.g. "ADU builder Gig Harbor", "Kitchen remodel Port Orchard").

## Brand

| Token | Value |
|---|---|
| Rainier red | `#B83030` (sampled from the logo) |
| Black | `#0E0E0E` |
| Concrete | `#E7E3DC` |
| Display font | Anton |
| UI font | Barlow Condensed / Barlow |
