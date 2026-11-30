"""Master source for the three resume variants. Edit facts HERE, then run:
    python resume/make-resumes.py
Writes the HTML into resume/ and prints the PDFs to the repo root with headless Chrome.
Past versions live in git history. Validation notes are kept locally in _build-sprint/.
"""
import subprocess
from pathlib import Path

HERE = Path(__file__).parent
ROOT = HERE.parent

CSS = """
        body { font-family: Arial, Helvetica, sans-serif; font-size: 10.5pt; line-height: 1.2; color: #1a1a1a; max-width: 760px; margin: 0 auto; padding: 0; }
        h1 { font-size: 22pt; line-height: 1.05; margin: 0 0 2px; letter-spacing: -0.02em; }
        .headline { font-size: 11pt; margin: 0 0 3px; }
        .contact { font-size: 10.5pt; margin: 0; }
        a { color: #1a1a1a; text-decoration: none; }
        h2 { font-size: 11.5pt; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1.25px solid #1a1a1a; margin: 4px 0 2px; padding-bottom: 1px; }
        p { margin: 0 0 1px; }
        ul { margin: 0 0 2px; padding-left: 16px; }
        li { margin: 0; }
        .role { font-weight: 700; margin: 2px 0 0; }
        .meta { margin: 0; }
        .proj { font-weight: 700; margin: 2px 0 0; }
        .skill { margin: 0; }
        @page { size: A4; margin: 10mm 12mm; }
        @media print { body { padding: 0; max-width: none; } }
"""

HEADER = """    <h1>Brian Kyle L. Salor</h1>
    <p class="headline">{headline}</p>
    <p class="contact">Taguig City, Philippines | +63 970 540 6985 | <a href="mailto:briankylesalor02@gmail.com">briankylesalor02@gmail.com</a></p>
    <p class="contact"><a href="https://brian-k05.github.io/Portfolio">brian-k05.github.io/Portfolio</a> | <a href="https://www.linkedin.com/in/briankylesalor">linkedin.com/in/briankylesalor</a> | <a href="https://github.com/Brian-K05">github.com/Brian-K05</a></p>
"""

# ---- Master facts (reused by every variant) --------------------------------
APEXED = {
    "team": "Contributed to a multi-developer team building an AI-assisted retail point-of-sale and Meta Messenger automation platform (still in development).",
    "meta": "Integrated Meta Messenger and Facebook Page APIs: signed webhooks, OAuth page connection, order receipts, owner handoff, and a live conversations inbox.",
    "rag": "Implemented Retrieval-Augmented Generation (RAG) with Qdrant and LLM APIs (OpenAI, DeepSeek) so customer replies draw on business-specific information.",
    "worker": "Built a customer-chat worker that calls business tools (catalog and orders) to answer product questions and take orders through Messenger.",
    "sched": "Built a Facebook Page post scheduler (scheduled publishing, retry, status polling); contributed to the Next.js/TypeScript frontend, Laravel API, and Supabase authentication.",
}
MACHICA_LEAD = "Led feature design and development of an insurance workflow system with one co-intern using Node.js and Supabase, integrating email, SMS, and spreadsheet automation; deployment was approved and three staff members were using it at internship completion."
MACHICA_BUILD = "Built most of the backend: REST APIs, authentication, the Supabase data model, a data-management module, and Edge Functions; also contributed to the frontend."
MACHICA_SUPPORT = "Provided desktop and printer technical support."
FREELANCE = [
    ("Sign2Text | April 2026 – Present", "Developed a Kotlin Android application for ASL alphabet recognition using camera-based hand landmark processing, MediaPipe, and on-device TensorFlow Lite inference."),
    ("Towards Safety | February 2026 – October 2026", "Developed React and Expo applications for emergency reporting and response, integrating Supabase authentication, role-based access, real-time incident updates, GPS, and notifications."),
    ("CSJS Learning Platform | April 2026 – July 2026", "Developed a Grade 7–10 learning platform for Colegio de San Juan Samar using React, Vite, and Supabase: lessons, quizzes, rankings, authentication, and teacher administration."),
]
PROJECTS = """    <p><strong>SlotBook</strong> — Appointment booking system with scheduling, reservation management, and administrative controls. Laravel, PHP, MySQL. <a href="https://github.com/Brian-K05/SlotBook">GitHub</a></p>
    <p><strong>DeskFlow</strong> — Support ticket management system with role-based access, status tracking, and CSV export. Node.js, Express, SQLite. <a href="https://deskflow-w1n5.onrender.com">Live demo</a> · <a href="https://github.com/Brian-K05/Deskflow">GitHub</a></p>
    <p><strong>PaperOut</strong> — Automated document generation tool that converts CSV records into Word certificates. Python, Flask. <a href="https://github.com/Brian-K05/PaperOut">GitHub</a></p>
"""
EDU = """    <h2>Education</h2>
    <p><strong>Bachelor of Science in Information Technology</strong> — Leyte Normal University | 2022 – June 2026<br>Competence in Practicum Award</p>

    <h2>Certifications</h2>
    <p>TESDA Computer Systems Servicing NC II · Machica Internship Completion Certificate — 486 hours</p>
"""


