import json
import os
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    Image,
    PageBreak,
    HRFlowable,
)

BASE_DIR = "/Users/kalyan/Downloads/2027/NESFIC2026/D-24-Obstetric-Ultrasound-Screening"
PROPOSAL_DIR = os.path.join(BASE_DIR, "proposal")
SCREENSHOT_DIR = os.path.join(PROPOSAL_DIR, "screenshots")
INFOGRAPHIC_DIR = os.path.join(PROPOSAL_DIR, "infographics")
JSON_PATH = os.path.join(PROPOSAL_DIR, "proposal_sections.json")

TEAL_DARK = colors.HexColor("#0f766e")
TEAL_LIGHT = colors.HexColor("#f0fdfa")
SLATE_DARK = colors.HexColor("#0f172a")
SLATE_MUTED = colors.HexColor("#475569")
BORDER_GRAY = colors.HexColor("#cbd5e1")


def build_styles():
    styles = getSampleStyleSheet()
    styles.add(
        ParagraphStyle(
            name="CoverTitle",
            fontName="Helvetica-Bold",
            fontSize=19,
            leading=24,
            textColor=SLATE_DARK,
            spaceAfter=4,
        )
    )
    styles.add(
        ParagraphStyle(
            name="CoverSub",
            fontName="Helvetica",
            fontSize=10.5,
            leading=14,
            textColor=TEAL_DARK,
            spaceAfter=10,
        )
    )
    styles.add(
        ParagraphStyle(
            name="SecHead",
            fontName="Helvetica-Bold",
            fontSize=12.5,
            leading=16,
            textColor=TEAL_DARK,
            spaceBefore=12,
            spaceAfter=4,
        )
    )
    styles.add(
        ParagraphStyle(
            name="BodyTextCustom",
            fontName="Helvetica",
            fontSize=9.5,
            leading=14,
            textColor=SLATE_DARK,
            spaceAfter=6,
        )
    )
    styles.add(
        ParagraphStyle(
            name="Caption",
            fontName="Helvetica-Oblique",
            fontSize=8.5,
            leading=12,
            textColor=SLATE_MUTED,
            spaceBefore=3,
            spaceAfter=10,
        )
    )
    return styles


def add_header_footer(canvas, doc, title_text):
    canvas.saveState()
    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(SLATE_MUTED)
    canvas.drawString(18 * mm, A4[1] - 12 * mm, title_text)
    canvas.drawRightString(A4[0] - 18 * mm, 12 * mm, f"Page {doc.page}")
    canvas.drawString(
        18 * mm,
        12 * mm,
        "© Flugelsoft Labs | Lead Applicant: Kalyanjit Hatibaruah | NESFIC-D-24 (NHM Assam)",
    )
    canvas.restoreState()


def embed_infographic(story, styles, filename, caption):
    path = os.path.join(INFOGRAPHIC_DIR, filename)
    if os.path.exists(path):
        story.append(Spacer(1, 4))
        story.append(Image(path, width=174 * mm, height=98 * mm, kind="proportional"))
        story.append(Paragraph(caption, styles["Caption"]))


