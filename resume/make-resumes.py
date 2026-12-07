"""Master source for the two resume variants. Edit facts HERE, then run:
    python resume/make-resumes.py
Writes the HTML into resume/ and prints the PDFs into public/ with headless Chrome (one A4 page each).
Past versions live in git history. Facts: CLAUDE.md truth rules and src/data/cases.ts only.
Layout (8 Dec 2026 review): reverse-chronological, every date right-aligned on its role line, one A4 page,
plain single-column HTML so applicant tracking systems read it in order.
"""
import subprocess
from pathlib import Path

HERE = Path(__file__).parent
ROOT = HERE.parent

CSS = """
        * { box-sizing: border-box; }
        body { font-family: Arial, Helvetica, sans-serif; font-size: 10pt; line-height: 1.26; color: #1a1a1a; max-width: 780px; margin: 0 auto; padding: 0; }
        a { color: #1a1a1a; text-decoration: none; }
        h1 { font-size: 22pt; line-height: 1.05; margin: 0 0 3px; letter-spacing: -0.015em; }
        .headline { font-size: 11.5pt; margin: 0 0 5px; }
        .avail { margin: 0 0 3px; }
        .contact { margin: 0; color: #333; }
        h2 { font-size: 10.75pt; text-transform: uppercase; letter-spacing: 0.06em; border-bottom: 1.25px solid #1a1a1a; margin: 8px 0 4px; padding-bottom: 2px; }
        p { margin: 0; }
        ul { margin: 2px 0 0; padding-left: 15px; }
        li { margin: 0 0 2px; }
        .entry { margin: 0 0 6px; }
        .mini { margin: 4px 0 0; padding-left: 15px; }
        .entry:last-child { margin-bottom: 0; }
        .row { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; }
        .row .when { flex: none; white-space: nowrap; }
        .role { font-weight: 700; }
        .org { font-weight: 400; }
        .sub { margin: 5px 0 0; }
        .sub .row { font-weight: 700; font-size: 10pt; }
        .sub .when { font-weight: 400; }
        .skill { margin: 0 0 1px; }
        .proj { margin: 0 0 2px; }
        .edu .when { font-weight: 400; }
        body.roomy { font-size: 10.75pt; line-height: 1.45; }
        .roomy h1 { font-size: 24pt; }
        .roomy h2 { margin: 16px 0 7px; }
        .roomy .entry { margin-bottom: 12px; }
        .roomy li { margin-bottom: 3px; }
        .roomy .skill { margin-bottom: 3px; }
        @page { size: A4; margin: 10mm 12mm; }
        @media print { body { max-width: none; } }
"""

HEADER = """    <h1>Brian Kyle L. Salor</h1>
    <p class="headline">{headline}</p>
    <p class="avail"><strong>Available immediately</strong> for full-time roles | Onsite, hybrid or remote</p>
    <p class="contact">Taguig City, Philippines | +63 970 540 6985 | <a href="mailto:briankylesalor02@gmail.com">briankylesalor02@gmail.com</a></p>
    <p class="contact"><a href="https://brian-k05.github.io/Portfolio">brian-k05.github.io/Portfolio</a> | <a href="https://www.linkedin.com/in/briankylesalor">linkedin.com/in/briankylesalor</a> | <a href="https://github.com/Brian-K05">github.com/Brian-K05</a></p>
"""

