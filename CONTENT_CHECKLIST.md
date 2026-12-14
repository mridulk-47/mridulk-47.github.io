# Annual Maintenance Checklist

Do this once a year (or after each major publication cycle):

## Metrics
- [ ] Update `[metrics]` in `content/config.toml`: h-index, citations, i10-index, funded projects
- [ ] Update `title` / `institution` / `department` if changed

## Publications
- [ ] Export new BibTeX entries from Zotero/Google Scholar → append to `content/publications.bib`
- [ ] Mark 1–3 standout papers with `selected = {true}` for the homepage
- [ ] Verify `pdf = {...}` links point to real files in `public/papers/`
- [ ] Check every `doi` still resolves (spot-check a few)

## News
- [ ] Add the past year's news items to `content/news.json` (only latest 5 show)

## Projects / Awards / Achievements / Teaching / Service / Qualifications
- [ ] Update `period_end` / `year_end` for finished projects and roles
- [ ] Add new funded projects, awards, invited talks, courses
- [ ] Remove or archive stale entries

## Links & assets
- [ ] Verify all links in `config.toml` still work (Scholar, ORCID, GitHub, lab site)
- [ ] Update `public/cv.pdf` and headshot if they changed
- [ ] Refresh `public/og-image.png` if desired

## Site health
- [ ] `npm run build` passes
- [ ] `npm run typecheck` passes
- [ ] Check the live site on mobile + desktop; test reduced-motion (OS setting)
- [ ] Re-check Lighthouse scores
