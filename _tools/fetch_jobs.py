#!/usr/bin/env python3
"""Pull real, current AI/ML job openings in Austin from the companies' own public job boards.

Runs weekly in GitHub Actions (.github/workflows/jobs.yml); the Claude workspace can't reach these hosts.
Sources (public JSON, no keys): Greenhouse, Lever, Ashby. Only companies listed in our directory.

  python3 _tools/fetch_jobs.py            # fetch openings for boards in _tools/job-boards.json
  python3 _tools/fetch_jobs.py --discover # first try to find each directory company's board, then fetch

Writes _src/apps/web/src/data/openJobs.json:
  {"updated": "YYYY-MM-DD", "boards": N, "jobs": [{company, slug, title, location, url, posted, source, role}]}
Rules: Austin locations only; AI/ML-type titles only; link out to the company's own posting; nothing invented.
"""
import json, pathlib, re, subprocess, sys, time, urllib.request, urllib.error, datetime

ROOT = pathlib.Path(__file__).resolve().parent.parent
WEB = ROOT / "_src/apps/web"
BOARDS = ROOT / "_tools/job-boards.json"
OUT = WEB / "src/data/openJobs.json"
UA = {"User-Agent": "aitechaustin.com job directory (weekly; contact via site)"}

AUSTIN = re.compile(r"\baustin\b", re.I)
AI = re.compile(r"\b(ai|a\.i\.|ml|mlops|llm|llms|genai|machine learning|deep learning|data scien\w*|nlp|natural language|"
                r"computer vision|perception|research scientist|applied scientist|artificial intelligence|neural|"
                r"inference|reinforcement learning)\b", re.I)
NOT_TECH = re.compile(r"\b(marketing|sales|account (executive|manager)|recruit\w*|talent|customer success|counsel|attorney|paralegal|"
                      r"accountant|finance|hr|people partner|executive assistant|office|copywriter|content)\b", re.I)
ROLE_RULES = [  # first match wins; slugs match data/jobs.js
    ("nlp-engineer-austin", re.compile(r"\b(nlp|natural language|llm|language model|conversational|speech)\b", re.I)),
    ("data-scientist-austin", re.compile(r"\bdata scien|\bresearch scientist|\bapplied scientist|\bstatistic", re.I)),
    ("ai-product-manager-austin", re.compile(r"\bproduct manag|\bproduct lead|\bproduct owner", re.I)),
    ("machine-learning-engineer-austin", re.compile(r"\b(machine learning|ml|mlops|deep learning|computer vision|perception)\b", re.I)),
    ("ai-engineer-austin", re.compile(r"\b(engineer\w*|developer|\w*architect)\b", re.I)),
]

def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.loads(r.read().decode("utf-8", "replace"))

def directory():
    js = "import('./src/data/companies.js').then(m=>console.log(JSON.stringify(m.companies.map(c=>({slug:c.slug,name:c.name,website:c.website||''})))))"
    return json.loads(subprocess.check_output(["node", "--input-type=module", "-e", js], cwd=WEB))

def candidates(c):
    base = re.sub(r"\b(ai|austin|inc|llc|corp|corporation|technologies|labs?)\b", "", c["name"].lower())
    words = re.findall(r"[a-z0-9]+", base)
    full = re.findall(r"[a-z0-9]+", c["name"].lower())
    host = re.sub(r"^www\.", "", re.sub(r"^https?://", "", c["website"]).split("/")[0]).split(".")
    out = []
    for t in ["".join(words), "-".join(words), "".join(full), host[0] if host and host[0] not in ("careers", "jobs") else "", c["slug"].replace("-austin", "")]:
        if t and len(t) > 2 and t not in out:
            out.append(t)
    return out

BAD_TOKENS = {"example", "test", "demo", "careers", "jobs"}
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())

def board_matches(ats, token, c):
    """Only accept a board that is really this company's (a generic token can belong to someone else)."""
    if token in BAD_TOKENS:
        return False
    core = norm(re.sub(r"\b(ai|austin|inc|llc|corp|corporation|technologies|labs?|ml)\b", "", c["name"], flags=re.I))
    if ats == "greenhouse":
        try:
            name = get(f"https://boards-api.greenhouse.io/v1/boards/{token}").get("name", "")
        except Exception:
            return False
        n = norm(name)
        return bool(n) and len(core) >= 4 and (core in n or n in core)
    # Lever/Ashby don't return a company name: require the token to spell out the company's name
    return len(token) >= 5 and token == core