# ---- Master facts (reused by every variant) --------------------------------
AC_SHOP = [
    "Sole developer of a live point-of-sale and Messenger ordering system for a flower shop in Tacloban, used daily by the owner and staff (React, TypeScript, Supabase, Vercel).",
    "Built a Claude agent (Anthropic API) in a Supabase Edge Function that searches the shop's catalog and drafts orders in the chat; the system sends the right payment QR and verifies Meta webhook signatures.",
    "Built the staff desk for orders, inventory, and payment review; approved payments send the customer a receipt image, with the card message, in Messenger.",
]
APEXED = [
    "Contributed to a multi-developer team building an AI-assisted retail point-of-sale and Messenger automation platform (still in development): Next.js/TypeScript frontend, Laravel API, Supabase authentication.",
    "Integrated Meta Messenger and Facebook Page APIs: signed webhooks, OAuth page connection, order receipts, owner handoff, and a live conversations inbox.",
    "Implemented Retrieval-Augmented Generation (RAG) with Qdrant and LLM APIs (OpenAI, DeepSeek), and a customer-chat worker that calls catalog and order tools to answer product questions and take orders in Messenger.",
]
MAXIN = [
    "Led research, development, and implementation of the Maxin Insurance Data Management System in a two-person intern team, for the Maxin department of Machica Firm (Node.js, Supabase).",
    "Built most of the backend: REST APIs, authentication, the Supabase data model, a data-management module, and Edge Functions; also contributed to the frontend.",
    "Automated email, SMS, and spreadsheet updates (Gmail SMTP, Semaphore SMS, Excel reporting); deployment was approved, and three staff in the Maxin department still use it.",
]
OTHER_PROJECTS = [
    ("Towards Safety", "Feb – Oct 2026", "Built React and Expo applications for emergency reporting and response on one Supabase backend: role-based access, real-time incident updates, GPS, and notifications."),
    ("CSJS Learning Platform", "Apr – Jul 2026", "Built a Grade 7–10 learning platform for Colegio de San Juan Samar with React, Vite, and Supabase: lessons, quizzes, rankings, authentication, and teacher administration."),
    ("Sign2Text", "2026", "Built a Kotlin Android app that recognises the ASL alphabet on-device with MediaPipe hand landmarks and TensorFlow Lite."),
]
PROJECTS = """    <h2>Projects</h2>
    <p class="proj"><strong>DeskFlow</strong> — Request desk with role-based visibility and CSV export. Node.js, Express, SQLite. <a href="https://deskflow-w1n5.onrender.com">Live demo</a> | <a href="https://github.com/Brian-K05/Deskflow">GitHub</a></p>
    <p class="proj"><strong>SlotBook</strong> — Booking calendar with one-booking-per-slot rules and an admin path. Laravel, PHP, MySQL. <a href="https://github.com/Brian-K05/SlotBook">GitHub</a></p>
    <p class="proj"><strong>PaperOut</strong> — CSV to Word certificates with header checks. Python, Flask. <a href="https://github.com/Brian-K05/PaperOut">GitHub</a></p>
"""
EDU = """    <h2>Education and Certifications</h2>
    <div class="entry edu">
        <div class="row"><span><strong>Bachelor of Science in Information Technology</strong>, Leyte Normal University</span><span class="when">2022 – June 2026</span></div>
        <p>Competence in Practicum Award | TESDA Computer Systems Servicing NC II | 486-hour internship certificate</p>
    </div>
"""


def li(items):
    return "        <ul>\n" + "\n".join(f"            <li>{t}</li>" for t in items) + "\n        </ul>\n"


def entry(role, org, when, bullets, extra=""):
    org_html = f'<span class="org">, {org}</span>' if org else ""
    return (f'    <div class="entry">\n        <div class="row"><span class="role">{role}{org_html}</span><span class="when">{when}</span></div>\n'
            + (li(bullets) if bullets else "") + extra + "    </div>\n")


def sub(name, when, bullets):
    return (f'        <div class="sub">\n            <div class="row"><span>{name}</span><span class="when">{when}</span></div>\n'
            + li(bullets).replace("        <ul>", "            <ul>").replace("        </ul>", "            </ul>") + "        </div>\n")


def skills(rows):
    return "".join(f'    <p class="skill"><strong>{k}:</strong> {v}</p>\n' for k, v in rows)


def doc(title, headline, body, cls=""):
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex, nofollow">
    <title>{title}</title>
    <style>{CSS}    </style>
</head>
<body{f' class="{cls}"' if cls else ''}>
{HEADER.format(headline=headline)}
{body}</body>
</html>
"""


# ---- Software Developer -----------------------------------------------------
projects_extra = (sub("AC Shop of Flowers (client)", "October 2026 – November 2026", AC_SHOP)
                  + "".join(f'        <p class="mini"><strong>{n}</strong> ({w}). {b}</p>\n' for n, w, b in OTHER_PROJECTS))
DEV_BODY = (
    """    <h2>Professional Summary</h2>
    <p>Software Developer (BSIT, June 2026) building backends, integrations and AI automation. Sole developer of a live point-of-sale and Messenger system for a flower shop; led the two-person team behind the Maxin insurance data system, still in use at Machica Firm.</p>

    <h2>Technical Skills</h2>
