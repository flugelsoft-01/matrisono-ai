# NESFIC-D-24 Proposal Document Contents
**Problem Statement**: Expanding Access to Obstetric Ultrasound Screening (Health & Family Welfare Department, Govt. of Assam – NHM Assam)
**Proposed Solution**: MatriSono AI — AI-Assisted Point-of-Care Obstetric Ultrasound Screening & Tele-Review Platform

## 1. Problem understanding & user workflow (350/500 words)

Assam faces a severe gap in equitable obstetric ultrasound coverage due to an acute shortage of authorised radiologists, sonologists, and obstetricians, who are disproportionately concentrated in urban medical colleges, district hospitals, and private diagnostic centres. While clinical guidelines and National Health Mission (NHM) Assam protocols recommend at least two obstetric ultrasound screenings during pregnancy—covering early viability/dating (8–13 weeks), mid-trimester anomaly screening (18–22 weeks), and late-pregnancy growth/placental assessment (32–36 weeks)—rural pregnant women served by Primary Health Centres (PHCs), Community Health Centres (CHCs), tea-garden hospitals, and riverine char areas frequently miss one or both scans.

In the current workflow, a pregnant woman registered under ANC and tracked in JANANI visits a sub-centre or PHC/CHC, where an ANM or Medical Officer (MO) identifies the need for an ultrasound. Because authorised ultrasound specialists and functional screening workflows are unavailable at most peripheral PHCs/CHCs, the patient is referred to a distant District Hospital or private clinic. This creates long travel distances, high out-of-pocket expenditure on transport and private scan fees, wage loss for accompanying family members, and multi-week delays in scheduling. Consequently, high-risk conditions such as fetal growth restriction (IUGR), placenta previa, malpresentation, oligohydramnios, multiple gestation, and early viability complications are detected late—often only during emergency obstetric admissions.

The primary users and beneficiaries are: (1) pregnant women and newborns in rural and underserved blocks of Assam; (2) frontline PHC/CHC Medical Officers, trained nurses/ANMs, and ASHA workers who coordinate ANC follow-up and referrals; (3) hub OB-GYNs and radiologists at District Hospitals/Medical Colleges who must provide clinical oversight across large catchment populations; and (4) NHM Assam and District Appropriate Authorities overseeing maternal health outcomes and PC-PNDT compliance.

The specific gaps addressed are: (a) lack of guided, quality-assured point-of-care scan acquisition at lower-level facilities; (b) absence of an asynchronous tele-ultrasound workflow that decouples image acquisition from specialist interpretation; (c) fragmented tracking of the two-scan target alongside JANANI records; and (d) the need for built-in, auditable PC-PNDT safeguards that strictly prevent sex determination. The intended outcome is earlier identification of maternal-fetal risks, reduced travel and financial burden, higher two-scan completion rates, and a scalable hub-and-spoke screening model across Assam.

## 2. Proposed solution & key features (313/500 words)

We propose MatriSono AI, an AI-assisted point-of-care obstetric ultrasound screening and asynchronous tele-review platform designed for NHM Assam's hub-and-spoke public health network. Rather than requiring a full-time radiologist at every PHC/CHC, MatriSono AI enables trained PHC/CHC Medical Officers or authorised peripheral operators using portable point-of-care ultrasound (POCUS) devices to capture standardized obstetric sweeps/frames, validate image quality on-site, and route structured, clinically reviewable studies to remote hub specialists for sign-off.

The solution comprises five integrated modules:
1. JANANI-Aligned Maternal Intake & Two-Scan Tracker: Captures maternal demographics, LMP/EDD, and JANANI ID (subject to departmental API/export permissions), automatically tracking completion across early (8–13w), anomaly (18–22w), and late-pregnancy (32–36w) windows to enforce the >=2 scans-per-pregnancy target.
2. AI Standard-Plane Quality Gate: Evaluates acquired frames in real time for key obstetric planes—Crown-Rump Length (CRL), Transthalamic Head (BPD/HC), Abdominal Circumference (AC), Femur Length (FL), Placental Localization, and Amniotic Fluid Index (AFI)—providing immediate pass/re-acquire guidance so peripheral operators capture diagnostically usable views.
3. Automated Biometry & Risk Triage Engine: Computes fetal biometry, Hadlock estimated fetal weight (EFW), gestational age, and growth percentiles, while flagging high-risk indicators (suspected IUGR, low-lying/marginal placenta, malpresentation, oligohydramnios/polyhydramnios, and abnormal fetal heart rate) for priority review.
4. Asynchronous Hub Specialist Tele-Review Queue: Routes studies to District Hospital/Medical College OB-GYNs and radiologists with high-risk cases prioritized first. Specialists inspect caliper overlays, adjust measurements if needed, record clinical impressions, trigger First Referral Unit (FRU) referrals, and electronically sign structured PDF reports.
5. PC-PNDT Compliance & NHM Pilot Dashboard: Enforces zero fetal-sex fields or genital-plane inference at UI, model, and database levels; mandates Form-F operator/facility registration metadata; and maintains a tamper-evident audit trail alongside district-level coverage analytics.

