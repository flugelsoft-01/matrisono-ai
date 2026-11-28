import React, { useState } from 'react';
import {
  Upload,
  CheckCircle2,
  AlertTriangle,
  Send,
  Plus,
  ShieldCheck,
  Activity,
  FileText,
} from 'lucide-react';
import { BiometryMeasurements, ScanWindow, UltrasoundCase } from '../types';
import { runAITriageEngine } from '../utils/biometryEngine';
import { UltrasoundCanvas } from './UltrasoundCanvas';

interface OperatorWorkspaceProps {
  cases: UltrasoundCase[];
  onSubmitNewCase: (newCase: UltrasoundCase) => void;
  onViewReport: (c: UltrasoundCase) => void;
}

export const OperatorWorkspace: React.FC<OperatorWorkspaceProps> = ({
  cases,
  onSubmitNewCase,
  onViewReport,
}) => {
  const [selectedPatientName, setSelectedPatientName] = useState('Monika Gogoi');
  const [jananiId, setJananiId] = useState('AS-KMR-JAN-89014');
  const [age, setAge] = useState(23);
  const [village, setVillage] = useState('Boko Char Cluster-2');
  const [facility, setFacility] = useState('Boko CHC');
  const [district, setDistrict] = useState<'Kamrup Rural' | 'Barpeta'>('Kamrup Rural');
  const [scanWindow, setScanWindow] = useState<ScanWindow>('Anomaly (18-22w)');
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | undefined>(undefined);
  const [submittedBanner, setSubmittedBanner] = useState<string | null>(null);

  const [measurements, setMeasurements] = useState<BiometryMeasurements>({
    bpdMm: 47,
    hcMm: 172,
    acMm: 148,
    flMm: 32,
    afiCm: 12.4,
    fhrBpm: 146,
    placentaSite: 'Posterior',
    presentation: 'Cephalic',
  });

  const aiResult = runAITriageEngine(measurements, scanWindow, 3);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setUploadedImageUrl(url);
  };

  const handlePresetScenario = (scenario: 'normal' | 'iugr_previa' | 'early') => {
    setUploadedImageUrl(undefined);
    if (scenario === 'normal') {
      setScanWindow('Anomaly (18-22w)');
      setMeasurements({
        bpdMm: 47,
        hcMm: 172,
        acMm: 148,
        flMm: 32,
        afiCm: 12.4,
        fhrBpm: 146,
        placentaSite: 'Posterior',
        presentation: 'Cephalic',
      });
    } else if (scenario === 'iugr_previa') {
      setScanWindow('Late (32-36w)');
      setMeasurements({
        bpdMm: 80,
        hcMm: 288,
        acMm: 244,
        flMm: 59,
        afiCm: 4.5,
        fhrBpm: 140,
        placentaSite: 'Low-Lying / Marginal',
        presentation: 'Breech',
      });
    } else {
      setScanWindow('Early (8-13w)');
      setMeasurements({
        crlMm: 54,
        bpdMm: 22,
        hcMm: 78,
        acMm: 60,
        flMm: 10,
        afiCm: 11.2,
        fhrBpm: 158,
        placentaSite: 'Fundal',
        presentation: 'Variable (Early)',
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newCase: UltrasoundCase = {
      id: `MS-2026-${1043 + cases.length}`,
      jananiId,
      patientName: selectedPatientName,
      age,
      villageOrBlock: village,
      facilityName: facility,
      district,
      lmpDate: '2026-06-28',
      eddDate: '2027-04-04',
      scanWindow,
      scansCompletedCount: scanWindow === 'Early (8-13w)' ? 1 : 2,
      operatorName: 'Dr. Pranab Kalita (MO)',
      operatorId: 'OP-KMR-014',
      pcpndtRegNo: 'AS/KMR/PCPNDT/2024/019',
      capturedAt: new Date().toLocaleString('en-IN', { hour12: false }) + ' IST',
      status: 'PENDING_REVIEW',
      measurements: { ...measurements },
      aiAnalysis: aiResult,
      uploadedImageUrl,
    };
    onSubmitNewCase(newCase);
    setSubmittedBanner(`Case ${newCase.id} (${newCase.patientName}) queued for Hub Specialist Tele-Review with PC-PNDT hash.`);
  };

  return (
    <div className="space-y-6">
      {submittedBanner && (
        <div className="flex items-center justify-between p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{submittedBanner}</span>
          </div>
          <button
            onClick={() => setSubmittedBanner(null)}
            className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Point-of-Care Scan Acquisition & AI Quality Gate */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Activity className="w-4 h-4 text-teal-600" />
                Point-of-Care Scan Acquisition & AI Quality Gate
              </h2>
              <p className="text-xs text-slate-500">
                Guided standard-plane capture for PHC/CHC operators (no fetal sex inference)
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handlePresetScenario('early')}
                className="px-2.5 py-1 text-xs font-medium rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
              >
                Early Scan
              </button>
              <button
                type="button"
                onClick={() => handlePresetScenario('normal')}
                className="px-2.5 py-1 text-xs font-medium rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
              >
                Anomaly Normal
              </button>
              <button
                type="button"
                onClick={() => handlePresetScenario('iugr_previa')}
                className="px-2.5 py-1 text-xs font-medium rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 cursor-pointer"
              >
                High-Risk Preset
              </button>
            </div>
          </div>

          <UltrasoundCanvas
            measurements={measurements}
            scanWindow={scanWindow}
            uploadedImageUrl={uploadedImageUrl}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-teal-700 cursor-pointer hover:text-teal-800">
              <Upload className="w-4 h-4" />
              <span>Upload POCUS Frame (PNG/JPG)</span>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
            <div className="flex items-center gap-3 text-xs">
              <span className="text-slate-600">
                AI Plane Quality:{' '}
                <strong className={aiResult.overallQualityScore >= 85 ? 'text-emerald-700' : 'text-amber-700'}>
                  {aiResult.overallQualityScore}%
                </strong>
              </span>
              <span className="text-slate-600">
                Est. GA: <strong className="text-slate-900">{aiResult.estimatedGaWeeks}w {aiResult.estimatedGaDays}d</strong>
              </span>
              <span className="text-slate-600">
                EFW: <strong className="text-slate-900">{aiResult.estimatedFetalWeightG}g</strong>
              </span>
            </div>
          </div>

          {/* Standard Plane Checklist */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {aiResult.planes.map((p) => (
              <div
                key={p.plane}
                className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex items-start justify-between gap-2"
              >
                <div>
                  <p className="text-xs font-semibold text-slate-800">{p.plane}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{p.feedback}</p>
                </div>
                <span
                  className={`shrink-0 px-2 py-0.5 rounded-full text-[11px] font-bold ${
                    p.status === 'PASS'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {p.score}%
                </span>
              </div>
            ))}
          </div>

          {/* Risk Triage Output */}
          <div
            className={`p-4 rounded-xl border ${
              aiResult.riskLevel === 'HIGH'
                ? 'bg-rose-50 border-rose-200'
                : aiResult.riskLevel === 'MODERATE'
                ? 'bg-amber-50 border-amber-200'
                : 'bg-emerald-50 border-emerald-200'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 text-slate-900">
                {aiResult.riskLevel === 'LOW' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                )}
                AI Triage Classification: {aiResult.riskLevel} RISK
              </span>
              <span className="text-[11px] font-mono text-slate-600">Confidence {aiResult.confidence}</span>
            </div>
            {aiResult.riskFlags.length === 0 ? (
              <p className="text-xs text-emerald-900">
                Biometry, amniotic fluid, and placental localization within expected reference range. Suitable for routine specialist sign-off.
              </p>
            ) : (
              <ul className="list-disc list-inside text-xs text-rose-900 space-y-1">
                {aiResult.riskFlags.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Right: JANANI Intake & Biometry Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4"
        >
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Plus className="w-4 h-4 text-teal-600" />
            JANANI Maternal Intake & Form-F Metadata
          </h2>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="col-span-2">
              <label className="block font-medium text-slate-700 mb-1">JANANI Maternal ID</label>
              <input
                type="text"
                value={jananiId}
                onChange={(e) => setJananiId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono text-xs"
                required
              />
            </div>
            <div>
              <label className="block font-medium text-slate-700 mb-1">Patient Name</label>
              <input
                type="text"
                value={selectedPatientName}
                onChange={(e) => setSelectedPatientName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
                required
              />
            </div>
            <div>
              <label className="block font-medium text-slate-700 mb-1">Age (Years)</label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                min={15}
                max={50}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
                required
              />
            </div>
            <div>
              <label className="block font-medium text-slate-700 mb-1">Facility (PHC/CHC)</label>
              <select
                value={facility}
                onChange={(e) => setFacility(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
              >
                <option>Boko CHC</option>
                <option>Chhaygaon PHC</option>
                <option>Mandia PHC</option>
                <option>Chenga CHC</option>
                <option>Rangia CHC</option>
              </select>
            </div>
            <div>
              <label className="block font-medium text-slate-700 mb-1">District</label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value as 'Kamrup Rural' | 'Barpeta')}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
              >
                <option value="Kamrup Rural">Kamrup Rural</option>
                <option value="Barpeta">Barpeta</option>
              </select>
            </div>
            <div>
              <label className="block font-medium text-slate-700 mb-1">Village / Tea Garden / Char</label>
              <input
                type="text"
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
            <div>
              <label className="block font-medium text-slate-700 mb-1">Screening Window</label>
              <select
                value={scanWindow}
                onChange={(e) => setScanWindow(e.target.value as ScanWindow)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
              >
                <option value="Early (8-13w)">Early (8-13w)</option>
                <option value="Anomaly (18-22w)">Anomaly (18-22w)</option>
                <option value="Late (32-36w)">Late (32-36w)</option>
              </select>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Captured Biometry (Adjustable)
            </p>
            <div className="grid grid-cols-3 gap-2.5 text-xs">
              <div>
                <label className="block text-slate-600 mb-0.5">BPD (mm)</label>
                <input
                  type="number"
                  value={measurements.bpdMm}
                  onChange={(e) => setMeasurements({ ...measurements, bpdMm: Number(e.target.value) })}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-slate-600 mb-0.5">HC (mm)</label>
                <input
                  type="number"
                  value={measurements.hcMm}
                  onChange={(e) => setMeasurements({ ...measurements, hcMm: Number(e.target.value) })}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-slate-600 mb-0.5">AC (mm)</label>
                <input
                  type="number"
                  value={measurements.acMm}
                  onChange={(e) => setMeasurements({ ...measurements, acMm: Number(e.target.value) })}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-slate-600 mb-0.5">FL (mm)</label>
                <input
                  type="number"
                  value={measurements.flMm}
                  onChange={(e) => setMeasurements({ ...measurements, flMm: Number(e.target.value) })}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-slate-600 mb-0.5">AFI (cm)</label>
                <input
                  type="number"
                  step="0.1"
                  value={measurements.afiCm}
                  onChange={(e) => setMeasurements({ ...measurements, afiCm: Number(e.target.value) })}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-slate-600 mb-0.5">FHR (bpm)</label>
                <input
                  type="number"
                  value={measurements.fhrBpm}
                  onChange={(e) => setMeasurements({ ...measurements, fhrBpm: Number(e.target.value) })}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300"
                />
              </div>
              <div className="col-span-3 sm:col-span-2">
                <label className="block text-slate-600 mb-0.5">Placenta Site</label>
                <select
                  value={measurements.placentaSite}
                  onChange={(e) =>
                    setMeasurements({
                      ...measurements,
                      placentaSite: e.target.value as BiometryMeasurements['placentaSite'],
                    })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                >
                  <option value="Posterior">Posterior</option>
                  <option value="Anterior">Anterior</option>
                  <option value="Fundal">Fundal</option>
                  <option value="Low-Lying / Marginal">Low-Lying / Marginal</option>
                </select>
              </div>
              <div className="col-span-3 sm:col-span-1">
                <label className="block text-slate-600 mb-0.5">Presentation</label>
                <select
                  value={measurements.presentation}
                  onChange={(e) =>
                    setMeasurements({
                      ...measurements,
                      presentation: e.target.value as BiometryMeasurements['presentation'],
                    })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                >
                  <option value="Cephalic">Cephalic</option>
                  <option value="Breech">Breech</option>
                  <option value="Transverse">Transverse</option>
                  <option value="Variable (Early)">Variable (Early)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-900">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>PC-PNDT Guardrail: Form-F metadata attached; fetal sex fields disabled at schema level.</span>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold shadow-xs cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Submit to Hub Specialist Tele-Review Queue
          </button>
        </form>
      </div>

      {/* Bottom: PHC/CHC Maternal Screening Register */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">PHC/CHC Maternal Screening Register (≥2 Scans Target)</h3>
            <p className="text-xs text-slate-500">Synced with JANANI maternal IDs and Hub Specialist sign-off status</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase">
                <th className="py-2.5 pr-4">Case / JANANI ID</th>
                <th className="py-2.5 pr-4">Patient & Block</th>
                <th className="py-2.5 pr-4">Facility</th>
                <th className="py-2.5 pr-4">Window (Scans)</th>
                <th className="py-2.5 pr-4">AI Triage</th>
                <th className="py-2.5 pr-4">Status</th>
                <th className="py-2.5">Report</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {cases.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="py-3 pr-4">
                    <div className="font-bold text-slate-900">{c.id}</div>
                    <div className="font-mono text-[11px] text-slate-500">{c.jananiId}</div>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="font-semibold text-slate-800">{c.patientName} ({c.age}y)</div>
                    <div className="text-slate-500">{c.villageOrBlock}</div>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="font-medium text-slate-800">{c.facilityName}</div>
                    <div className="text-slate-500">{c.district}</div>
                  </td>
                  <td className="py-3 pr-4">
                    <div>{c.scanWindow}</div>
                    <div className="text-[11px] text-teal-700 font-semibold">{c.scansCompletedCount}/2+ scans</div>
                  </td>
                  <td className="py-3 pr-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        c.aiAnalysis.riskLevel === 'HIGH'
                          ? 'bg-rose-100 text-rose-800'
                          : c.aiAnalysis.riskLevel === 'MODERATE'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {c.aiAnalysis.riskLevel}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-medium">
                      {c.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3">
                    <button
                      onClick={() => onViewReport(c)}
                      className="inline-flex items-center gap-1 text-teal-700 font-semibold hover:underline cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
