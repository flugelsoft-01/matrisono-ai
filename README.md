# MatriSono AI — Obstetric Ultrasound Screening & Tele-Review (NESFIC-D-24)

**Live Demo:** https://matrisono-ai.pages.dev/  
**Lead Applicant:** Kalyanjit Hatibaruah  
**Organization:** Flugelsoft Labs  
**Challenge:** NESFIC 2026 · Stream 1 · `NESFIC-D-24` (*Expanding Access to Obstetric Ultrasound Screening*, Health & Family Welfare Department, Govt. of Assam – NHM Assam)

## Overview
MatriSono AI is an AI-assisted point-of-care obstetric ultrasound screening and asynchronous tele-review platform designed for Assam's hub-and-spoke public health network (PHCs/CHCs → District/Medical College Specialist Hubs).

### Key Capabilities
- **PHC/CHC Operator Workspace**: JANANI-aligned maternal intake, ≥2-scan pregnancy tracker (Early, Anomaly, Late), live B-mode ultrasound canvas & image upload, AI Standard-Plane Quality Gate, and Hadlock-IV / Robinson biometry & risk triage.
- **Hub Specialist Tele-Review Queue**: High-risk-prioritized asynchronous review, clinical impression, FRU referral trigger, and printable MCP-ready reports.
- **Strict PC-PNDT Act 1994 Compliance**: Zero fetal-sex fields or inference, Form-F metadata enforcement, and SHA-256 hash-chained audit logging.
- **NHM Pilot & Audit Dashboard**: Monitoring across 10 PHCs/CHCs in 2 districts (Kamrup Rural & Barpeta).

## Running the Web Application
```bash
cd app
npm install
npm run dev
```

## Repository Contents
- `app/` — React 18 + TypeScript + Vite 6 + Tailwind CSS v4 prototype application
- `proposal/` — 12-section proposal content (`NESFIC-D-24-Proposal-Content.md`), `NESFIC-D-24-Proposal.pdf`, `NESFIC-D-24-Proof-of-Work.pdf`, 16:9 infographics, and live UI screenshots
- `scripts/` — Word-count verification, Playwright screenshot capture, Gemini Pro infographic automation, and ReportLab PDF generation
