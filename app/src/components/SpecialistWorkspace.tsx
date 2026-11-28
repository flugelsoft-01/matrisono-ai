import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, FileText, Clock, Stethoscope } from 'lucide-react';
import { UltrasoundCase } from '../types';
import { UltrasoundCanvas } from './UltrasoundCanvas';

interface SpecialistWorkspaceProps {
  cases: UltrasoundCase[];
  onSignOffCase: (caseId: string, notes: string, referralFacility?: string) => void;
  onViewReport: (c: UltrasoundCase) => void;
}

export const SpecialistWorkspace: React.FC<SpecialistWorkspaceProps> = ({
  cases,
  onSignOffCase,
  onViewReport,
}) => {
  const sortedCases = [...cases].sort((a, b) => {
    const rank = { HIGH: 0, MODERATE: 1, LOW: 2 };
    return rank[a.aiAnalysis.riskLevel] - rank[b.aiAnalysis.riskLevel];
  });

  const [selectedId, setSelectedId] = useState<string>(sortedCases[0]?.id || '');
  const selectedCase = sortedCases.find((c) => c.id === selectedId) || sortedCases[0];

  const [notes, setNotes] = useState(
    selectedCase?.specialistNotes ||
      'Biometry and placental site reviewed. Recommend close follow-up / FRU referral as flagged.'
  );
  const [referral, setReferral] = useState(
    selectedCase?.referralFacility || 'GMCH / District Hospital FRU'
  );
  const [includeReferral, setIncludeReferral] = useState(selectedCase?.aiAnalysis.riskLevel === 'HIGH');

  const handleSelect = (c: UltrasoundCase) => {
    setSelectedId(c.id);
    setNotes(
      c.specialistNotes ||
        (c.aiAnalysis.riskLevel === 'HIGH'
          ? 'High-risk findings verified on tele-ultrasound. Immediate FRU OB-GYN consultation advised.'
          : 'Normal interval fetal biometry and amniotic fluid. Continue routine ANC and schedule next scan.')
    );
    setIncludeReferral(c.aiAnalysis.riskLevel === 'HIGH');
  };

  if (!selectedCase) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Prioritized Tele-Review Queue */}
      <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Clock className="w-4 h-4 text-teal-600" />
            Hub Specialist Tele-Review Queue
          </h2>
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800">
            {cases.filter((c) => c.status === 'PENDING_REVIEW').length} Pending
          </span>
        </div>

        <div className="space-y-2">
          {sortedCases.map((c) => (
            <button
              key={c.id}
              onClick={() => handleSelect(c)}
              className={`w-full text-left p-3 rounded-xl border transition cursor-pointer ${
                c.id === selectedCase.id
                  ? 'border-teal-500 bg-teal-50/70'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">{c.patientName}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    c.aiAnalysis.riskLevel === 'HIGH'
                      ? 'bg-rose-100 text-rose-800'
                      : c.aiAnalysis.riskLevel === 'MODERATE'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {c.aiAnalysis.riskLevel}
                </span>
              </div>
              <div className="text-[11px] text-slate-600 mt-1">
                {c.facilityName} · {c.scanWindow}
              </div>
              <div className="flex items-center justify-between mt-1.5 text-[10px] text-slate-500">
                <span className="font-mono">{c.id}</span>
                <span className="font-semibold text-slate-700">{c.status.replace('_', ' ')}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right: Clinical Review & Sign-Off Panel */}
      <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Stethoscope className="w-4 h-4 text-teal-600" />
              Tele-Ultrasound Review: {selectedCase.patientName} ({selectedCase.id})
            </h2>
            <p className="text-xs text-slate-500">
              JANANI: <span className="font-mono">{selectedCase.jananiId}</span> · {selectedCase.facilityName} ({selectedCase.district}) · Operator: {selectedCase.operatorName}
            </p>
          </div>
          <button
            onClick={() => onViewReport(selectedCase)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            Preview Clinical Report
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <UltrasoundCanvas
            measurements={selectedCase.measurements}
            scanWindow={selectedCase.scanWindow}
            uploadedImageUrl={selectedCase.uploadedImageUrl}
          />

          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block">Estimated GA</span>
                <span className="font-bold text-slate-900">
                  {selectedCase.aiAnalysis.estimatedGaWeeks}w {selectedCase.aiAnalysis.estimatedGaDays}d
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block">EFW / Percentile</span>
                <span className="font-bold text-slate-900">
                  {selectedCase.aiAnalysis.estimatedFetalWeightG}g ({selectedCase.aiAnalysis.growthPercentile}th)
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block">Placenta</span>
                <span className="font-semibold text-slate-900">{selectedCase.measurements.placentaSite}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block">AFI / FHR</span>
                <span className="font-semibold text-slate-900">
                  {selectedCase.measurements.afiCm} cm · {selectedCase.measurements.fhrBpm} bpm
                </span>
              </div>
            </div>

            {selectedCase.aiAnalysis.riskFlags.length > 0 && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
                <div className="font-bold flex items-center gap-1.5 mb-1">
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                  AI-Flagged Findings
                </div>
                <ul className="list-disc list-inside space-y-0.5">
                  {selectedCase.aiAnalysis.riskFlags.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Specialist Sign-Off Form */}
        <div className="border-t border-slate-200 pt-4 space-y-3 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Specialist Clinical Impression & Action Plan
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex items-center gap-2 font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={includeReferral}
                onChange={(e) => setIncludeReferral(e.target.checked)}
                className="rounded border-slate-300"
              />
              Trigger FRU / District Hospital Referral
            </label>
            {includeReferral && (
              <input
                type="text"
                value={referral}
                onChange={(e) => setReferral(e.target.value)}
                className="flex-1 min-w-[220px] px-3 py-1.5 rounded-lg border border-slate-300"
              />
            )}
          </div>

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              onClick={() =>
                onSignOffCase(selectedCase.id, notes, includeReferral ? referral : undefined)
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              {includeReferral ? 'Sign Off & Issue FRU Referral' : 'Sign Off & Sync to JANANI'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
