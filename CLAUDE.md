# CLAUDE.md: aitechaustin.com

Tem's (Joe Sellas) guide to Austin's AI ecosystem: company directory, AI job/salary pages, ecosystem articles. Originally built in Hostinger Horizons (React + Vite SPA); moved into Git Dec 24, 2026 from the Horizons backup. Repo CompCWDT/aitechaustin is **public**: never commit `.env`, keys or anything private. Commit as `git -c user.name="CompCWDT" -c user.email="noreply@anthropic.com"`. Pushes to main deploy via Hostinger once Tem connects the repo.

## How it's built
- React source lives in `_src/` (`_src/apps/web/src`: pages, `data/companies.js`, `data/jobs.js`). The Horizons PocketBase backend and `.env` were left out: the site doesn't use them.
- `python3 _tools/prerender.py` runs the Vite build, opens every route in headless Chromium and saves the rendered HTML (React Helmet titles/meta/JSON-LD + a canonical tag) as static files at the repo root, so crawlers and AI tools get real text. The React app still loads on top for visitors. It strips the Horizons editor scripts.
- Edit the React source or data, rerun the script, check, commit. Don't hand-edit the generated HTML at the root (it's overwritten).
- Routes: 11 section pages (folder/index.html, trailing slash) + /company/<slug> and /jobs/<slug> saved as company/<slug>.html and jobs/<slug>.html; .htaccess maps the slash-less URLs to them.
- .htaccess: https + non-www in one 301 (www and non-www were both indexed in Search Console), 404s /_src/ and /_tools/, ErrorDocument 404 → static 404.html (the old SPA fallback served the homepage for any URL).

## Known content issues (inherited from the AI-built Horizons site, not yet fixed; ask Tem)
- Homepage meta says "190+ AI companies, 50+ job roles"; the data has about 166 unique companies (some duplicate slugs) and 6 job profiles.
- Salary ranges, "hiring" statuses and company descriptions are unsourced AI-written text. Don't add new numbers or claims without a source.
- Footer links to /terms and /privacy, which don't exist (404).
- Sitemap lists only the 11 section pages (no company/job pages); lastmod 2026-05-05.
- Homepage stats grid overflows ~4px at 390 px width.

## Rules
- Never invent facts, salaries, hiring status, reviews or company details. No competitor-bashing.
- No Web Design Temecula credit or links to Tem's other brands (unrelated niche site) unless Tem says otherwise.
- Update sitemap.xml lastmod (and llms.txt for new pages) on changes.
