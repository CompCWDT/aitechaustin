"""One-time content fix (Dec 24, 2026): replace invented stats with BLS figures. Kept for the record."""
import re, pathlib
P = pathlib.Path(__file__).resolve().parent.parent / "_src/apps/web/src"
def edit(f, pairs, regex=False):
    p = P / f; t = p.read_text()
    for a, b in pairs:
        if regex:
            t, n = re.subn(a, b, t, flags=re.S)
        else:
            n = t.count(a); t = t.replace(a, b)
        assert n, (f, a[:60])
    p.write_text(t)

pages = [x.name for x in (P / "pages").glob("*.jsx")]
# 1) company count everywhere
for f in pages:
    t = (P / "pages" / f).read_text()
    t = t.replace("190+", "150+").replace("50+ job roles", "5 AI job profiles").replace("50+ Job Roles", "5 Job Profiles")
    (P / "pages" / f).write_text(t)

# 2) stat cards: value + label pairs
CARD = [
    (r"47\.2%", r"(Ecosystem growth rate|Growth rate|Job growth rate|Year-over-year ecosystem growth)", "+36%", "Austin computer &amp; math jobs, 2018–2025 (BLS)"),
    (r"\$142k", r"(Average salary|Average AI salary|Average AI engineer salary)", "$143.6k", "Software developer avg. pay, Austin (BLS)"),
    (r"2,847", r"(Open positions)", "83,500", "Computer &amp; math jobs, Austin metro (BLS)"),
    (r"150\+", r"(Hiring companies|Total AI companies)", "150+", "AI companies in our directory"),
    (r"18\.3%", r"(YoY salary growth|Annual growth)", "$126.8k", "Data scientist avg. pay, Austin (BLS)"),
    (r"12\.4k", r"(AI professionals working in Austin|AI professionals)", "31,960", "Software developer jobs, Austin metro (BLS)"),
]
for f in pages:
    p = P / "pages" / f; t = p.read_text()
    for v, lab, nv, nl in CARD:
        t = re.sub(r">" + v + r"</div>(\s*<div className=\"[^\"]*\">)" + lab + r"</div>", lambda m: ">" + nv + "</div>" + m.group(1) + nl + "</div>", t)
    p.write_text(t)

