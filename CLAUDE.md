# Tattoosh website: handover notes for Claude

Read this before working on the site. Last updated 14 December 2026.

## The business
- **Tattoosh**: airbrush tattoos, airbrush face painting, biodegradable glitter and a "DIY corner" (temporary hair colour, UV body paint, biodegradable glitter, henna cones, face gems) at UK music festivals.
- Started as a street stall in **Cardiff city centre in 2005**. First festival season **2007** (first festival: **Witchwood**). **2027 is the 20th festival season** ("festivanniversary", a deliberate made-up word).
- Motto: **"Better fake than sorry!"**
- Festivals to list (home page): Latitude, Kendal Calling, Rock & Roll Circus, Reading Festival, Leeds Festival.
- Contact: **contact@tattoosh.com** · Instagram **@_tattoosh** (https://www.instagram.com/_tattoosh)
- Footer legal line: "Tattoosh is a trading name of Encircle Development."
- Owner: Rami (writes in English; Israel time zone).

## Where things live
- **GitHub repo:** `Tattoosh/tattoosh-website` (renamed from `tattoosh00/tattoosh-website`), branch `main`. Public. Pushing to `main` = publishing.
- **Live site:** https://www.tattoosh.com and https://tattoosh.com, served by a **Cloudflare Worker named `tattoosh-website`** (both domains added as Custom domains, DNS records of type "Worker"). Still to confirm: that the Worker auto-deploys from GitHub (Cloudflare → Workers & Pages → tattoosh-website → Settings → Builds). After a push, check for a Cloudflare build check on the commit.
- **GitHub Pages** is also switched on (preview at https://tattoosh.github.io/tattoosh-website/, formerly tattoosh00.github.io). It is optional now.
- **Source material on Rami's Mac (Dropbox):**
  `~/Library/CloudStorage/Dropbox/Tattoosh(Google Drive)/Tattoosh/Promotional Displays/WebSite Material/`
  - `pictures for gallery/`: gallery photos (already added)
  - `The team/`: crew photos (already added, "Meet the team")
  - `pictures for timeline/`: Our Story timeline photos (2005–2010 done; more to come)
  - `tattoosh-static-site/`: an older local copy of the site (out of date; GitHub is the master copy)
  - Brand files: `Gemini_Generated_Image_*` banners, `Tattoo-Style 20 Years Celebration Emblem.png`
  Files there are often Dropbox "online-only"; staging them downloads them.

## How the site is built
Plain static HTML/CSS/JS, no build step, no framework. Upload as-is.

| File | Page |
|---|---|
| `index.html` | Home: hero banner, intro + one centred "See our work" button, ticker, "Where art meets the festival spirit" (text + 4-photo polaroid pile that pulls out on hover/tap), "Pick your poison (it washes off)" (3 cards: Airbrush tattoos / Face painting & glitter / Our DIY corner), 20-years badge, Festivals we love, photo strip, quick questions FAQ, Join-the-crew band |
| `gallery.html` | Two buttons only: **Gallery** (default) and **Meet the team**. Masonry grid + full-screen viewer |
| `about.html` | Our Story: "From Cardiff to the fields" text, **Our journey** timeline 2005–2027 with 2 photo slots per year, values, motto quote, short history of tattoos |
| `join-us.html` | Join the Crew + application form |
| `contact.html` | Contact details + message form |
| `thanks.html`, `404.html` | Form thank-you page, not-found page |

- **Menu (identical in every page's header):** Home · Gallery · Our Story · Join the Crew · Contact (red button). The footer repeats the page links. When changing the menu or footer, change **all** pages.
- **The "Book Us" page (events.html) was deliberately removed** along with every link to it. Don't bring it back.
- `assets/css/style.css`: colours/fonts in `:root` (ink #0e0d0c, paper/cream #f3ead8, red #e11d25, gold #eaa93a). Fonts from Google Fonts: Pirata One (headings), Yellowtail (script), DM Sans (body).
- `assets/js/main.js`: mobile menu, scroll reveal (`.reveal` → `.in`), home photo strip, gallery buttons + lightbox, timeline photo slots.
- `assets/js/gallery-data.js`: **the gallery list**. Each photo: `{ src, alt, tags, feature? }`. Tags: `tattoos`, `festival`, `stall`, `faces`, `team`. Photos tagged `team` show **only** under "Meet the team"; everything else shows under "Gallery". `feature: true` = shown in the home page strip (4 max).
- `images/gallery/`: gallery photos (resized to ≤1400px, JPEG q≈85, descriptive kebab-case names).
- `images/timeline/`: timeline photos named `YEAR-1.jpg` / `YEAR-2.jpg` (square crop, 800×800). A slot shows the photo automatically if its file exists, otherwise a "Photo coming soon" placeholder. Years: 2005 2007 2008 2010 2015 2016 2018 2021 2023 (2027 shows the 20-years emblem; 2020 was removed at Rami's request). A slot can also hold a short silent looping clip: `YEAR-N.mp4` (square, ~6–8 s, <1 MB, no audio) + `YEAR-N-poster.jpg`, written into about.html as a `<video>` in a `tl-photo tl-video` figure (2015-2 and 2023-2 are clips). main.js plays clips only while on screen and not at all for reduced-motion users.
- `images/brand/`: logo (cut out of the banner), favicons, 20-years emblem, OG image. `images/hero/`: home hero banner (desktop + mobile versions).
- **Forms** (contact, crew application) post to FormSubmit (`https://formsubmit.co/contact@tattoosh.com`) and redirect to `https://www.tattoosh.com/thanks.html`. The first live submission sends an activation email to contact@tattoosh.com, which must be clicked once.
- `_headers` (Cloudflare caching/security), `robots.txt`, `sitemap.xml` (keep in sync with the pages), `site.webmanifest`, `README.md` (owner-facing how-to).

## How Rami likes to work
- He sends text in chat and asks to "check spelling and tweak if you see fit". Use **UK English**, keep his voice and humour, make light edits, and **tell him exactly what you changed** (spelling fixes and wording changes listed briefly).
- He sends photos in chat or puts them in a Dropbox folder. Resize/crop them to fit, describe each in the `alt` text, and **never put people's names** in alt text.
- Before publishing, **check the page at desktop (1366px) and phone (390px) width** with a screenshot, and fix layout problems.
- "Publish" = commit and push to `main`. Commit messages short; end with the session's attribution lines.
- Keep replies short and practical. He is not a developer: give click-by-click steps for anything he must do (GitHub, Cloudflare, DNS).
- Don't recreate or download third-party logos (festival logos are only added if Rami supplies official files).

## Done so far (highlights)
- Full site built and live on tattoosh.com via Cloudflare; GitHub as master copy.
- Home "Pick your poison" photos: angel-wings back tattoo composited onto a lightly blurred festival-field background (`angel-wings-back.jpg`), face-paint-with-sunglasses, straightened DIY-corner stall photo.
- Gallery: 34 customer/stall photos + 13 crew photos.
- Our Story: new text and photo timeline; all years filled (2005–2023), with video clips in 2015 and 2023 (the 2008 "FileJuicer" watermark was cropped out).
- DNS issue on 11 Dec: www.tattoosh.com showed NXDOMAIN only on Rami's ISP (Bezeq, 194.90.0.1) because of a cached "doesn't exist" answer. Cloudflare's records were correct, and it cleared on its own.

## Still to do
1. **If not already done:** push the Our Story timeline update (14–15 Dec, committed locally; push was refused because the Claude GitHub App wasn't installed on the Tattoosh account). Make sure the timeline update (about.html, style.css, main.js, images/timeline/*) is on GitHub. It was prepared in the previous chat but could not be pushed there (handed over as `tattoosh-website-update.zip`).
2. Confirm Cloudflare auto-deploys from GitHub.
3. Optional ideas Rami hasn't asked for yet: festival logos (needs official files), the short video `pictures for gallery/IMG_2458.mov` (12 MB .mov; would need converting to a small web clip), checking the FAQ answers (how long tattoos last, removal) match how Tattoosh works.
