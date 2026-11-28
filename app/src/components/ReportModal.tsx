import React from 'react';
import { X, Printer, ShieldCheck, AlertTriangle } from 'lucide-react';
import { UltrasoundCase } from '../types';

interface ReportModalProps {
  caseItem: UltrasoundCase;
  onClose: () => void;
}

export const ReportModal: React.FC<ReportModalProps> = ({ caseItem, onClose }) => {
  const { measurements: m, aiAnalysis: ai } = caseItem;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50 rounded-t-2xl">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
              National Health Mission (NHM) Assam · Tele-Obstetric Ultrasound Report
            </p>
            <h3 className="text-lg font-bold text-slate-900">Case {caseItem.id}</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-teal-600 text-white rounded-lg hover:bg-teal-700 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Report
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-5 text-sm">
          {/* Patient & Facility Info */}
          <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div>
              <p className="text-xs text-slate-500">Patient Name / JANANI ID</p>
              <p className="font-semibold text-slate-900">
                {caseItem.patientName} ({caseItem.age}y) · <span className="font-mono text-xs">{caseItem.jananiId}</span>
              </p>
              <p className="text-xs text-slate-600 mt-1">{caseItem.villageOrBlock}, {caseItem.district}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Acquisition Facility & PC-PNDT Reg</p>
              <p className="font-semibold text-slate-900">{caseItem.facilityName}</p>
              <p className="text-xs font-mono text-slate-600 mt-1">{caseItem.pcpndtRegNo}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">LMP / EDD / Scan Window</p>
              <p className="font-medium text-slate-800">
                {caseItem.lmpDate} → {caseItem.eddDate} ({caseItem.scanWindow})
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Captured By</p>
              <p className="font-medium text-slate-800">{caseItem.operatorName}</p>
            </div>
          </div>

          {/* Biometry Table */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Fetal Biometry & AI-Assisted Measurements
            </h4>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {[
                { label: 'BPD', val: `${m.bpdMm} mm` },
                { label: 'HC', val: `${m.hcMm} mm` },
                { label: 'AC', val: `${m.acMm} mm` },
                { label: 'FL', val: `${m.flMm} mm` },
                { label: 'AFI', val: `${m.afiCm} cm` },
                { label: 'FHR', val: `${m.fhrBpm} bpm` },
              ].map((item) => (
                <div key={item.label} className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-center">
                  <p className="text-[11px] text-slate-500">{item.label}</p>
                  <p className="font-bold text-slate-900">{item.val}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-teal-50 border border-teal-100">
                <span className="text-teal-700 block">Estimated GA</span>
                <span className="font-bold text-teal-950">{ai.estimatedGaWeeks}w {ai.estimatedGaDays}d</span>
              </div>
              <div className="p-2.5 rounded-lg bg-teal-50 border border-teal-100">
                <span className="text-teal-700 block">Estimated Fetal Weight</span>
                <span className="font-bold text-teal-950">{ai.estimatedFetalWeightG} g ({ai.growthPercentile}th pct)</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block">Placental Site</span>
                <span className="font-semibold text-slate-900">{m.placentaSite}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block">Presentation</span>
                <span className="font-semibold text-slate-900">{m.presentation}</span>
              </div>
            </div>
          </div>

          {/* Risk Flags */}
          {ai.riskFlags.length > 0 && (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200">
              <div className="flex items-center gap-2 text-amber-900 font-semibold text-xs uppercase tracking-wider mb-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                Clinical Risk Alerts ({ai.riskLevel} Risk)
              </div>
              <ul className="list-disc list-inside text-xs text-amber-900 space-y-1">
                {ai.riskFlags.map((flag, idx) => (
                  <li key={idx}>{flag}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Specialist Sign-off */}
          <div className="border-t border-slate-200 pt-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              Specialist Clinical Impression & Referral
            </h4>
            <p className="text-slate-800">
              {caseItem.specialistNotes || 'Pending specialist sign-off.'}
            </p>
            {caseItem.referralFacility && (
              <p className="mt-2 text-xs font-semibold text-rose-700">
                Referral Target: {caseItem.referralFacility}
              </p>
            )}
            {caseItem.signedOffBy && (
              <p className="mt-2 text-xs text-slate-500">
                Electronically signed by <span className="font-semibold text-slate-700">{caseItem.signedOffBy}</span> on {caseItem.signedOffAt}
              </p>
            )}
          </div>

          {/* Mandatory PC-PNDT Declaration */}
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">PC-PNDT Act, 1994 Statutory Declaration:</span> Fetal sex determination is strictly prohibited and neither supported, inferred, nor disclosed by this platform. Form-F metadata and audit hash are archived for District Appropriate Authority inspection.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