def li(items):
    return "    <ul>\n" + "\n".join(f"        <li>{t}</li>" for t in items) + "\n    </ul>\n"


def skills(rows):
    return "".join(f'    <p class="skill"><strong>{k}:</strong> {v}</p>\n' for k, v in rows)


def freelance():
    out = '    <p class="role">Freelance Software Developer</p>\n    <p class="meta">Independent developer on each project | February 2026 – Present</p>\n'
    for title, bullet in FREELANCE:
        out += f'    <p class="proj">{title}</p>\n' + li([bullet])
    return out


def page(title, headline, summary, skill_rows, apexed, machica, projects_h="Selected Projects", freelance_first=False):
    apx = ('    <p class="role">Software Developer (Part-Time, Contract)</p>\n'
           '    <p class="meta">Apexed | February 2026 – August 2026</p>\n' + li(apexed))
    mch = ('    <p class="role">IT Intern — Software Development &amp; Technical Support</p>\n'
           '    <p class="meta">Machica Firm, Inc. | February 2026 – May 2026 | 486 hours</p>\n' + li(machica))
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex, nofollow">
    <title>{title}</title>
    <style>{CSS}    </style>
</head>
<body>
{HEADER.format(headline=headline)}
    <h2>Professional Summary</h2>
    <p>{summary}</p>

    <h2>Technical Skills</h2>
{skills(skill_rows)}
    <h2>Professional Experience</h2>
{apx}
{freelance()}
{mch}
    <h2>{projects_h}</h2>
{PROJECTS}
{EDU}</body>
</html>
"""


DEV = page(
    "Brian Kyle L. Salor — Software Developer",
    "Software Developer | Full-Stack, Backend &amp; AI Integration",
    "Software Developer (BSIT, June 2026) with hands-on experience in full-stack web and mobile development, backend APIs, and AI-assisted business automation. Contributed to a startup point-of-sale and Messenger automation platform, led an internship insurance workflow system with one co-intern, and delivered independent React, Expo, and Kotlin projects.",
    [("Languages", "JavaScript, TypeScript, PHP, Python, Kotlin"),
     ("Web &amp; Backend", "React, Next.js, Node.js, Express, Laravel, REST APIs"),
     ("Mobile", "React Native, Expo, Android (Kotlin)"),
     ("Databases", "PostgreSQL, Supabase, MySQL, SQLite, Qdrant"),
     ("AI &amp; Automation", "RAG, LLM API Integration (OpenAI, DeepSeek, Gemini), Meta Messenger API, MediaPipe, TensorFlow Lite"),
     ("Tools &amp; Practices", "Git, GitHub, Render, Railway, Debugging, Software Testing")],
    [APEXED["team"], APEXED["meta"], APEXED["rag"], APEXED["sched"]],
    [MACHICA_LEAD, MACHICA_SUPPORT],
)

AI = page(
    "Brian Kyle L. Salor — AI Integration & Automation Developer",
    "AI Integration &amp; Automation Developer | Messenger, RAG &amp; LLM APIs",
    "Developer focused on applied AI integration and business automation (LLM APIs and RAG, not model training). Built Meta Messenger and Facebook Page integrations, Qdrant-based RAG, and LLM-powered customer chat on a startup point-of-sale platform, and automated email, SMS, and spreadsheet workflows for an insurance system during a 486-hour internship. BSIT, June 2026.",
    [("AI &amp; Automation", "RAG, LLM API Integration (OpenAI, DeepSeek, Gemini), Meta Messenger &amp; Graph API, Webhooks, Workflow Automation, MediaPipe, TensorFlow Lite"),
     ("Backend &amp; APIs", "Node.js, Express, Laravel, REST APIs, Supabase Edge Functions"),
     ("Databases", "Qdrant (vector), PostgreSQL, Supabase, MySQL, SQLite"),
     ("Languages", "TypeScript, JavaScript, Python, PHP, Kotlin"),
     ("Frontend &amp; Mobile", "React, Next.js, React Native, Expo"),
     ("Tools", "Git, GitHub, Render, Railway, Debugging, Software Testing")],
    [APEXED["team"], APEXED["rag"], APEXED["worker"], APEXED["meta"]],
    [MACHICA_LEAD, MACHICA_SUPPORT],
)

# Technical VA: shorter body, admin skills kept from the earlier VA resume.
VA = page(
    "Brian Kyle L. Salor — Technical Virtual Assistant",
    "Technical Virtual Assistant | Business Automation &amp; Web Support",
    "Technical virtual assistant with a software background: business automation, API integrations, spreadsheet and document workflows, and desktop and printer support. Helped build Messenger-based customer chat and order automation for a startup point-of-sale platform, and email, SMS, and spreadsheet automation for an insurance office. English: strongest in writing, conversational in speaking. Open to remote, hybrid, or onsite work; based in Taguig, Philippines.",
    [("Admin &amp; Operations", "Inbox and calendar management, documents, follow-ups, data entry, spreadsheets, simple SOPs"),
     ("Tools", "Google Workspace, Microsoft Office, Canva, Slack, Zoom"),
     ("Automation &amp; Integration", "Meta Messenger, email/SMS automation, spreadsheet reporting, REST APIs, RAG chat assistants"),
     ("Build", "Node.js, Laravel, Python, React, Supabase, MySQL, Git/GitHub"),
     ("Technical Support", "Desktop and printer support (TESDA Computer Systems Servicing NC II)")],
    [APEXED["team"], APEXED["meta"], APEXED["worker"]],
    [MACHICA_LEAD, MACHICA_SUPPORT],
    projects_h="Selected Projects",
)


# General entry-level: IT graduate for support, admin, data, and operations roles (including non-IT).
GEN_BODY = """    <h2>Professional Summary</h2>
    <p>Information Technology graduate (BSIT, June 2026) with a 486-hour internship, hands-on technical support experience, and practical office tools. Provided desktop and printer support, led the build of an insurance workflow system used by office staff, and worked on a startup customer-chat platform. Available for onsite, hybrid, or remote work. English: strongest in writing, conversational in speaking.</p>

    <h2>Skills</h2>
    <p class="skill"><strong>Technical Support:</strong> Desktop and printer support, troubleshooting, system servicing (TESDA CSS NC II)</p>
    <p class="skill"><strong>Admin &amp; Office:</strong> Data entry, spreadsheets, documents, inbox and calendar management, follow-ups, simple SOPs</p>
    <p class="skill"><strong>Tools:</strong> Google Workspace, Microsoft Office, Canva, Slack, Zoom</p>
    <p class="skill"><strong>Technical:</strong> Web and app development (JavaScript, TypeScript, Python, PHP), Supabase, MySQL, Git/GitHub, workflow automation</p>

    <h2>Experience</h2>
    <p class="role">IT Intern — Software Development &amp; Technical Support</p>
    <p class="meta">Machica Firm, Inc. | February 2026 – May 2026 | 486 hours</p>
    <ul>
        <li>Provided desktop and printer technical support to office staff.</li>
        <li>Led development of an insurance workflow system with one co-intern, including email, SMS, and spreadsheet automation; three staff members were using it at internship completion.</li>
        <li>Deployed, tested, and maintained the system over the internship.</li>
    </ul>
    <p class="role">Software Developer (Part-Time, Contract)</p>
    <p class="meta">Apexed | February 2026 – August 2026</p>
    <ul>
        <li>Contributed to a startup platform connecting a retail point-of-sale with Facebook Messenger, including customer-chat automation, order receipts, and a live conversations inbox (platform still in development).</li>
        <li>Worked in a multi-developer team: debugging, testing, and delivering assigned features.</li>
    </ul>
    <p class="role">Independent Developer</p>
    <p class="meta">February 2026 – Present</p>
    <ul>
        <li>Built an Android sign-language recognition app, an emergency reporting app, and a school learning platform on my own.</li>
    </ul>

