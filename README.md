# DVD VISUALS — website

A static, multi-page site for GitHub Pages. It has no build step and no dependencies. Everything editable lives in **one file**: `assets/js/site-config.js`.

> **Read `FLAGS-FOR-REVIEW.md` first.** It lists the pricing contradictions, the services awaiting approval, and the assets and keys needed before launch.

---

## Folder map

```
index.html                Home
about/                    About (founder, philosophy, capabilities, process, BTS)
services/                 All services (accordion)
services/<slug>/          One page per service
work/                     Portfolio grid with filters + showreel
work/project/?p=<slug>    Project detail page (filled from site-config.js)
packages/                 Monthly packages, comparison table, terms, FAQ
contact/                  Project inquiry form + consultation booking
404.html                  Custom "not found" page
assets/js/site-config.js  ← EDIT THIS: all content & settings
assets/js/components.js   Shared header, mobile menu, footer
assets/js/main.js         Section rendering + animations
assets/js/form.js         Inquiry form logic
assets/css/main.css       Design system (colors, type, components)
assets/img/  assets/video/  assets/fonts/
sitemap.xml  robots.txt  site.webmanifest  favicon.ico  .nojekyll
```

## Preview locally
Pages use folder links like `about/`, so double-clicking the files won't work. Run a tiny local server instead:

```bash
cd path/to/DVD-VISUALS
python3 -m http.server 8000
# then open http://localhost:8000/
```

## Everyday edits — `assets/js/site-config.js`
Open it in any text editor (or GitHub's web editor: press the pencil icon). Each section is labeled.

| To change… | Edit this section |
|---|---|
| Prices, package items, bonuses | `packages` |
| Comparison table | `comparison` (`true` = ✓, `false` = —) |
| Billing / inclusions text | `terms` |
| Services | `services` |
| FAQ | `faqs` |
| Process steps | `process` |
| Email, phone, Instagram, other socials | `brand` |
| Form dropdown options | `budgets`, `timelines`, `referralSources` |
| Founder name / bio | `founder` |
| Hero video, showreel, portrait, BTS photos | `media` |
| Booking link | `booking.url` |

Keep the quotes and commas. If a page goes blank after an edit, a missing comma or quote is the usual cause. Press F12 and the browser console will point to the line.

### Preview vs. launch mode
`settings.previewMode: true` shows placeholder projects and pending services, with labels. **Set it to `false` before going public.** Placeholders and unapproved services are then hidden automatically.

## Add a portfolio project
1. Put the media in `assets/img/work/` (JPG/WebP, about 2000px wide, under 400 KB each) and, optionally, `assets/video/` (MP4, H.264, muted preview under 4 MB).
2. In `projects`, copy one block and set `placeholder: false`. Fill in the title, client, category, text, deliverables, and these media fields:
   - `cover`: the grid thumbnail
   - `previewVideo`: plays on hover
   - `video`: an MP4 path **or** a YouTube/Vimeo URL
   - `gallery`, `bts`: lists of image paths
3. Give it a unique `slug`. Its page is `work/project/?p=your-slug`.
4. Delete the placeholder projects once you have real ones.

Only add real projects, and only with your clients' permission to show them.

## Connect the contact form
The form only reports success when the provider confirms delivery. With no key set, it says the form isn't connected and points visitors to Instagram.

**Web3Forms (recommended, free):**
1. Go to web3forms.com, enter the email where you want inquiries delivered, and confirm.
2. Copy the access key you receive.
3. Paste it into `form.web3formsKey` in `site-config.js`. The key is designed to be public, so it's safe in the code.
4. Send yourself a test inquiry from the live site.

**Formspree (alternative):** create a form at formspree.io, set `form.provider: "formspree"`, and paste the endpoint (`https://formspree.io/f/xxxx`) into `form.formspreeEndpoint`.

Package buttons link to `contact/?package=drop|monthly-kit|full-slate|custom`, and service buttons to `contact/?service=<slug>`. The form pre-fills itself from those links.

## Connect booking (Calendly etc.)
Paste your scheduling link into `booking.url`. The Contact page then shows a "Pick a time" button and an embedded scheduler. While it's empty, visitors can tick "I'd like a quick intro call" in the form instead.

## Hero video tips
Use a muted loop of 10–20 seconds, 1920×1080, H.264 MP4, under 8 MB, plus a JPG poster frame. Visitors who prefer reduced motion see the poster instead. Example compression:
`ffmpeg -i in.mov -an -vf scale=1920:-2 -c:v libx264 -preset veryfast -crf 26 -movflags +faststart hero-loop.mp4`

## Approving a pending service
1. Set `approved: true` in `site-config.js`.
2. Delete the `noindex` line in `services/<slug>/index.html`.
3. Add the page to `sitemap.xml`.

## Adding a brand-new service page
1. Copy any folder in `services/` and rename it to the new slug.
2. In the copy's `index.html`, update `<title>`, the meta description, the canonical/og URLs, the `<h1>`, and `data-slug="..."` on `<body>`.
3. Add a matching entry in `services` in `site-config.js`, and add the URL to `sitemap.xml`.

## Deploy to GitHub Pages (safely, on a branch first)
1. In your repo, create a branch named `redesign`.
2. Upload the contents of this folder to that branch. Keep the folder structure, and include `.nojekyll`.
3. Preview it locally (see above). When you're happy, merge `redesign` into `main`. Your current `index.html` is replaced on `main` only at this step, and git history keeps the old version.
4. Repo › Settings › Pages: **Deploy from a branch**, branch `main`, folder `/ (root)`.
5. The site will be at `https://dvdvisuals.github.io/DVD-VISUALS/`. HTTPS is automatic. Tick "Enforce HTTPS".
6. Submit `https://dvdvisuals.github.io/DVD-VISUALS/sitemap.xml` in Google Search Console.

**If you later use a custom domain** (e.g. dvdvisuals.com):
- In `404.html`, change the `/DVD-VISUALS/` paths to `/`.
- Update `settings.siteUrl` in `site-config.js`.
- Search and replace `https://dvdvisuals.github.io/DVD-VISUALS` in all HTML files, `robots.txt` and `sitemap.xml`.

All other links are relative, so they keep working.

## What's built in
- Responsive, mobile-first layouts with no horizontal overflow, tested at 390px and 1440px.
- Accessibility: semantic HTML, skip link, keyboard-operable dropdowns, accordions and menu, visible focus, labeled form fields with inline errors, and `prefers-reduced-motion` support. Motion and the page curtain switch off for reduced-motion users.
- SEO: unique titles and descriptions, canonical URLs, Open Graph/Twitter cards, LocalBusiness and FAQ structured data, sitemap and robots.txt. Pending service pages are `noindex`.
- Performance: self-hosted fonts (SIL OFL), lazy-loaded media, no tracking scripts, no frameworks.
- Motion: line-by-line heading reveals, scroll reveals, a text marquee, service accordions, hover video previews, process timeline progress, page-transition curtain and a showreel lightbox.