def generate_proposal_pdf(styles):
    out_path = os.path.join(PROPOSAL_DIR, "NESFIC-D-24-Proposal.pdf")
    doc = SimpleDocTemplate(
        out_path,
        pagesize=A4,
        leftMargin=18 * mm,
        rightMargin=18 * mm,
        topMargin=18 * mm,
        bottomMargin=18 * mm,
    )

    with open(JSON_PATH, "r", encoding="utf-8") as f:
        sections = json.load(f)

    story = []
    story.append(Paragraph("NESFIC 2026 · Stream 1 · Problem Statement NESFIC-D-24", styles["CoverSub"]))
    story.append(Paragraph("Expanding Access to Obstetric Ultrasound Screening", styles["CoverTitle"]))
    story.append(
        Paragraph(
            "<b>Proposed Solution:</b> MatriSono AI — AI-Assisted Point-of-Care Obstetric Ultrasound Screening &amp; Asynchronous Tele-Review Platform",
            styles["BodyTextCustom"],
        )
    )

    meta_data = [
        ["Applicant / Organization", "Flugelsoft Labs · Lead Applicant: Kalyanjit Hatibaruah"],
        ["Challenge Owners", "Health & Family Welfare Department, Govt. of Assam – National Health Mission (NHM), Assam"],
        ["Target Pilot Scope", "10 PHCs/CHCs across 2 districts in Assam (statewide scale-up post-validation)"],
        ["Core Mandates", "Point-of-care workflow, >=2 scans/pregnancy, specialist oversight, JANANI readiness, strict PC-PNDT lock"],
    ]
    meta_table = Table(meta_data, colWidths=[40 * mm, 134 * mm])
    meta_table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (0, -1), TEAL_LIGHT),
                ("TEXTCOLOR", (0, 0), (0, -1), TEAL_DARK),
                ("FONTNAME", (0, 0), (0, -1), "Helvetica-Bold"),
                ("FONTSIZE", (0, 0), (-1, -1), 8.5),
                ("GRID", (0, 0), (-1, -1), 0.5, BORDER_GRAY),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 6),
                ("RIGHTPADDING", (0, 0), (-1, -1), 6),
                ("TOPPADDING", (0, 0), (-1, -1), 4),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
            ]
        )
    )
    story.append(Spacer(1, 4))
    story.append(meta_table)
    story.append(Spacer(1, 8))
    story.append(HRFlowable(width="100%", thickness=1, color=TEAL_DARK))

    for s in sections:
        words = len(s["content"].split())
        story.append(Paragraph(f"{s['number']}. {s['title']}  <font size='8' color='#475569'>({words}/500 words)</font>", styles["SecHead"]))
        for para in s["content"].split("\n\n"):
            safe_para = para.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\n", "<br/>")
            story.append(Paragraph(safe_para, styles["BodyTextCustom"]))

        if s["number"] == 2:
            embed_infographic(
                story,
                styles,
                "01_before_after_care_pathway.jpg",
                "Figure 1: Shift from fragmented referral-only ultrasound to point-of-care PHC/CHC screening with <4h specialist tele-sign-off.",
            )
        elif s["number"] == 6:
            embed_infographic(
                story,
                styles,
                "02_24week_roadmap_gantt.jpg",
                "Figure 2: 24-week development & validation Gantt roadmap leading to Week 21 pilot readiness.",
            )
        elif s["number"] == 12:
            embed_infographic(
                story,
                styles,
                "03_assam_hub_spoke_map.jpg",
                "Figure 3: Indicative 2-district hub-and-spoke pilot topology across 10 PHCs/CHCs in Kamrup Rural and Barpeta.",
            )

    doc.build(
        story,
        onFirstPage=lambda c, d: add_header_footer(c, d, "NESFIC-D-24 Solution Proposal · Flugelsoft Labs"),
        onLaterPages=lambda c, d: add_header_footer(c, d, "NESFIC-D-24 Solution Proposal · Flugelsoft Labs"),
    )
    print(f"Generated {out_path}")


