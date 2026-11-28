import json
import os

JSON_PATH = "/Users/kalyan/Downloads/2027/NESFIC2026/D-24-Obstetric-Ultrasound-Screening/proposal/proposal_sections.json"
MD_PATH = "/Users/kalyan/Downloads/2027/NESFIC2026/D-24-Obstetric-Ultrasound-Screening/proposal/NESFIC-D-24-Proposal-Content.md"

with open(JSON_PATH, "r", encoding="utf-8") as f:
    sections = json.load(f)

md_lines = [
    "# NESFIC-D-24 Proposal Document Contents",
    "**Problem Statement**: Expanding Access to Obstetric Ultrasound Screening (Health & Family Welfare Department, Govt. of Assam – NHM Assam)",
    "**Proposed Solution**: MatriSono AI — AI-Assisted Point-of-Care Obstetric Ultrasound Screening & Tele-Review Platform\n",
]

all_ok = True
for s in sections:
    words = len(s["content"].split())
    status = "OK" if words <= 500 else "EXCEEDS 500!"
    if words > 500:
        all_ok = False
    print(f"Section {s['number']:2d} ({s['title'][:42]:42s}): {words:3d}/500 words [{status}]")
    md_lines.append(f"## {s['number']}. {s['title']} ({words}/500 words)\n")
    md_lines.append(s["content"] + "\n")

with open(MD_PATH, "w", encoding="utf-8") as f:
    f.write("\n".join(md_lines))

if not all_ok:
    raise SystemExit("ERROR: One or more sections exceeded 500 words!")
print("\nAll 12 sections are within the 500-word limit and written to NESFIC-D-24-Proposal-Content.md.")
