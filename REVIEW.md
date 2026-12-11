# Reviewer guide (for people and AI assistants)

This repository is a **concept redesign mockup** of [rainierconstructionllc.com](https://www.rainierconstructionllc.com/) for Rainier Construction, LLC (Gig Harbor, WA). It is not the live site. Use this file to tell intentional choices from real gaps.

- Preview: open `index.html` in a browser, or use VS Code Live Server (see README)
- Code: `index.html`, `assets/css/styles.css`, `assets/js/main.js`
- Critique of the current site: `CRITIQUE.md`

## Where the content comes from

Every business fact on the page comes from the current public website (home, /our-process, /faqs, /testimonials, footer and schema), checked December 2026:

| Fact | Source on current site |
|---|---|
| Services (5) and their descriptions | Home page and /get-started |
| Jeremy Nelson, Owner/President/GC, 25+ years | Home page, /our-process |
| WA license RAINIC*840B8 | Footer |
| Address, phone, email, hours 7am–5pm Mon–Fri | Contact/footer |
| 20 service-area towns in Pierce, Kitsap, Mason counties | Home page "Service areas" |
| 10-step process, 72-hour response, $2,500–$5,000 deposit | /our-process |
| 11 FAQ answers (insurance, warranty, financing, change orders…) | /faqs (two location/getting-started FAQs are built from /our-process and service-area content) |
| Three testimonials (Jill C., Chris & Kelly G., Molly H.) | /testimonials (Jill C.'s is an excerpt, marked with ellipses) |
| Project photos and captions | Home page gallery (alt text from the site's own alt text) |

Nothing was invented: no star ratings, review counts, awards, years in business, project counts or price ranges.

## Intentional choices (not bugs)

- **`<meta name="robots" content="noindex, nofollow">`** is on purpose. A preview copy (local or any test host) must not compete with or impersonate the real site in search. Lighthouse SEO therefore shows 69 on the preview; with the launch value (`index, follow`, see the comment in `<head>`) it scores **100**.
- **Canonical URL points to rainierconstructionllc.com**, the intended production home.
- **Yellow "Concept redesign mockup" bar** at the top is for the preview only.
- **og:image / twitter:image** use absolute URLs on the production domain, so link-preview cards only work once the site is deployed there.
- **Contact form does not send.** It validates and shows a "preview only" message. It needs a real endpoint (the client's existing survey, Formspree, HubSpot, etc.). This avoids test submissions reaching the business.
- **Animations are skipped for automated browsers** (`navigator.webdriver`), `prefers-reduced-motion`, and print, so screenshots and crawlers see all content.
- **No `AggregateRating` or `Review` schema.** Google ignores self-serving reviews in LocalBusiness markup and there is no verified rating source yet.
- **Single page.** All content is on one URL for the mockup. Per-service and per-town pages are the recommended next SEO step (see README).

## Known limitations

- **Photo resolution:** the client's originals on the current site top out around 1,000–1,500 px. The mockup uses 800 px (and 480 px for small screens). Production should use original full-resolution files.
- **Member badges** (KBA, NAHB, Master Builders, Gig Harbor Chamber, Gig Harbor's Finest) appear on the current site but exact names and award wording weren't verified, so they're a labeled placeholder in the footer.
- **Hours conflict on the current site:** its schema says 8:00–3:00 and its page text says 7:00–5:00. The mockup uses 7:00–5:00; confirm with the client.
- **No real-world geo coordinates** in schema (not published by the client); add once confirmed with Google Business Profile.

## Quality checks run

| Check | Result |
|---|---|
| Lighthouse desktop (local) | Performance 100, Accessibility 100, Best Practices 100, SEO 100 with launch robots meta (69 with preview noindex) |
| Lighthouse mobile (local, no gzip/cache) | Performance ~89, Accessibility 100, Best Practices 100 |
| Cumulative Layout Shift | ≈0 (self-hosted fonts with preload and fallback metrics; hero anchored to top) |
| HTML validation (html-validate recommended rules) | 0 errors |
| JSON-LD | Parses; GeneralContractor, Person, WebSite, FAQPage. FAQ schema text is generated from the visible FAQ so they match exactly |
| Broken links / anchors / images | None |
| Console errors | None |
| Horizontal overflow at 390 px and 1440 px | None |
| Interaction tests (Puppeteer) | Mobile menu opens/closes, project carousel scrolls, FAQ opens one at a time, form validation and preview message |

## Accessibility notes

Skip link, one H1, ordered headings, alt text on all content images, labeled form fields with autocomplete, 44 px+ touch targets, visible focus outlines, keyboard-scrollable carousel (arrow keys), native `<details>` FAQ, reduced-motion support.
