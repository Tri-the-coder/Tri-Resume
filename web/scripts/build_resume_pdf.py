#!/usr/bin/env python3
"""Generate the A4 résumé PDF from src/data/resume.json (single source of truth).

Output: public/resume.pdf  (served as /resume.pdf and linked from the site).

ATS-friendly: real selectable text, single column, standard Helvetica fonts,
no images, no layout tables. Requires: pip install reportlab (>=3.6, Python 3.10+
for newest versions). Run from web/:  python3 scripts/build_resume_pdf.py
"""

import json
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import HRFlowable, Paragraph, SimpleDocTemplate, Spacer

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "src" / "data" / "resume.json"
OUT = ROOT / "public" / "resume.pdf"

INK = colors.HexColor("#111111")
MUTED = colors.HexColor("#555555")
RULE = colors.HexColor("#bbbbbb")

base = ParagraphStyle("base", fontName="Helvetica", fontSize=9.5, leading=13, textColor=INK, alignment=TA_LEFT)
name_s = ParagraphStyle("name", parent=base, fontName="Helvetica-Bold", fontSize=20, leading=24)
title_s = ParagraphStyle("title", parent=base, fontName="Helvetica-Bold", fontSize=11, leading=14)
meta_s = ParagraphStyle("meta", parent=base, fontSize=8.5, leading=12, textColor=MUTED)
h_s = ParagraphStyle("h", parent=base, fontName="Helvetica-Bold", fontSize=10.5, leading=14, spaceBefore=8, spaceAfter=2)
role_s = ParagraphStyle("role", parent=base, fontName="Helvetica-Bold", fontSize=9.5, leading=13)
sub_s = ParagraphStyle("sub", parent=base, fontSize=9, leading=12, textColor=MUTED)
bullet_s = ParagraphStyle("bullet", parent=base, leftIndent=10, spaceAfter=1)
note_s = ParagraphStyle("note", parent=base, fontSize=8.5, leading=11.5, textColor=MUTED)


def esc(text: str) -> str:
    """Escape text for ReportLab's mini-markup (&, <, >)."""
    return str(text).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def section(title: str):
    return [
        Paragraph(esc(title.upper()), h_s),
        HRFlowable(width="100%", thickness=0.6, color=RULE, spaceBefore=2, spaceAfter=4),
    ]


def contact_line(p: dict, c: dict) -> str:
    bits = [p["location"]]
    bits += [f"{link['label']}: {link['url']}" for link in c["links"]]
    for key, label in (("email", "Email"), ("phone", "Phone"), ("github", "GitHub"), ("linkedin", "LinkedIn")):
        if c.get(key):
            bits.append(f"{label}: {c[key]}")
    return "  |  ".join(esc(b) for b in bits)



def build_story(d: dict):
    p, c = d["person"], d["contact"]
    story = [
        Paragraph(esc(p["name"]), name_s),
        Paragraph(esc(p["title"]), title_s),
        Paragraph(contact_line(p, c), meta_s),
        Spacer(1, 6),
    ]

    story += section("Professional Summary")
    story.append(Paragraph(esc(p["intro"]), base))

    story += section("Professional Experience")
    for e in d["experience"]:
        emp = f" · {e['employment']}" if e.get("employment") else ""
        story.append(Paragraph(esc(f"{e['position']} — {e['organization']}{emp}"), role_s))
        story.append(Paragraph(esc(e["period"]), sub_s))
        story.append(Paragraph(esc(e["description"]), bullet_s))
        if e.get("overlapNote"):
            story.append(Paragraph(esc(e["overlapNote"]), note_s))
        story.append(Spacer(1, 5))

    story += section("Selected Projects")
    for pr in d["projects"]:
        story.append(Paragraph(esc(f"{pr['name']} — {pr['category']}"), role_s))
        story.append(Paragraph(esc(pr["overview"]), bullet_s))
        if pr.get("capabilities"):
            story.append(Paragraph(esc("Key capabilities: " + ", ".join(pr["capabilities"])), bullet_s))
        if pr.get("technology"):
            story.append(Paragraph(esc("Technology: " + ", ".join(pr["technology"])), bullet_s))
        if pr.get("url"):
            story.append(Paragraph(esc("Live site: " + pr["url"]), bullet_s))
        if pr.get("note"):
            story.append(Paragraph(esc(pr["note"]), note_s))
        story.append(Spacer(1, 5))

    story += section("Technical Skills")
    for g in d["skills"]:
        story.append(Paragraph(esc(f"{g['group']}: " + ", ".join(g["items"])), bullet_s))

    story += section("Education")
    for ed in d["education"]:
        story.append(Paragraph(esc(f"{ed['institution']} — {ed['qualification']}, {ed['year']}"), bullet_s))
        if ed.get("note"):
            story.append(Paragraph(esc(ed["note"]), note_s))
    for cert in d["certifications"]:
        story.append(Paragraph(esc(f"Certification: {cert['name']} — {cert['provider']} ({cert['year']})"), bullet_s))

    story += section("Awards & Recognition")
    r = d["recognition"]
    for a in r["awards"]["items"]:
        story.append(Paragraph(esc(f"{a['title']} — {a['year']} ({r['awards']['organization']})"), bullet_s))
    u = r["universityPartnership"]
    story.append(Paragraph(esc(f"AI Partner, {u['organization']} — {u['year']}"), bullet_s))
    story.append(Paragraph(esc(u["note"]), note_s))
    il = r["internationalLearning"]
    story.append(Paragraph(esc(
        f"{il['event']} — {il['duration']}, {il['location']}. Organizer: {il['organizer']}. "
        f"Trainer: {il['trainer']}. Participants: {il['participants']}. {il['role']}"
    ), bullet_s))
    story.append(Paragraph(esc(il["note"]), note_s))
    m = r["mediaFeature"]
    story.append(Paragraph(esc(
        f"Media feature: {m['publication']}, {m['date']} — \u201c{m['headline']}\u201d. Credited role: {m['credit']}."
    ), bullet_s))
    story.append(Paragraph(esc(m["note"]), note_s))

    story += section("Languages")
    story.append(Paragraph(esc(", ".join(lang["name"] for lang in d["languages"])), bullet_s))
    return story


def footer(canvas, doc):
    canvas.saveState()
    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(MUTED)
    canvas.drawRightString(A4[0] - 18 * mm, 10 * mm, f"Page {doc.page}")
    canvas.restoreState()


def main():
    data = json.loads(DATA.read_text(encoding="utf-8"))
    OUT.parent.mkdir(parents=True, exist_ok=True)
    doc = SimpleDocTemplate(
        str(OUT),
        pagesize=A4,
        leftMargin=18 * mm,
        rightMargin=18 * mm,
        topMargin=16 * mm,
        bottomMargin=16 * mm,
        title=f"{data['person']['name']} — Résumé",
        author=data["person"]["name"],
        subject=data["person"]["title"],
    )
    doc.build(build_story(data), onFirstPage=footer, onLaterPages=footer)
    print(f"wrote {OUT}")


if __name__ == "__main__":
    main()