Compared to the current approach—where patients travel long distances for specialist-only scans or receive unstandardized paper notes—MatriSono AI brings screening to the PHC/CHC, preserves specialist clinical oversight through tele-sign-off, cuts turnaround to a few hours, and embeds statutory PC-PNDT governance by design.

## 3. Describe User Journey,Witeframes, Prototype & Proof of Work (325/500 words)

Proposed User Journey:
Step 1 (Intake & Window Check): At a PHC/CHC, the trained operator logs in with role-based credentials and enters or syncs the pregnant woman's JANANI ID, LMP/EDD, and facility PC-PNDT registration. The system displays her screening history and highlights whether she is due for her Early, Anomaly, or Late scan.
Step 2 (Guided Acquisition & AI Quality Gate): Using a portable POCUS probe (or uploaded DICOM/PNG frames in the web prototype), the operator captures standard obstetric planes. MatriSono AI scores each plane (0–100%) and prompts immediate re-acquisition if midline falx, portal vein, or femur alignment is suboptimal.
Step 3 (AI Biometry & Risk Triage): Once quality passes, the engine estimates GA, EFW, AFI, placental site, and presentation, assigning a LOW, MODERATE, or HIGH risk badge. Form-F metadata is locked and the study enters the encrypted tele-review queue.
Step 4 (Hub Specialist Tele-Review & Sign-Off): An OB-GYN or radiologist at the District/Medical College hub opens the prioritized queue, reviews the scan with caliper overlays, verifies or edits measurements, adds clinical notes, triggers an FRU referral if high-risk, and signs off on a standardized clinical report.
Step 5 (Patient Action & JANANI Sync): The PHC/CHC prints or shares the signed report for the patient's MCP card, ASHA workers follow up on FRU referrals, and structured screening dates sync back to JANANI/NHM dashboards.

Prototype & Proof of Work Evidence:
We have developed and verified a working interactive web application prototype of MatriSono AI (React, TypeScript, Vite, Tailwind CSS) tailored to NESFIC-D-24. The prototype implements all three operational roles (PHC/CHC Operator, Hub Specialist, NHM Pilot & Audit Admin), a live HTML5 Canvas B-mode ultrasound simulator with caliper overlays and custom image upload, Hadlock EFW/GA biometry calculations, multi-factor risk triage, printable clinical reports with statutory PC-PNDT declarations, and a 10-PHC/CHC 2-district pilot dashboard with hash-chained audit logs. Detailed wireframes, live application screenshots, architecture diagrams, and simulated validation metrics are compiled in the accompanying Proof of Work PDF.

## 4. Technology & solution architecture (275/500 words)

MatriSono AI follows a modular, edge-resilient hub-and-spoke architecture designed for low-bandwidth rural PHCs/CHCs and centralized NHM Assam clinical oversight.

