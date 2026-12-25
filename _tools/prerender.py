#!/usr/bin/env python3
"""Build aitechaustin.com as static, crawlable HTML.

The site is a React (Vite) app from Hostinger Horizons, kept in _src/. This script:
1. runs the Vite build (npm ci once, then npm run build in _src/apps/web),
2. serves the build locally with an SPA fallback,
3. opens every route in headless Chromium and saves the rendered HTML
   (React Helmet titles/meta included) as static files at the repo root,
   so search engines and AI crawlers get real text without running JavaScript.
The React app still loads on top for visitors.

Routes: the fixed pages in App.jsx + /company/<slug> (data/companies.js) + /jobs/<slug> (data/jobs.js).
/company/x and /jobs/x have no trailing slash, so they're saved as company/x.html and .htaccess maps them.

Run from anywhere:  python3 _tools/prerender.py
"""
import http.server, json, os, pathlib, re, shutil, subprocess, threading, functools
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "_src"
WEB = SRC / "apps/web"
DIST = SRC / "dist/apps/web"
DOMAIN = "https://aitechaustin.com"
STATIC = ["/", "/ai-companies-austin/", "/top-ai-companies-austin/", "/austin-ai-directory/",
          "/ai-consulting-companies-austin/", "/ai-software-companies-austin/", "/ai-jobs-austin/",
          "/ai-salary-austin/", "/ai-tech-austin-overview/", "/why-austin-ai-hub/", "/ai-industry-growth-austin/", "/privacy/", "/terms/"]

def slugs(path, var):
    js = f"import('{path}').then(m=>console.log(JSON.stringify(m.{var}.map(x=>x.slug))))"
    return json.loads(subprocess.check_output(["node", "--input-type=module", "-e", js], cwd=WEB))

def dup_redirects():
    js = "import('./src/data/companies.js').then(m=>console.log(JSON.stringify(Object.assign({}, m.DUPLICATE_REDIRECTS, Object.fromEntries(Object.keys(m.REMOVED).map(s=>[s, null]))))))"
    return json.loads(subprocess.check_output(["node", "--input-type=module", "-e", js], cwd=WEB))

TODAY = __import__("datetime").date.today().isoformat()

def write_sitemap(routes):
    urls = "".join(f"  <url><loc>{DOMAIN}{r}</loc><lastmod>{TODAY}</lastmod></url>\n" for r in routes)
    (ROOT / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + "</urlset>\n")

def write_llms(meta):
    import html as H
    lines = ["# AItechAustin.com", "", "> Independent guide to Austin, Texas's AI ecosystem: a directory of AI companies, AI job profiles with official Bureau of Labor Statistics pay data, and ecosystem overviews.", "", "## Main pages"]
    for r, (title, desc) in meta.items():
        if r.startswith(("/company/", "/jobs/")): continue
        lines.append(f"- [{H.unescape(title)}]({DOMAIN}{r}): {H.unescape(desc)}")
    lines += ["", "## Job profiles"] + [f"- [{H.unescape(t)}]({DOMAIN}{r})" for r, (t, d) in meta.items() if r.startswith("/jobs/")]
    n = sum(1 for r in meta if r.startswith("/company/"))
    lines += ["", "## Company profiles", f"{n} company profiles at {DOMAIN}/company/<slug>, all listed on {DOMAIN}/austin-ai-directory/ and in {DOMAIN}/sitemap.xml.", "",
              "## Data notes", "Pay and job counts come from the U.S. Bureau of Labor Statistics (OEWS, Austin-Round Rock-San Marcos metro, May 2025). BLS has no separate 'AI' occupations, so the closest official occupations are used."]
    (ROOT / "llms.txt").write_text("\n".join(lines) + "\n")

