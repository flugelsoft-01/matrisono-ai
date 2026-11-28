import React from 'react';
import { ShieldCheck, Building2, Activity, Clock, AlertTriangle } from 'lucide-react';
import { AuditLogEntry, FacilityMetric } from '../types';

interface AdminDashboardProps {
  facilities: FacilityMetric[];
  auditLogs: AuditLogEntry[];
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ facilities, auditLogs }) => {
  const totalScans = facilities.reduce((s, f) => s + f.scansCompleted, 0);
  const avgCoverage = Math.round(
    facilities.reduce((s, f) => s + f.twoScanCoveragePct, 0) / facilities.length
  );
  const totalHighRisk = facilities.reduce((s, f) => s + f.highRiskFlagged, 0);
  const avgTat = (
    facilities.reduce((s, f) => s + f.medianTurnaroundHrs, 0) / facilities.length
  ).toFixed(1);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Pilot Scans (10 PHCs/CHCs)</span>
            <Building2 className="w-4 h-4 text-teal-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-1">{totalScans.toLocaleString()}</p>
          <p className="text-[11px] text-emerald-700 mt-0.5">Kamrup Rural & Barpeta Districts</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>≥2 Scans / Pregnancy Coverage</span>
            <Activity className="w-4 h-4 text-teal-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-1">{avgCoverage}%</p>
          <p className="text-[11px] text-slate-500 mt-0.5">Up from ~34% baseline in pilot blocks</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>High-Risk Early Detections</span>
            <AlertTriangle className="w-4 h-4 text-rose-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-1">{totalHighRisk}</p>
          <p className="text-[11px] text-rose-700 mt-0.5">Referred to District FRUs</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Median Specialist Turnaround</span>
            <Clock className="w-4 h-4 text-teal-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-1">{avgTat} hrs</p>
          <p className="text-[11px] text-emerald-700 mt-0.5">100% PC-PNDT Audit Compliance</p>
        </div>
      </div>

      {/* 10-Facility Pilot Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5">
        <h3 className="text-base font-bold text-slate-900 mb-1">
          NHM Assam Pilot Performance: 10 PHCs/CHCs across 2 Districts
        </h3>
        <p className="text-xs text-slate-500 mb-4">
          Indicative pilot monitoring view tracking screening volume, quality gate pass rate, and tele-review SLA
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase">
                <th className="py-2 pr-4">Facility</th>
                <th className="py-2 pr-4">District</th>
                <th className="py-2 pr-4">PC-PNDT Reg No.</th>
                <th className="py-2 pr-4">Scans</th>
                <th className="py-2 pr-4">≥2-Scan %</th>
                <th className="py-2 pr-4">High-Risk</th>
                <th className="py-2 pr-4">Avg Quality</th>
                <th className="py-2">Median TAT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {facilities.map((f) => (
                <tr key={f.facilityName} className="hover:bg-slate-50">
                  <td className="py-2.5 pr-4 font-semibold text-slate-900">
                    {f.facilityName} <span className="text-[10px] text-slate-500">({f.type})</span>
                  </td>
                  <td className="py-2.5 pr-4 text-slate-700">{f.district}</td>
                  <td className="py-2.5 pr-4 font-mono text-[11px] text-slate-500">{f.pcpndtRegNo}</td>
                  <td className="py-2.5 pr-4 font-semibold">{f.scansCompleted}</td>
                  <td className="py-2.5 pr-4 text-teal-700 font-semibold">{f.twoScanCoveragePct}%</td>
                  <td className="py-2.5 pr-4 text-rose-700 font-semibold">{f.highRiskFlagged}</td>
                  <td className="py-2.5 pr-4">{f.avgQualityScore}%</td>
                  <td className="py-2.5">{f.medianTurnaroundHrs}h</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Immutable PC-PNDT Audit Log */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5">
        <div className="flex items-center gap-2 mb-3">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          <div>
            <h3 className="text-base font-bold text-slate-900">Tamper-Evident PC-PNDT & JANANI Audit Trail</h3>
            <p className="text-xs text-slate-500">Every acquisition, AI triage, and specialist sign-off is hash-chained</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase">
                <th className="py-2 pr-3">Timestamp</th>
                <th className="py-2 pr-3">Case / JANANI ID</th>
                <th className="py-2 pr-3">Actor & Facility</th>
                <th className="py-2 pr-3">Action</th>
                <th className="py-2 pr-3">PC-PNDT Guardrail</th>
                <th className="py-2">Hash</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {auditLogs.map((log) => (
                <tr key={log.id}>
                  <td className="py-2.5 pr-3 font-mono text-[11px] text-slate-500">{log.timestamp}</td>
                  <td className="py-2.5 pr-3">
                    <span className="font-semibold text-slate-800">{log.caseId}</span>
                    <span className="block font-mono text-[10px] text-slate-500">{log.jananiId}</span>
                  </td>
                  <td className="py-2.5 pr-3">
                    <span className="font-medium text-slate-800">{log.actor}</span>
                    <span className="block text-[11px] text-slate-500">{log.facilityName}</span>
                  </td>
                  <td className="py-2.5 pr-3 text-slate-700">{log.action}</td>
                  <td className="py-2.5 pr-3">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                      {log.pcpndtCheck}
                    </span>
                  </td>
                  <td className="py-2.5 font-mono text-[11px] text-slate-500">{log.hash}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