1. Edge / PHC-CHC Client Layer: Built as a responsive Progressive Web Application (React, TypeScript, Tailwind CSS) with offline-first local persistence (IndexedDB/localStorage) so peripheral facilities can complete maternal intake, scan capture, and AI quality checks even during intermittent connectivity. It interfaces with portable USB/Wi-Fi POCUS devices (DICOM/UVC/PNG/MP4 sweep export) or local image uploads.
2. AI/ML Inference & Clinical Rules Layer: Comprises (a) a lightweight plane-classification and quality-scoring CNN (MobileNetV3/EfficientNet-Lite class, quantized to ONNX/TFLite for edge execution) that detects standard biometric planes and strictly excludes/drops any non-standard pelvic/genital views; (b) a U-Net/Mask-RCNN segmentation head for automated caliper placement (BPD, HC, AC, FL, CRL); and (c) deterministic clinical rules implementing Robinson CRL dating, Hadlock-IV EFW regression, AFI thresholds (<5 cm oligohydramnios, >24 cm polyhydramnios), placental localization, and presentation-based FRU triage.
3. Backend & Tele-Ultrasound API Layer: Containerized microservices (Node.js/FastAPI) exposing REST/FHIR-aligned endpoints for case queueing, role-based access control (RBAC), asynchronous DICOM/JPEG2000 frame compression, and electronic specialist sign-off. A dedicated JANANI Adapter Service supports HL7 FHIR / REST or batch CSV/JSON exchange pending NHM Assam API permissions.
4. Data & Compliance Layer: Encrypted PostgreSQL for structured clinical metadata, object storage (S3-compatible / on-premise NIC/MeitY-empanelled cloud) for de-identified ultrasound frames, and an append-only SHA-256 hash-chained audit table logging every scan, operator ID, facility PC-PNDT registration, and report signature.
5. Hosting & Deployment: Hosted on MeitY-empanelled / NIC-compliant Indian cloud infrastructure (or Assam State Data Centre) with TLS 1.3 in transit, AES-256 at rest, and zero external third-party telemetry, ensuring data sovereignty and low-latency access across District Hubs and peripheral PHCs/CHCs.

## 5. Development methodology & intermediate steps (271/500 words)

We follow an agile, clinical-safety-first V-model methodology combining iterative software sprints with continuous obstetrician and regulatory validation.

Phase 1 — Discovery & Clinical Workflow Mapping: Conduct structured field immersion with NHM Assam, District Appropriate Authorities, PHC/CHC MOs, and GMCH/District Hospital OB-GYNs. Finalize standard screening protocols (Early, Anomaly, Late), FRU referral criteria, JANANI data-field mappings, and PC-PNDT Form-F/device-lock specifications. Key output: Clinical Requirements Specification (CRS) and PC-PNDT Compliance Blueprint.

Phase 2 — UX Design & Architecture Prototyping: Design low-literacy-tolerant, high-contrast UI/UX wireframes for peripheral operators and rapid-review split-screen workflows for hub specialists. Establish database schemas with hard-coded exclusion of fetal-sex attributes. Key output: Interactive UI prototype (already built as MatriSono AI v1.0) and API/FHIR schema.

Phase 3 — AI Model Training & Clinical Rules Calibration: Curate and de-identify consented obstetric ultrasound datasets (public benchmarks such as HC18/FETAL_PLANES_DB supplemented by ethics-approved local POCUS sweeps). Train and quantize plane-quality and biometry segmentation models; calibrate deterministic Hadlock/Robinson/triage rules against senior radiologist ground truth. Key output: Validated ONNX/TFLite inference engine and benchmark report.

Phase 4 — MVP Integration & Offline-Sync Hardening: Integrate the edge PWA with POCUS image ingestion, compressed tele-review upload, specialist digital sign-off, printable MCP-ready PDF reports, and the JANANI interoperability adapter. Stress-test store-and-forward synchronization under simulated 2G/3G packet loss. Key output: Pilot-ready MVP deployed on staging servers.

Phase 5 — Shadow Testing, Usability & Regulatory Readiness: Run silent shadow-mode evaluations where trained operators acquire scans alongside routine specialist scans to measure biometry agreement, plane-quality pass rates, and specialist turnaround time. Refine UI prompts and referral thresholds based on operator feedback prior to the 10-PHC/CHC pilot. Key output: Pilot Readiness & Clinical Safety Dossier.

## 6. Development timeline & milestones (274/500 words)

The end-to-end development and validation roadmap spans 24 weeks (6 months), structured into five sequential phases leading to readiness for the 10-PHC/CHC two-district pilot:

Weeks 1–4 (Phase 1: Discovery, Ethics & Permissions): Finalize NHM Assam workflow alignment, JANANI schema mapping, and Institutional Ethics Committee (IEC) / PC-PNDT compliance sign-off. Milestone M1: Approved Clinical & Regulatory Specification. Dependency: NHM Assam nodal officer nomination and JANANI field documentation.

Weeks 5–10 (Phase 2: Core Platform & Tele-Review MVP): Harden the existing MatriSono AI prototype into a production-grade backend with RBAC, offline-first PWA sync, compressed image transport, Form-F metadata capture, and hash-chained audit logging. Milestone M2: Feature-complete Tele-Ultrasound Platform on MeitY-empanelled staging cloud. Dependency: POCUS device SDK/export format confirmation.