"""
    + skills([("Languages", "JavaScript, TypeScript, PHP, Python, Kotlin"),
              ("Web, Mobile &amp; Backend", "React, Next.js, Node.js, Express, Laravel, REST APIs, React Native, Expo, Android"),
              ("Databases", "PostgreSQL, Supabase, MySQL, SQLite, Qdrant"),
              ("AI &amp; Automation", "AI agents, RAG, LLM APIs (Claude, OpenAI, DeepSeek, Gemini), MediaPipe, TensorFlow Lite"),
              ("Tools &amp; Practices", "Git, GitHub, Render, Railway, Vercel, debugging, software testing")])
    + "\n    <h2>Professional Experience</h2>\n"
    + entry("Independent Software Developer", "Client and personal projects", "February 2026 – November 2026", [], projects_extra)
    + entry("Software Developer (Part-Time Contract)", "Apexed", "February 2026 – August 2026", APEXED)
    + entry("IT Intern, Software Development &amp; Technical Support", "Machica Firm, Inc.", "February 2026 – May 2026 | 486 hours", MAXIN)
    + "\n" + PROJECTS + "\n" + EDU
)
DEV = doc("Brian Kyle L. Salor — Software Developer", "Software Developer | Full-Stack, Backend &amp; AI Integration", DEV_BODY)

# ---- General (IT support, admin, data and operations roles, including non-IT) ----
GEN_BODY = (
    """    <h2>Professional Summary</h2>
    <p>Information Technology graduate (BSIT, June 2026) with a 486-hour internship, hands-on technical support experience, and practical office tools. Provided desktop and printer support, led the two-person intern team that built the Maxin Insurance Data Management System, still used by office staff, and worked on a startup customer-chat platform. English: strongest in writing, conversational in speaking.</p>

    <h2>Skills</h2>
"""
    + skills([("Technical Support", "Desktop and printer support, troubleshooting, system servicing (TESDA CSS NC II)"),
              ("Admin &amp; Office", "Data entry, spreadsheets, documents, inbox and calendar management, follow-ups, simple SOPs"),
              ("Tools", "Google Workspace, Microsoft Office, Canva, Slack, Zoom"),
              ("Technical", "Web and app development (JavaScript, TypeScript, Python, PHP), Supabase, MySQL, Git/GitHub, workflow automation")])
    + "\n    <h2>Experience</h2>\n"
    + entry("Independent Developer", "", "February 2026 – November 2026", [
        "Built a live point-of-sale and Messenger ordering system for AC Shop of Flowers, used daily by the owner and staff.",
        "Also built an Android sign-language recognition app, an emergency reporting app, and a school learning platform on my own."])
    + entry("Software Developer (Part-Time Contract)", "Apexed", "February 2026 – August 2026", [
        "Contributed to a startup platform connecting a retail point-of-sale with Facebook Messenger, including customer-chat automation, order receipts, and a live conversations inbox (platform still in development).",
        "Worked in a multi-developer team: debugging, testing, and delivering assigned features."])
    + entry("IT Intern, Software Development &amp; Technical Support", "Machica Firm, Inc.", "February 2026 – May 2026", [
        "Provided desktop and printer technical support to office staff.",
        "Led research, development, and implementation of the Maxin Insurance Data Management System in a two-person intern team, including email, SMS, and spreadsheet automation; three staff in the Maxin department still use it.",
        "Deployed, tested, and maintained the system over the internship."])
    + "\n" + EDU
)
GEN = doc("Brian Kyle L. Salor — Entry-Level IT and Operations", "IT Graduate | Technical Support, Administrative &amp; Data Support", GEN_BODY, "roomy")

OUT = [
    ("software-developer.html", DEV, "Brian-Kyle-Salor-Software-Developer-Resume.pdf"),
    ("general-entry-level.html", GEN, "Brian-Kyle-Salor-General-Resume.pdf"),
]
CHROME = next((c for c in (r"C:\Program Files\Google\Chrome\Application\chrome.exe",
                           r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe") if Path(c).exists()), None)
for html_name, html, pdf_name in OUT:
    (HERE / html_name).write_text(html, encoding="utf-8")
    if CHROME:
        subprocess.run([CHROME, "--headless", "--disable-gpu", "--no-pdf-header-footer",
                        f"--print-to-pdf={ROOT / 'public' / pdf_name}", (HERE / html_name).as_uri()],
                       check=True, capture_output=True)
print("wrote 2 HTML variants" + (" and 2 PDFs" if CHROME else " (no Chrome found: print PDFs manually)"))
