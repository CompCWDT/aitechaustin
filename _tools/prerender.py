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
          "/ai-salary-austin/", "/ai-tech-austin-overview/", "/why-austin-ai-hub/", "/ai-industry-growth-austin/"]

def slugs(path, var):
    js = f"import('{path}').then(m=>console.log(JSON.stringify(m.{var}.map(x=>x.slug))))"
    return json.loads(subprocess.check_output(["node", "--input-type=module", "-e", js], cwd=WEB))

def build():
    if not (SRC / "node_modules").exists():
        subprocess.check_call(["npm", "ci", "--no-audit", "--no-fund"], cwd=SRC)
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
        if p.name != "index.html":
            (shutil.copytree if p.is_dir() else shutil.copy2)(p, ROOT / p.name)
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 8791), functools.partial(SPA, directory=str(DIST)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx = b.new_context()
        ctx.route("**/*", lambda r: r.continue_() if r.request.url.startswith("http://127.0.0.1:8791") else r.abort())
        pg = ctx.new_page()
        errs = []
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
        b.close()
    srv.shutdown()
    print(f"prerendered {len(routes)} routes; page errors: {len(errs)}")
    for e in errs[:5]: print("  ", e)

if __name__ == "__main__":
    main()