# 3) homepage
edit("pages/HomePage.jsx", [
    ("stats: '47.2% Growth'", "stats: '83,500 tech jobs'"),
    ("{ label: 'AI Companies', value: '150+', icon: Building2 },\n    { label: 'Job Openings', value: '2,847', icon: Briefcase },\n    { label: 'Average Salary', value: '$142k', icon: TrendingUp },\n    { label: 'Tech Professionals', value: '12.4k', icon: Users }",
     "{ label: 'AI Companies Listed', value: '150+', icon: Building2 },\n    { label: 'Computer & Math Jobs (BLS)', value: '83,500', icon: Briefcase },\n    { label: 'Software Developer Avg. Pay (BLS)', value: '$143.6k', icon: TrendingUp },\n    { label: 'Data Scientist Avg. Pay (BLS)', value: '$126.8k', icon: Users }"),
    ("Austin's AI ecosystem has grown 47.2% over the past two years,", "Computer and math jobs in the Austin metro grew from 61,460 in May 2018 to 83,500 in May 2025 (BLS),"),
    ("12,400+ AI professionals and expanding university programs", "83,500 computer and math jobs: 6.5% of local employment vs. 3.4% nationally (BLS, May 2025)"),
    ("Average AI engineer salary of $142,000 with lower cost of living", "Software developers average $143,630 a year in the Austin metro (BLS, May 2025)"),
])
# 4) jobs hub
edit("pages/AIJobsHubPage.jsx", [
    ("badge: '$127k - $214k'", "badge: 'Official BLS pay data'"),
    ("Average AI engineer salary of $142,000 with strong benefits", "Software developers average $143,630 a year in the Austin metro (BLS, May 2025)"),
    ("2,847 open AI positions across 150+ companies", "83,500 computer and math jobs in the Austin metro (BLS, May 2025)"),
])
# 5) salary page
edit("pages/AISalaryPage.jsx", [
    ("Salary ranges by role", "Average pay by role"),
    ("Senior roles command 40-60% higher salaries than entry-level positions", "Senior roles pay well above entry-level positions; averages mix every level of experience"),
    ("NLP and computer vision specialists often earn 10-15% more than generalist ML engineers", "Specialists in areas like NLP and computer vision are in demand; pay varies by company and role"),
    ("Base salary plus equity, bonuses, and benefits can increase total comp by 20-40%", "BLS averages are wages only; equity, bonuses and benefits come on top and vary widely"),
])
# 6) ecosystem overview
edit("pages/EcosystemOverviewPage.jsx", [
    ("{ icon: Building2, label: 'AI Companies', value: '150+', description: 'From enterprise to startups' },", "{ icon: Building2, label: 'AI Companies', value: '150+', description: 'Listed in our directory' },"),
    ("{ icon: Briefcase, label: 'Job Openings', value: '2,847', description: 'Across all AI disciplines' },", "{ icon: Briefcase, label: 'Computer & Math Jobs', value: '83,500', description: 'Austin metro, May 2025 (BLS)' },"),
    ("{ icon: TrendingUp, label: 'Growth Rate', value: '47.2%', description: 'Year-over-year expansion' },", "{ icon: TrendingUp, label: 'Job Growth', value: '+36%', description: 'Computer & math jobs, 2018–2025 (BLS)' },"),
    ("{ icon: Users, label: 'AI Professionals', value: '12.4k', description: 'Working in Austin' }", "{ icon: Users, label: 'Data Scientists', value: '3,730', description: 'Austin metro, May 2025 (BLS)' }"),
    ("Austin maintains a robust talent pool of 12,400+ AI professionals.", "the Austin metro had 31,960 software developers and 3,730 data scientists in May 2025 (BLS)."),
])
# 7) why austin
edit("pages/WhyAustinAIHubPage.jsx", [
    ("description: '47.2% ecosystem growth rate demonstrates momentum and expanding opportunities across all experience levels.'", "description: 'Computer and math jobs in the Austin metro grew about 36% from 2018 to 2025, according to the Bureau of Labor Statistics.'"),
    ("Austin's AI ecosystem has grown faster than most major tech hubs, with new companies and positions added monthly.", "From 61,460 computer and math jobs in May 2018 to 83,500 in May 2025 (BLS)."),
    ("Competitive salaries combined with 30-40% lower cost of living than San Francisco or New York.", "Software developers in the Austin metro averaged $143,630 a year in May 2025 (BLS)."),
    ("Growing community of machine learning engineers, data scientists, and AI researchers.", "Includes 31,960 software developers and 3,730 data scientists in the Austin metro (BLS, May 2025)."),
])
# 8) industry growth page: metrics + sections
edit("pages/AIIndustryGrowthPage.jsx", [
    ("metric: 'Company Growth',\n      value: '47.2%',\n      period: 'Year-over-year',\n      description: 'New AI companies and expansions of existing operations in Austin'",
     "metric: 'Tech Job Growth',\n      value: '+36%',\n      period: 'May 2018 to May 2025',\n      description: 'Computer and math jobs in the Austin metro grew from 61,460 to 83,500 (BLS)'"),
    ("metric: 'Job Market',\n      value: '2,847',\n      period: 'Current openings',\n      description: 'Active AI positions across machine learning, data science, and engineering'",
     "metric: 'Job Market',\n      value: '83,500',\n      period: 'May 2025',\n      description: 'Computer and math jobs, 6.5% of Austin metro employment vs. 3.4% nationally (BLS)'"),
    ("metric: 'Salary Growth',\n      value: '18.3%',\n      period: 'Annual increase',\n      description: 'Average salary growth for AI roles outpacing general tech sector'",
     "metric: 'Data Scientist Pay',\n      value: '$126.8k',\n      period: 'May 2025 average',\n      description: 'Up from $118,780 in May 2023 (BLS, Austin metro)'"),
    ("metric: 'Talent Pool',\n      value: '12.4k',\n      period: 'Professionals',\n      description: 'AI specialists working in Austin, up from 8,200 two years ago'",
     "metric: 'Data Scientists',\n      value: '3,730',\n      period: 'May 2025',\n      description: 'Up from 2,860 in May 2023 (BLS, Austin metro)'"),
    ("Explore AI industry growth metrics in Austin, Texas. Track company expansion, job market trends, salary growth, and talent pool development.",
     "Austin AI and tech job growth from official BLS data: computer and math jobs, data scientist and software developer pay, and how the market has changed since 2018."),
    ("AI job openings have increased significantly, with demand spanning", "Demand spans"),
    ("AI salaries in Austin have grown 18.3% annually, outpacing general tech sector growth. While base salaries remain competitive with other major hubs, the lower cost of living provides higher purchasing power for professionals.",
     "Average pay for data scientists in the Austin metro rose from $118,780 (May 2023) to $124,780 (May 2024) and $126,830 (May 2025), and software developers averaged $143,630 in May 2025 (BLS)."),
    ("The AI talent pool has grown from 8,200 to 12,400 professionals over two years. This growth comes from both UT Austin graduates and professionals relocating from other tech hubs, attracted by career opportunities and quality of life.",
     "The number of data scientists in the Austin metro grew from 2,860 in May 2023 to 3,730 in May 2025 (BLS). Talent comes from UT Austin and other Texas universities and from professionals relocating from other tech hubs."),
])
CARDS_G = [("150+", "AI companies in our directory", "150+", "AI companies in our directory"),
           ("23", "New in past year", "31,960", "Software developer jobs (BLS)"),
           ("+36%", "Austin computer &amp; math jobs, 2018–2025 (BLS)", "+36%", "Computer &amp; math jobs since 2018"),
           ("83,500", "Computer &amp; math jobs, Austin metro (BLS)", "83,500", "Computer &amp; math jobs (BLS)"),
           ("52%", "YoY increase", "6.5%", "Share of local jobs (U.S.: 3.4%)"),
           ("83%", "Hiring actively", "3,730", "Data scientist jobs (BLS)"),
           ("$143.6k", "Software developer avg. pay, Austin (BLS)", "$143.6k", "Software developer avg. (BLS)"),
           ("$126.8k", "Data scientist avg. pay, Austin (BLS)", "$126.8k", "Data scientist avg. (BLS)"),
           ("$214k", "Senior roles", "$144.4k", "Research scientist avg. (BLS)"),
           ("31,960", "Software developer jobs, Austin metro (BLS)", "2,860", "Data scientists, May 2023 (BLS)"),
           ("51%", "Growth since 2024", "+30%", "Data scientist jobs, 2023–2025"),
           ("1,200+", "UT graduates/year", "UT Austin", "Major local talent source")]
