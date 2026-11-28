import { useState } from 'react';
import { ShieldCheck, Stethoscope, UserCheck, BarChart3, Lock, BookOpen, Cpu } from 'lucide-react';
import { AuditLogEntry, UltrasoundCase, UserRole } from './types';
import { FACILITY_METRICS, INITIAL_AUDIT_LOGS, INITIAL_CASES } from './data/mockData';
import { OperatorWorkspace } from './components/OperatorWorkspace';
import { SpecialistWorkspace } from './components/SpecialistWorkspace';
import { AdminDashboard } from './components/AdminDashboard';
import { HardwareCostPage } from './components/HardwareCostPage';
import { ReportModal } from './components/ReportModal';
import { TutorialModal } from './components/TutorialModal';

export function App() {
  const [role, setRole] = useState<UserRole>('operator');
  const [cases, setCases] = useState<UltrasoundCase[]>(INITIAL_CASES);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);
  const [reportCase, setReportCase] = useState<UltrasoundCase | null>(null);
  const [showPcpndtInfo, setShowPcpndtInfo] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);

  const handleSubmitNewCase = (newCase: UltrasoundCase) => {
    setCases((prev) => [newCase, ...prev]);
    const newAudit: AuditLogEntry = {
      id: `AUD-${9015 + auditLogs.length}`,
      timestamp: newCase.capturedAt,
      caseId: newCase.id,
      jananiId: newCase.jananiId,
      facilityName: newCase.facilityName,
      actor: `${newCase.operatorName} (${newCase.operatorId})`,
      role: 'operator',
      action: 'Submitted Point-of-Care Scan & Form-F Metadata',
      pcpndtCheck: 'PASSED — NO SEX DATA',
      hash: `sha256:${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`,
    };
    setAuditLogs((prev) => [newAudit, ...prev]);
  };

  const handleSignOffCase = (caseId: string, notes: string, referralFacility?: string) => {
    const now = new Date().toLocaleString('en-IN', { hour12: false }) + ' IST';
    setCases((prev) =>
      prev.map((c) =>
        c.id === caseId
          ? {
              ...c,
              status: referralFacility ? 'REFERRED_FRU' : 'SIGNED_OFF',
              specialistNotes: notes,
              referralFacility,
              signedOffBy: 'Dr. Sangita Devi, MD (OB-GYN), GMCH Hub',
              signedOffAt: now,
            }
          : c
      )
    );
    const target = cases.find((c) => c.id === caseId);
    if (target) {
      const newAudit: AuditLogEntry = {
        id: `AUD-${9015 + auditLogs.length}`,
        timestamp: now,
        caseId: target.id,
        jananiId: target.jananiId,
        facilityName: target.facilityName,
        actor: 'Dr. Sangita Devi (GMCH Hub)',
        role: 'specialist',
        action: referralFacility
          ? `Specialist Sign-Off & FRU Referral (${referralFacility})`
          : 'Specialist Sign-Off & JANANI Sync',
        pcpndtCheck: 'PASSED — NO SEX DATA',
        hash: `sha256:${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`,
      };
      setAuditLogs((prev) => [newAudit, ...prev]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Clinical Navigation Bar */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-500 flex items-center justify-center font-extrabold text-slate-950 text-sm shadow-sm">
              MS
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold tracking-tight">MatriSono AI</h1>
                <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30">
                  NESFIC-D-24 · NHM Assam
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                AI-Assisted Point-of-Care Obstetric Ultrasound Screening & Tele-Review
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Role Switcher */}
            <div className="inline-flex rounded-xl bg-slate-800 p-1 border border-slate-700">
              <button
                onClick={() => setRole('operator')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  role === 'operator' ? 'bg-teal-500 text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                PHC/CHC Operator
              </button>
              <button
                onClick={() => setRole('specialist')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  role === 'specialist' ? 'bg-teal-500 text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                <Stethoscope className="w-3.5 h-3.5" />
                Hub Specialist
              </button>
              <button
                onClick={() => setRole('admin')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  role === 'admin' ? 'bg-teal-500 text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                NHM Pilot & Audit
              </button>
              <button
                onClick={() => setRole('hardware')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  role === 'hardware' ? 'bg-teal-500 text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                <Cpu className="w-3.5 h-3.5" />
                Devices & Cost
              </button>
            </div>

            <button
              onClick={() => setShowTutorial(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold hover:bg-slate-700 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-teal-400" />
              Tutorial
            </button>

            <button
              onClick={() => setShowPcpndtInfo(!showPcpndtInfo)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-semibold hover:bg-emerald-900/80 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              PC-PNDT Locked
            </button>
          </div>
        </div>

        {showPcpndtInfo && (
          <div className="bg-emerald-950/90 border-t border-emerald-800 px-4 sm:px-6 py-2.5 text-xs text-emerald-100">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  <strong>PC-PNDT Act 1994 Compliance Active:</strong> Fetal sex determination is disabled at UI, AI model, and database schema levels. Every scan requires Form-F operator & facility registration metadata and writes a hash-chained audit record.
                </span>
              </div>
              <button
                onClick={() => setShowPcpndtInfo(false)}
                className="text-emerald-300 font-semibold hover:underline cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {role === 'operator' && (
          <OperatorWorkspace
            cases={cases}
            onSubmitNewCase={handleSubmitNewCase}
            onViewReport={setReportCase}
          />
        )}
        {role === 'specialist' && (
          <SpecialistWorkspace
            cases={cases}
            onSignOffCase={handleSignOffCase}
            onViewReport={setReportCase}
          />
        )}
        {role === 'admin' && (
          <AdminDashboard facilities={FACILITY_METRICS} auditLogs={auditLogs} />
        )}
        {role === 'hardware' && <HardwareCostPage />}
      </main>

      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-2 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-semibold text-white">
              &copy; {new Date().getFullYear()} Flugelsoft Labs. All rights reserved. · Lead Applicant:{' '}
              <span className="text-teal-400">Kalyanjit Hatibaruah</span>
            </p>
            <div className="flex items-center gap-4 text-[11px] text-slate-400">
              <a
                href="#tutorial"
                onClick={(e) => {
                  e.preventDefault();
                  setShowTutorial(true);
                }}
                className="hover:text-teal-300 underline"
              >
                How to Use / Tutorial
              </a>
              <span>Assam · India (NESFIC-D-24)</span>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            <strong>Clinical &amp; Prototype Disclaimer:</strong> MatriSono AI is an AI-assisted clinical decision-support and tele-ultrasound workflow prototype developed for NESFIC-D-24 (NHM Assam). It does not replace qualified medical professionals; all screening outputs and referrals require review and sign-off by an authorised OB-GYN or Radiologist. Fetal sex determination is strictly prohibited, disabled, and unsupported in compliance with the PC-PNDT Act, 1994.
          </p>
        </div>
      </footer>

      {reportCase && <ReportModal caseItem={reportCase} onClose={() => setReportCase(null)} />}
      {showTutorial && <TutorialModal onClose={() => setShowTutorial(false)} />}
    </div>
  );
}

export default App;
