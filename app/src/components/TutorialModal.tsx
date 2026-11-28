import React from 'react';
import { X, BookOpen, UserCheck, Stethoscope, BarChart3, ShieldCheck } from 'lucide-react';

interface TutorialModalProps {
  onClose: () => void;
}

export const TutorialModal: React.FC<TutorialModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50 rounded-t-2xl">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-teal-600" />
            <div>
              <h3 className="text-base font-bold text-slate-900">MatriSono AI — Application Tutorial &amp; User Guide</h3>
              <p className="text-xs text-slate-500">What this platform does and how to use it (NESFIC-D-24)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 cursor-pointer"
            aria-label="Close tutorial"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 text-xs text-slate-700 leading-relaxed">
          <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-950">
            <p className="font-bold mb-1">What MatriSono AI Does</p>
            <p>
              MatriSono AI expands access to obstetric ultrasound screening at rural Primary Health Centres (PHCs) and Community Health Centres (CHCs) across Assam. It pairs an on-site <strong>AI Standard-Plane Quality Gate &amp; Biometry Triage Engine</strong> with an <strong>asynchronous Hub Specialist Tele-Review workflow</strong>, while enforcing strict <strong>PC-PNDT Act 1994 compliance</strong> (zero fetal sex determination).
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">How to Use the 3 Role Views</h4>

            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1">
              <p className="font-bold text-slate-900 flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-teal-600" />
                1. PHC/CHC Operator (Point-of-Care Screening)
              </p>
              <p>
                Select a preset scenario (<em>Early Scan</em>, <em>Anomaly Normal</em>, or <em>High-Risk Preset</em>) or upload an ultrasound frame (PNG/JPG). Review the AI plane quality scores, Hadlock EFW/GA estimates, and risk flags. Fill in the JANANI Maternal ID and Form-F metadata, then click <strong>Submit to Hub Specialist Tele-Review Queue</strong>.
              </p>
            </div>

            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1">
              <p className="font-bold text-slate-900 flex items-center gap-1.5">
                <Stethoscope className="w-4 h-4 text-teal-600" />
                2. Hub Specialist (OB-GYN / Radiologist Tele-Review)
              </p>
              <p>
                Switch to <strong>Hub Specialist</strong> in the top bar. High-risk cases appear at the top of the queue. Inspect the scan &amp; AI biometry, enter clinical impressions, optionally trigger an FRU/District Hospital referral, and click <strong>Sign Off</strong>. Use <strong>Preview Clinical Report</strong> to view or print the MCP-ready report.
              </p>
            </div>

            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1">
              <p className="font-bold text-slate-900 flex items-center gap-1.5">
                <BarChart3 className="w-4 h-4 text-teal-600" />
                3. NHM Pilot &amp; Audit (District / State Oversight)
              </p>
              <p>
                Switch to <strong>NHM Pilot &amp; Audit</strong> to monitor screening volume, ≥2-scan coverage, and turnaround times across 10 PHCs/CHCs in 2 districts, plus the tamper-evident SHA-256 PC-PNDT audit log.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <p>
              <strong>PC-PNDT Guardrail:</strong> Click <strong>PC-PNDT Locked</strong> in the header at any time to verify that fetal sex fields, genital-plane inference, and non-compliant queries are permanently disabled.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