Weeks 11–16 (Phase 3: AI Quality Gate & Biometry Integration): Train, quantize, and benchmark the standard-plane quality classifier and biometry caliper models; integrate automated Hadlock EFW, GA, and high-risk triage alerts. Milestone M3: Benchmarked AI Inference Engine integrated into Edge PWA. Dependency: Access to de-identified calibration ultrasound frames.

Weeks 17–20 (Phase 4: Pre-Pilot Validation & Operator Training): Conduct retrospective agreement testing against senior radiologist/OB-GYN measurements, cybersecurity vulnerability assessment (VAPT), and hands-on training for 20 PHC/CHC operators and 4–6 hub specialists across two districts. Milestone M4: Clinical Safety & VAPT Sign-off; Trained Pilot Cohort.

Weeks 21–24 (Phase 5: Pilot Readiness & Controlled Go-Live): Deploy to 10 selected PHCs/CHCs across 2 districts in Assam, activate hub specialist queues and FRU referral tracking, and establish weekly NHM review cadence. Milestone M5: Solution Live & Ready for 10-PHC/CHC Pilot Validation at Week 21, with initial 4-week pilot baseline report by Week 24. Dependency: Facility PC-PNDT registration and POCUS hardware availability at pilot sites.

## 7. Data & information requirements (249/500 words)

Development, calibration, and pilot validation require well-defined clinical, operational, and interoperability datasets, governed by strict privacy and regulatory controls without assuming unconfirmed access:

1. Maternal & ANC Registry Data (JANANI Alignment): Minimal demographic and obstetric fields—JANANI Maternal ID (or temporary PHC ANC ID if API access is pending), age, block/village, LMP, EDD, gravida/para status, and prior scan dates. Development uses synthetic/anonymized records; live JANANI synchronization is explicitly contingent on formal data-sharing permissions, API specifications, and security clearance from NHM Assam.
2. Obstetric Ultrasound Imaging & Biometry Data: For AI model calibration and testing, de-identified 2D B-mode frames and short cine sweeps covering standard planes (CRL, BPD, HC, AC, FL, placenta, AFI) annotated by qualified radiologists/OB-GYNs. Initial development leverages open-access academic datasets (e.g., FETAL_PLANES_DB, HC18) and synthetic phantoms; any local Assam facility data will only be collected post-IEC approval and patient consent.
3. Facility & Regulatory Metadata: Verified list of the 10 pilot PHCs/CHCs, District Hubs, FRU referral centres, authorised operator IDs, and active PC-PNDT facility/machine registration numbers.
4. Processing & Annotation Needs: Automated DICOM/header scrubbing to strip PII and any prohibited tags; expert annotation of anatomical landmarks (falx, thalami, stomach bubble, umbilical vein, femur endpoints) and image-quality labels (Pass/Marginal/Re-acquire).
5. Key Dependencies & Assumptions: Availability of portable POCUS units capable of exporting standard JPEG/PNG/DICOM frames; availability of District/Medical College OB-GYNs/radiologists for tele-review SLA; and departmental clearance for JANANI interoperability. Where live JANANI APIs are not immediately exposed, the platform operates via secure manual ID entry and standardized CSV/JSON export.

## 8. Team, manpower & expertise (252/500 words)

Executing MatriSono AI from prototype to validated 10-PHC/CHC pilot requires a multidisciplinary team combining medical AI, public-health software engineering, clinical obstetrics, and regulatory compliance:

1. Clinical & Domain Leadership (Part-time / Advisory across all phases): Senior Obstetrician-Gynaecologist (MD) and Senior Radiologist familiar with NHM Assam ANC protocols, FRU referral pathways, and FOGSI/ISUOG biometry standards. They define triage thresholds, lead operator training, and oversee clinical validation.
2. AI/ML Engineer — Medical Imaging (1 FTE, Phases 2–5): Specialist in computer vision, lightweight edge CNNs (ONNX/TFLite), anatomical landmark segmentation, and calibration/uncertainty estimation for noisy POCUS imagery.
3. Full-Stack & Interoperability Engineers (2 FTE, Phases 2–5): Expertise in offline-first React/TypeScript PWAs, secure FastAPI/Node.js backends, DICOM/image compression, PostgreSQL, and HL7 FHIR / government health-portal integration.
4. QA, Security & Regulatory Compliance Lead (0.5–1 FTE, Phases 1, 4–5): Ensures PC-PNDT Act 1994 technical enforcement, ABDM/DISHA data-privacy alignment, VAPT readiness, and CDSCO Software as a Medical Device (SaMD) documentation.
5. Field Implementation & Training Coordinator (1 FTE based in Assam, Phases 4–5): Manages PHC/CHC onboarding across the two pilot districts, conducts hands-on operator workshops, coordinates with District Appropriate Authorities, and tracks weekly pilot KPIs.