"""
GEN = f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex, nofollow">
    <title>Brian Kyle L. Salor — Entry-Level IT and Operations</title>
    <style>{CSS}    </style>
</head>
<body>
{HEADER.format(headline="IT Graduate | Technical Support, Administrative &amp; Data Support")}
{GEN_BODY}{EDU}</body>
</html>
"""

OUT = [
    ("software-developer.html", DEV, "Brian-Kyle-Salor-Software-Developer-Resume.pdf"),
    ("ai-automation.html", AI, "Brian-Kyle-Salor-AI-Automation-Resume.pdf"),
    ("technical-va.html", VA, "Brian-Kyle-Salor-Technical-VA-Resume.pdf"),
    ("general-entry-level.html", GEN, "Brian-Kyle-Salor-General-Resume.pdf"),
]
CHROME = next((c for c in (r"C:\Program Files\Google\Chrome\Application\chrome.exe",
                           r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe") if Path(c).exists()), None)
for html_name, html, pdf_name in OUT:
    (HERE / html_name).write_text(html, encoding="utf-8")
    if CHROME:
        subprocess.run([CHROME, "--headless", "--disable-gpu", "--no-pdf-header-footer",
                        f"--print-to-pdf={ROOT / pdf_name}", (HERE / html_name).as_uri()],
                       check=True, capture_output=True)
print("wrote 4 HTML variants" + (" and 4 PDFs" if CHROME else " (no Chrome found: print PDFs manually)"))