p = P / "pages/AIIndustryGrowthPage.jsx"; t = p.read_text()
for v, l, nv, nl in CARDS_G:
    t, n = re.subn(re.escape(">" + v + "</div>") + r"(\s*<div className=\"[^\"]*\">)" + re.escape(l) + "</div>", lambda m: ">" + nv + "</div>" + m.group(1) + nl + "</div>", t, count=1)
    assert n, (v, l)
p.write_text(t)

# 9) hiring badges and "open roles" buttons: hiring status was never verified
for f in pages:
    p = P / "pages" / f; t = p.read_text()
    t = re.sub(r"\s*\{company\.hiringStatus && \(\s*<Badge[^>]*>[^<]*</Badge>\s*\)\}", "", t)
    t = re.sub(r"\s*\{company\.hiringStatus && \(\s*<Button asChild variant=\"outline\">\s*<Link to=\"/ai-jobs-austin/\">View Open Roles</Link>\s*</Button>\s*\)\}", "", t)
    p.write_text(t)

# 10) source note before the footer on pages with BLS figures
for f in ["HomePage.jsx", "AIJobsHubPage.jsx", "AISalaryPage.jsx", "EcosystemOverviewPage.jsx", "WhyAustinAIHubPage.jsx", "AIIndustryGrowthPage.jsx", "JobPage.jsx"]:
    p = P / "pages" / f; t = p.read_text()
    assert t.count("<Footer />") == 1, f
    t = t.replace("<Footer />", "<SourceNote />\n        <Footer />")
    t = t.replace("import Footer from '@/components/Footer.jsx';", "import Footer from '@/components/Footer.jsx';\nimport SourceNote from '@/components/SourceNote.jsx';")
    assert "SourceNote from" in t, f
    p.write_text(t)
print("ok")