Indicative Manpower by Phase:
- Phase 1 (Discovery): 3 members (Clinical Lead, Compliance Lead, Tech Architect).
- Phases 2–3 (Core Build & AI): 5 members (2 Full-Stack, 1 AI/ML, 1 Compliance, 0.5 Clinical).
- Phases 4–5 (Testing & Pilot Go-Live): 6 members (adding Field Coordinator and QA testing).
This lean, specialized structure ensures deep clinical grounding while keeping burn rate aligned with NESFIC grant milestones.

## 9. Testing, validation & evidence (250/500 words)

We employ a rigorous multi-tier testing and validation framework covering software reliability, AI clinical accuracy, operational usability, and statutory compliance:

1. Development & Software Testing: Automated unit and integration tests for biometry calculations (Robinson CRL, Hadlock-IV EFW), RBAC enforcement, offline queue persistence, and PC-PNDT schema locks. Load and bandwidth-throttling tests simulate 2G/3G rural PHC connectivity to verify store-and-forward image sync without data loss.
2. AI & Clinical Quality Measures:
   - Standard-Plane Classification: Precision/Recall and F1-score >= 0.90 against radiologist-labelled test sets.
   - Biometry Agreement: Mean Absolute Error (MAE) <= 2.5 mm for BPD/FL and <= 8 mm for HC/AC, with Bland-Altman 95% limits of agreement against specialist manual calipers.
   - High-Risk Triage Sensitivity: >= 95% sensitivity for critical flags (low-lying placenta, oligohydramnios, late-trimester malpresentation, suspected IUGR) to minimize false negatives.
   - Operational KPIs: >= 85% operator plane-quality pass rate after training, median specialist turnaround time <= 4 hours (urgent cases <= 1 hour), and >= 75% two-scan pregnancy completion in pilot blocks.
3. Evidence of Progress (Current Prototype): We have already built and verified the MatriSono AI v1.0 web application (`tsc -b` and Vite production build passing with zero errors). Live browser verification confirms end-to-end execution of the PHC/CHC Operator acquisition & AI quality gate, Hadlock EFW/GA computation, high-risk triage flagging, Hub Specialist tele-review sign-off, printable clinical report generation, and the 10-PHC/CHC 2-district audit dashboard. Prior literature on AI-assisted POCUS in LMICs demonstrates that guided plane acquisition and tele-ultrasound significantly expand screening coverage while maintaining diagnostic concordance with specialist scans.

## 10. Security, privacy, safety & compliance (242/500 words)

Obstetric ultrasound in India is governed by stringent statutory, clinical-safety, and health-data privacy mandates. MatriSono AI embeds compliance into its architecture rather than treating it as an afterthought:

1. Strict PC-PNDT Act 1994 Enforcement: Fetal sex determination is technically impossible on the platform. Database schemas, API payloads, and UI forms contain zero fetal-sex fields. The AI inference pipeline explicitly excludes pelvic/genital-view classification, blocks non-standard genital queries, and prints a mandatory PC-PNDT statutory declaration on every clinical report. Every scan requires valid operator credentials, facility PC-PNDT registration number, and Form-F metadata prior to submission.
2. Clinical Safety & Human-in-the-Loop Oversight: MatriSono AI is positioned strictly as a clinical decision-support and triage aid, never an autonomous diagnostic replacement. Final clinical impressions, anomaly interpretations, and FRU referrals require electronic sign-off by an authorised Hub OB-GYN or Radiologist. Edge-case or low-quality scans trigger mandatory re-acquisition prompts.
3. Data Privacy & Security: All patient data is encrypted in transit (TLS 1.3) and at rest (AES-256), hosted on MeitY-empanelled / NIC-compliant Indian servers. Role-Based Access Control (RBAC) restricts PHC operators to their facility's intake, specialists to assigned tele-review queues, and admins to de-identified aggregate analytics.
4. Auditability & Interoperability: Every capture, AI output, measurement edit, and specialist sign-off generates an immutable, SHA-256 hash-chained audit record inspectable by District Appropriate Authorities. Interoperability follows ABDM/HL7 FHIR standards and aligns with JANANI data-sharing approvals. Medical device and CDSCO SaMD Class B/C regulatory pathways will be followed prior to statewide clinical scale-up.