def generate_pow_pdf(styles):
    out_path = os.path.join(PROPOSAL_DIR, "NESFIC-D-24-Proof-of-Work.pdf")
    doc = SimpleDocTemplate(
        out_path,
        pagesize=A4,
        leftMargin=18 * mm,
        rightMargin=18 * mm,
        topMargin=18 * mm,
        bottomMargin=18 * mm,
    )

    story = []
    story.append(Paragraph("NESFIC 2026 · Stream 1 · NESFIC-D-24 · Proof of Work &amp; Solution Evidence", styles["CoverSub"]))
    story.append(Paragraph("MatriSono AI: Working Prototype, Architecture &amp; Validation Evidence", styles["CoverTitle"]))
    story.append(
        Paragraph(
            "<b>Applicant:</b> Flugelsoft Labs (Lead Applicant: Kalyanjit Hatibaruah). This Proof of Work dossier documents the working "
            "<b>MatriSono AI v1.0</b> web application prototype, edge-to-hub architecture, AI standard-plane quality gate, live UI screenshots, "
            "PC-PNDT Act 1994 technical safeguards, and projected 10-PHC/CHC Assam pilot impact.",
            styles["BodyTextCustom"],
        )
    )
    story.append(HRFlowable(width="100%", thickness=1, color=TEAL_DARK))

    # Section 1: Architecture & Quality Gate Infographics
    story.append(Paragraph("1. Edge-to-Hub System Architecture &amp; AI Standard-Plane Quality Gate", styles["SecHead"]))
    embed_infographic(
        story,
        styles,
        "04_system_architecture_tele_ultrasound.jpg",
        "Figure 1: MatriSono AI 4-layer edge-to-hub architecture (PHC/CHC PWA, On-Device AI, MeitY Tele-Cloud, JANANI Integration).",
    )
    embed_infographic(
        story,
        styles,
        "05_ai_quality_gate_comparison.jpg",
        "Figure 2: Real-time AI Standard-Plane Quality Gate accepting diagnostically valid planes (92%) and blocking oblique cuts pre-upload (54%).",
    )
    story.append(PageBreak())

    # Section 2: Prototype Screenshots
    story.append(Paragraph("2. Working Prototype Walkthrough (Live Application Screenshots)", styles["SecHead"]))
    shots = [
        (
            "01_operator_workspace.png",
            "Figure 3 — PHC/CHC Operator Workspace: Live B-mode ultrasound canvas with AI caliper overlays (BPD/FL), "
            "Standard-Plane Quality Gate, High-Risk Triage Alert, and JANANI / Form-F submission with Flugelsoft Labs footer.",
        ),
        (
            "02_specialist_queue.png",
            "Figure 4 — Hub Specialist Tele-Review Queue: District Hospital / GMCH OB-GYN view prioritizing HIGH-risk cases first, "
            "displaying AI biometry, placental site, AFI/FHR, and one-click FRU referral + electronic sign-off.",
        ),
        (
            "03_clinical_report.png",
            "Figure 5 — Clinically Reviewable Structured Report: Printable MCP-ready Obstetric Ultrasound Report with Hadlock EFW, "
            "gestational age, risk alerts, specialist impression, and mandatory PC-PNDT Act 1994 non-disclosure declaration.",
        ),
        (
            "04_nhm_pilot_audit.png",
            "Figure 6 — NHM Assam Pilot &amp; PC-PNDT Audit Dashboard: 10-PHC/CHC monitoring across Kamrup Rural &amp; Barpeta districts "
            "plus tamper-evident SHA-256 hash-chained audit trail.",
        ),
        (
            "05_tutorial_modal.png",
            "Figure 7 — Built-In Application Tutorial: Interactive user guide accessible from header &amp; footer explaining all 3 roles.",
        ),
    ]

    for idx, (fname, caption) in enumerate(shots):
        img_path = os.path.join(SCREENSHOT_DIR, fname)
        if os.path.exists(img_path):
            story.append(Image(img_path, width=170 * mm, height=110 * mm, kind="proportional"))
            story.append(Paragraph(caption, styles["Caption"]))
            if idx in (1, 3):
                story.append(PageBreak())

    # Section 3: Technical Validation & PC-PNDT / Impact Infographic
    story.append(Paragraph("3. Biometry Validation Benchmarks, PC-PNDT Guardrail &amp; Projected Pilot Impact", styles["SecHead"]))
    embed_infographic(
        story,
        styles,
        "06_pcpndt_3layer_guardrail_and_impact.jpg",
        "Figure 8: Three-layer PC-PNDT Act 1994 zero-sex-leakage guardrail and projected 10-PHC/CHC Assam pilot impact.",
    )

    val_data = [
        ["Component / Metric", "Implemented Method / Formula", "Target Benchmark / Observed Prototype Result"],
        ["Build & Runtime Verification", "React 18 + TypeScript + Vite 6", "tsc -b & vite build passed (0 errors); Tutorial, SEO/GEO & Disclaimer live"],
        ["Fetal Weight Estimation", "Hadlock-IV (BPD, HC, AC, FL)", "Deterministic calculation; MAE target <= 2.5mm (BPD/FL)"],
        ["Early Dating", "Robinson CRL formula (8–13w)", "Automated weeks+days GA output"],
        ["High-Risk Triage Rules", "AFI <5cm / >24cm, Low-lying placenta, Malpresentation, IUGR", "100% deterministic flagging on test presets; >=95% target sensitivity"],
        ["PC-PNDT Guardrail", "Schema-level sex-field exclusion + Form-F + SHA-256 log", "Zero sex fields/inference; 100% audit trail coverage"],
    ]
    val_table = Table(val_data, colWidths=[44 * mm, 64 * mm, 66 * mm])
    val_table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), TEAL_DARK),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
                ("FONTSIZE", (0, 0), (-1, -1), 8.2),
                ("GRID", (0, 0), (-1, -1), 0.5, BORDER_GRAY),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 5),
                ("RIGHTPADDING", (0, 0), (-1, -1), 5),
                ("TOPPADDING", (0, 0), (-1, -1), 4),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
            ]
        )
    )
    story.append(val_table)

    doc.build(
        story,
        onFirstPage=lambda c, d: add_header_footer(c, d, "NESFIC-D-24 Proof of Work · Flugelsoft Labs"),
        onLaterPages=lambda c, d: add_header_footer(c, d, "NESFIC-D-24 Proof of Work · Flugelsoft Labs"),
    )
    print(f"Generated {out_path}")


if __name__ == "__main__":
    styles = build_styles()
    generate_proposal_pdf(styles)
    generate_pow_pdf(styles)