def write_redirects():
    """Managed block in .htaccess: removed duplicate company slugs -> kept slug."""
    red = dup_redirects()
    block = "# BEGIN duplicate-company redirects (written by _tools/prerender.py)\n" + "".join(
        f"RewriteRule ^company/{old}/?$ {('/company/' + new) if new else '/austin-ai-directory/'} [R=301,L]\n" for old, new in sorted(red.items())) + "# END duplicate-company redirects\n"
    ht = (ROOT / ".htaccess").read_text()
    ht = re.sub(r"# BEGIN duplicate-company redirects.*?# END duplicate-company redirects\n", "", ht, flags=re.S)
    ht = ht.replace("# /company/<slug> and /jobs/<slug>", block + "\n# /company/<slug> and /jobs/<slug>", 1)
    ht = re.sub(r"\n{3,}", "\n\n", ht)  # don't let reruns pile up blank lines
    (ROOT / ".htaccess").write_text(ht)

def build():
    if not (SRC / "node_modules").exists():
        subprocess.check_call(["npm", "ci", "--no-audit", "--no-fund"], cwd=SRC)
    shutil.rmtree(DIST, ignore_errors=True)  # vite builds outside its root and keeps old bundles otherwise
    subprocess.check_call(["npm", "run", "build"], cwd=WEB)

class SPA(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def send_head(self):
        p = self.translate_path(self.path.split("?")[0])
        if not os.path.exists(p) or (os.path.isdir(p) and not os.path.exists(os.path.join(p, "index.html"))):
            self.path = "/index.html"
        return super().send_head()

HORIZONS_SCRIPT = re.compile(r"<script type=\"module\">\s*(?:window\.onerror|const observer = new MutationObserver|const originalConsoleError|const originalFetch|window\.addEventListener\('message'|if \(window\.navigation).*?</script>", re.S)

def clean(html, route):
    canon = DOMAIN + route
    if 'rel="canonical"' not in html:
        html = html.replace('</title>', f'</title>\n<link rel="canonical" href="{canon}">', 1)
    html = HORIZONS_SCRIPT.sub("", html)
    html = re.sub(r'<script[^>]*src="[^"]*(?:horizons|banner)[^"]*"[^>]*></script>', "", html, flags=re.I)
    html = html.replace('<meta name="generator" content="Hostinger Horizons">', "")
    return "<!DOCTYPE html>\n" + html

def main():
    build()
    routes = STATIC + [f"/company/{s}" for s in slugs("./src/data/companies.js", "companies")] \
                    + [f"/jobs/{s}" for s in slugs("./src/data/jobs.js", "jobs")]
    # clear old output (keep repo files)
    keep = {".git", "_src", "_tools", ".gitignore", ".htaccess", "CLAUDE.md", "404.html", ".github"}
    for p in ROOT.iterdir():
        if p.name not in keep:
            shutil.rmtree(p) if p.is_dir() else p.unlink()
    for p in DIST.iterdir():
        if p.name not in ("index.html", ".htaccess"):
            (shutil.copytree if p.is_dir() else shutil.copy2)(p, ROOT / p.name)
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 8791), functools.partial(SPA, directory=str(DIST)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx = b.new_context()
        ctx.route("**/*", lambda r: r.continue_() if r.request.url.startswith("http://127.0.0.1:8791") else r.abort())
        pg = ctx.new_page()
        errs = []
        meta = {}
        pg.on("pageerror", lambda e: errs.append(str(e)))
        for r in routes:
            pg.goto("http://127.0.0.1:8791" + r, wait_until="networkidle")
            pg.wait_for_function("document.querySelector('#root') && document.querySelector('#root').children.length > 0")
            html = clean(pg.content(), r)
            out = ROOT / (r.strip("/") + "/index.html" if r.endswith("/") else r.strip("/") + ".html")
            if r == "/":
                out = ROOT / "index.html"
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(html)
            mt = re.search(r'<title>(.*?)</title>', html); md = re.search(r'<meta name="description" content="([^"]*)"', html)
            meta[r] = (mt.group(1) if mt else r, md.group(1) if md else '')
        b.close()
    srv.shutdown()
    write_sitemap(routes)
    write_llms(meta)
    write_redirects()
    print(f"prerendered {len(routes)} routes; page errors: {len(errs)}")
    for e in errs[:5]: print("  ", e)

if __name__ == "__main__":
    main()