## 11. Innovation & differentiation (220/500 words)

Existing alternatives fall into two extremes: (1) conventional hospital-based ultrasound, which delivers high clinical accuracy but fails rural access due to specialist scarcity and travel barriers; or (2) generic tele-radiology portals, which lack on-site image-quality guidance—resulting in unusable peripheral scans, high specialist rejection rates, and no built-in PC-PNDT safeguards.

MatriSono AI's core innovation is the tight coupling of an on-device AI Standard-Plane Quality Gate with an asynchronous, PC-PNDT-hardened tele-ultrasound workflow specifically engineered for Assam's public health hierarchy:
- Quality-First Peripheral Acquisition: Unlike passive image-upload portals, MatriSono AI guides trained PHC/CHC MOs/ANMs in real time to capture diagnostically valid planes before upload, eliminating wasted specialist time.
- Risk-Stratified Asynchronous Tele-Review: Combines automated Hadlock/Robinson biometry and multi-factor risk triage (IUGR, placenta previa, malpresentation, AFI) so scarce District/Medical College specialists focus immediately on high-risk pregnancies.
- PC-PNDT Compliance by Architecture: Hardware-agnostic software guardrails—schema-level sex-field elimination, genital-plane suppression, and hash-chained Form-F audit logs—address the single biggest regulatory barrier to decentralized POCUS in India.
- Offline-Resilient JANANI Sync: Built for tea-garden and riverine char connectivity realities.

IP & Dependencies: The proprietary IP covers the combined plane-quality-gated tele-triage workflow, PC-PNDT guardrail middleware, and localized risk-stratification engine. Key open-source dependencies include React, TypeScript, Tailwind CSS, ONNX Runtime / TFLite, PostgreSQL, and HL7 FHIR schemas, with zero proprietary cloud lock-in, ensuring full state ownership and cost-effective statewide scaling.

## 12. Resources, risks & pilot validation (243/500 words)

Indicative Resource & Cost Drivers (6-Month Development & 10-PHC/CHC Pilot):
- Engineering & AI Development (40%): Cloud GPU compute for model training/quantization, full-stack/AI engineering manpower, and VAPT security audit.
- Edge POCUS Hardware & Facility Kits (30%): Portable POCUS probes/tablets for 10 pilot PHCs/CHCs (or integration with existing NHM units), thermal/PDF printers, and backup power/connectivity kits.
- Clinical Oversight, Training & Field Operations (20%): Honoraria/time for clinical leads, 20-operator hands-on training workshops, and Assam field coordinator.
- Hosting, Compliance & Contingency (10%): MeitY-empanelled cloud hosting, IEC/CDSCO documentation, and buffer.

Key Risks & Mitigations:
1. Suboptimal scan quality by peripheral operators -> Mitigated by real-time AI Quality Gate re-acquisition prompts and structured 3-day hands-on training.
2. Specialist review backlog -> Mitigated by AI risk-based queue prioritization (urgent cases first) and hub-level rotation across District Hospitals/Medical Colleges.
3. Poor PHC/CHC internet connectivity -> Mitigated by offline-first PWA local storage and lightweight compressed frame uploads.
4. Regulatory / PC-PNDT concerns -> Mitigated by zero sex-determination capability, Form-F enforcement, and District Appropriate Authority audit access.

Pilot Validation Plan:
Following Week 20 readiness, MatriSono AI will be pilot-validated across 10 PHCs/CHCs in two districts of Assam (e.g., Kamrup Rural and Barpeta) over 12–16 weeks. Validation will measure: (a) increase in >=2-scan pregnancy coverage vs. baseline; (b) AI-to-specialist concordance on biometry and risk flags; (c) median tele-review turnaround time; (d) reduction in patient travel distance and out-of-pocket cost; and (e) 100% PC-PNDT audit compliance to inform statewide NHM scale-up.