def try_board(ats, token):
    try:
        if ats == "greenhouse":
            d = get(f"https://boards-api.greenhouse.io/v1/boards/{token}/jobs"); return isinstance(d.get("jobs"), list)
        if ats == "lever":
            d = get(f"https://api.lever.co/v0/postings/{token}?mode=json"); return isinstance(d, list)
        if ats == "ashby":
            d = get(f"https://api.ashbyhq.com/posting-api/job-board/{token}"); return isinstance(d.get("jobs"), list)
    except (urllib.error.HTTPError, urllib.error.URLError, ValueError, TimeoutError):
        return False
    return False

def discover(boards):
    for c in directory():
        if c["slug"] in boards or "example.com" in c["website"]:
            continue
        for token in candidates(c):
            hit = next((a for a in ("greenhouse", "lever", "ashby") if try_board(a, token) and board_matches(a, token, c)), None)
            time.sleep(0.2)
            if hit:
                boards[c["slug"]] = {"name": c["name"], "ats": hit, "token": token, "found": str(datetime.date.today())}
                print("found", c["slug"], hit, token); break
    BOARDS.write_text(json.dumps(dict(sorted(boards.items())), indent=1) + "\n")

def fetch(slug, b):
    ats, tok, out = b["ats"], b["token"], []
    if ats == "greenhouse":
        for j in get(f"https://boards-api.greenhouse.io/v1/boards/{tok}/jobs").get("jobs", []):
            out.append((j.get("title", ""), (j.get("location") or {}).get("name", ""), j.get("absolute_url", ""), (j.get("updated_at") or "")[:10]))
    elif ats == "lever":
        for j in get(f"https://api.lever.co/v0/postings/{tok}?mode=json"):
            cats = j.get("categories") or {}
            locs = " / ".join([cats.get("location") or ""] + (cats.get("allLocations") or []))
            ts = j.get("createdAt"); day = datetime.datetime.utcfromtimestamp(ts / 1000).date().isoformat() if ts else ""
            out.append((j.get("text", ""), locs, j.get("hostedUrl", ""), day))
    elif ats == "ashby":
        for j in get(f"https://api.ashbyhq.com/posting-api/job-board/{tok}").get("jobs", []):
            locs = " / ".join([j.get("location") or ""] + [x.get("location", "") for x in (j.get("secondaryLocations") or [])])
            out.append((j.get("title", ""), locs, j.get("jobUrl", ""), (j.get("publishedAt") or "")[:10]))
    jobs = []
    for title, loc, url, posted in out:
        if not (title and url and AUSTIN.search(loc) and AI.search(title)):
            continue
        if NOT_TECH.search(title):
            continue
        role = next((s for s, rx in ROLE_RULES if rx.search(title)), "other")  # "other" shows under All only
        jobs.append({"company": b["name"], "slug": slug, "title": title.strip(), "location": loc.strip(" /"), "url": url,
                     "posted": posted, "source": ats, "role": role})
    return jobs

def main():
    boards = json.loads(BOARDS.read_text()) if BOARDS.exists() else {}
    if "--discover" in sys.argv or not boards:
        discover(boards)
    jobs, ok = [], 0
    for slug, b in boards.items():
        try:
            jobs += fetch(slug, b); ok += 1
        except Exception as e:  # a board moved or is down: skip it this week
            print("skip", slug, e)
        time.sleep(0.2)
    seen, uniq = set(), []
    for j in sorted(jobs, key=lambda j: (j["posted"] or "0000"), reverse=True):
        if j["url"] not in seen:
            seen.add(j["url"]); uniq.append(j)
    OUT.write_text(json.dumps({"updated": str(datetime.date.today()), "boards": ok, "jobs": uniq}, indent=1) + "\n")
    print(f"{len(uniq)} Austin AI jobs from {ok} boards")

if __name__ == "__main__":
    main()
