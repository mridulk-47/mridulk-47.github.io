# Academic Portfolio

A production-ready, static academic portfolio built with **Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion**. All content lives in `/content` and is parsed at build time — the UI is generated from data, so you can maintain this site for decades without touching component code.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export -> ./out
npm run typecheck
npm run lint
```

## Project layout

```
content/                  # ALL editable content (no code required)
  config.toml             # identity, links, metrics, accent color, motion
  publications.bib        # BibTeX database (Zotero/Scholar export -> paste)
  research.json           # research thrust cards
  projects.json           # funded projects
  awards.json             # awards & honors (timeline)
  achievements.json       # talks, keynotes, media, recognitions
  teaching.json           # courses taught
  service.json            # editorial / committees / review / outreach
  news.json               # dated news items
  qualifications.json     # education history
public/                   # headshot.svg, cv.pdf, papers/*.pdf, og-image.png
src/
  app/                    # routes: / and /publications (+ robots, sitemap, icon)
  components/             # UI components (rarely need edits)
  lib/                    # types.ts, content.ts loaders, publications.ts parser
  styles/tokens.css       # design tokens
scripts/gen-assets.cjs    # regenerates placeholder PDFs / og-image
```

## Common edits (no UI code needed)

### Change name, title, institution, links, colors, motion
Edit **`content/config.toml`** only. Everything — profile panel, metadata, JSON-LD, footer links — updates automatically.

- `accent_color` — any hex color; soft/strong variants are derived automatically.
- `motion_intensity` — `"subtle" | "moderate" | "expressive"`. Visitors can also override it via `localStorage["motion-intensity"]`.
- `links.cv_pdf` — path to your CV in `/public` (default `/cv.pdf`).
- `photo` — path to headshot in `/public` (default `/headshot.svg`).

### Update metrics (do this yearly)
In `config.toml` → `[metrics]`: `h_index`, `citations`, `i10`, `funded_projects`. Numbers animate on load via NumberFlow.

### Add a publication
1. Export BibTeX from Zotero or Google Scholar.
2. Paste the entry at the bottom of **`content/publications.bib`**.
3. Add custom fields as needed:
   - `selected = {true}` → appears on the homepage "Selected Publications".
   - `status = {Under Review}` → shows an "Under Review" badge (default: Published).
   - `pdf = {/papers/yourfile.pdf}` → put the PDF in `public/papers/` and link it here.
   - `code = {https://github.com/...}`, `doi`, `url`, `abstract` — all optional.
4. Entry types map automatically: `@article`→Journal, `@inproceedings`→Conference, `@inbook/@incollection`→Book Chapter, `@unpublished/@misc`→Preprint, `@dataset`→Dataset.
5. First-author detection is automatic (matches your name in `config.toml`).

### Add a project — `content/projects.json`
```json
{
  "id": "my-project",
  "title": "Project title",
  "role": "PI",
  "funder": "National Science Foundation",
  "amount": "$500,000",
  "period_start": "2025-01",
  "period_end": "2028-12",
  "description": "One-paragraph description.",
  "links": [{ "label": "Code", "url": "https://github.com/..." }],
  "tags": ["machine learning", "uncertainty"]
}
```
`role` accepts `"PI"`, `"Co-PI"`, or `"Collaborator"` (other strings render as neutral badges). `period_end` may be `null` for ongoing work.

### Add an award — `content/awards.json`
```json
{ "id": "award-1", "title": "NSF CAREER Award", "organization": "NSF", "year": 2026, "category": "Research", "description": "Details…" }
```
Sorted newest-first automatically.

### Add an achievement — `content/achievements.json`
For recognitions, invited talks, keynotes, media features (kept separate from awards):
```json
{ "id": "talk-1", "title": "Invited Talk at ICML", "description": "Details…", "year": 2026, "category": "Invited Talk" }
```
`category` is a free-form badge label.

### Add a course — `content/teaching.json`
```json
{ "id": "cs999", "course": "CS 999: Topics in ML", "level": "Graduate", "institution": "Northbridge University", "year": "2026–2027", "role": "Instructor", "description": "Details…" }
```
Grouped by `institution` automatically.

### Add service — `content/service.json`
```json
{ "id": "svc-1", "role": "Area Chair", "organization": "NeurIPS", "year_start": 2026, "year_end": null, "category": "Program Committee" }
```
`year_end: null` renders as "present". Categories are grouped in fixed order: Editorial, Program Committee, Grant Review, University Service, Outreach — put entries in one of these for best display.

### Add news — `content/news.json`
```json
{ "date": "2026-01-15", "text": "Paper accepted at ICML.", "link": "https://…" }
```
`link` may be `null`. Latest 5 shown on the homepage.

### Add education — `content/qualifications.json`
```json
{ "id": "phd", "degree": "Ph.D. in Computer Science", "field": "Machine Learning", "institution": "MIT", "year_start": 2014, "year_end": 2019, "thesis": "Thesis title", "advisor": "Prof. X" }
```
`thesis` and `advisor` may be `null`.

### Replace assets
- **Headshot**: replace `public/headshot.svg` (or drop a `.jpg`/`.png` in `public/` and update `photo` in config.toml).
- **CV**: replace `public/cv.pdf`.
- **Paper PDFs**: drop files in `public/papers/` and reference via `pdf = {...}` in the .bib.
- **og-image.png**: replace `public/og-image.png` (1200×630) for social previews.

## Deploy (GitHub Pages)

`.github/workflows/deploy.yml` builds the static export (`out/`) and deploys to GitHub Pages on every push to `main`.

1. Push to GitHub, then **Settings → Pages → Source: GitHub Actions**.
2. For a project site (`user.github.io/repo`), set `NEXT_PUBLIC_BASE_PATH=/repo` in the workflow env or locally before building. For a custom domain at the root, leave it empty.
3. Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://you.github.io/repo`) so `robots.txt`/`sitemap.xml`/canonical URLs are correct — see `src/lib/content.ts → siteUrl()`.

## Migration note

`/content/*` and `src/lib/types.ts` + `src/lib/content.ts` + `src/lib/publications.ts` are framework-independent data contracts. If you ever replace Next.js, port only those files — every page is generated from them.
