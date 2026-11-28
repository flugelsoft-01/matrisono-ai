import React, { useState } from 'react';
import { Cpu, IndianRupee, ShieldCheck, Server, Wifi, Printer, BatteryCharging, CheckCircle2 } from 'lucide-react';

interface DeviceOption {
  tier: string;
  category: string;
  examples: string;
  probeSpec: string;
  connectivity: string;
  idealFor: string;
  unitCostInr: string;
}

const DEVICE_OPTIONS: DeviceOption[] = [
  {
    tier: 'Tier A · Handheld Wireless POCUS',
    category: 'Ultra-Portable Convex Probe',
    examples: 'GE Vscan Air CL / Mindray TE Air / SonoQue C5',
    probeSpec: '2.0–5.0 MHz Curved Array · Depth up to 24 cm · IP67 Waterproof',
    connectivity: 'Dual-band Wi-Fi / BLE to Android or iOS Tablet',
    idealFor: 'Remote PHCs, Tea-Garden Clinics & Char Riverine Camps',
    unitCostInr: '₹3.5L – ₹5.5L',
  },
  {
    tier: 'Tier B · Tablet-Tethered POCUS',
    category: 'High-Definition USB-C Probe',
    examples: 'Philips Lumify C5-2 / Clarius C3 HD3 / Butterfly iQ3',
    probeSpec: '2.0–5.0 MHz Broadband Convex · Color Doppler · DICOM 3.0',
    connectivity: 'USB-C Direct / Wi-Fi Direct · Zero-lag Cine Export',
    idealFor: 'High-Volume PHCs & Block CHCs (Early, Anomaly & Late Scans)',
    unitCostInr: '₹5.5L – ₹8.5L',
  },
  {
    tier: 'Tier C · Compact Portable Console',
    category: 'Laptop / Trolley 2D+Doppler',
    examples: 'Mindray Z60 / GE Versana Active / Samsung HM70 EVO',
    probeSpec: '3.5 MHz Convex + Optional Endocavitary · Full OB Package',
    connectivity: 'Ethernet / Wi-Fi DICOM Push + USB Frame/MP4 Export',
    idealFor: '24x7 CHCs & District FRUs (Hub / Referral Centers)',
    unitCostInr: '₹9.0L – ₹14.0L',
  },
];

const FACILITY_BOM = [
  { item: 'Portable 3.5 MHz Obstetric POCUS Probe (Tier A/B Avg)', qty: '1 Unit', spec: 'PC-PNDT Registered · Convex 2–5 MHz · DICOM/PNG Export', cost: 450000 },
  { item: 'Clinical Edge Tablet / Laptop (Offline-First PWA)', qty: '1 Unit', spec: '11" IPS Display · 8GB RAM · 128GB Encrypted Storage · 4G/Wi-Fi', cost: 28000 },
  { item: 'A4 / Thermal Wi-Fi Report Printer', qty: '1 Unit', spec: 'For MCP Card Attachments & Signed Form-F Copies', cost: 14000 },
  { item: 'Power & Rural Connectivity Kit', qty: '1 Set', spec: '1000VA Pure-Sine UPS / LiFePO4 Backup + Dual-SIM 4G Router', cost: 16000 },
];

export const HardwareCostPage: React.FC = () => {
  const [pilotCount, setPilotCount] = useState<number>(10);
  const [useExistingMachines, setUseExistingMachines] = useState<boolean>(false);

  const perFacilityCost = useExistingMachines
    ? FACILITY_BOM.slice(1).reduce((s, r) => s + r.cost, 0)
    : FACILITY_BOM.reduce((s, r) => s + r.cost, 0);

  const totalEdgeCost = perFacilityCost * pilotCount;
  const hubCost = 240000; // 2 District/Medical College Hub workstations
  const softwareAndTrainingCost = 1200000; // Cloud, AI calibration, VAPT, 20-operator training
  const grandTotal = totalEdgeCost + hubCost + softwareAndTrainingCost;

  const formatInr = (num: number) => `₹${(num / 100000).toFixed(2)} Lakh`;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-teal-600" />
            Hardware Specifications &amp; Full Rollout Costing (NESFIC-D-24)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Hardware-agnostic POCUS compatibility, per-facility Edge Kit Bill of Materials (BoM), and interactive rollout estimator
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-teal-50 border border-teal-200 text-xs font-semibold text-teal-900">
          <ShieldCheck className="w-4 h-4 text-teal-600" />
          All Hardware Requires PC-PNDT Facility Registration
        </div>
      </div>

      {/* Interactive Rollout Estimator */}
      <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-bold text-teal-300 uppercase tracking-wider">
              Interactive Rollout Cost Estimator
            </h3>
            <p className="text-xs text-slate-300">
              Adjust number of PHCs/CHCs or toggle existing NHM ultrasound hardware reuse
            </p>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-medium bg-slate-800 px-3 py-2 rounded-xl border border-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={useExistingMachines}
              onChange={(e) => setUseExistingMachines(e.target.checked)}
              className="rounded border-slate-500"
            />
            Reuse Existing NHM Facility Ultrasound Machines (Software + Edge Gateway Only)
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700">
            <div className="flex justify-between text-xs text-slate-300 mb-1.5">
              <span>Target PHCs/CHCs:</span>
              <strong className="text-teal-400">{pilotCount} Facilities</strong>
            </div>
            <input
              type="range"
              min={10}
              max={150}
              step={10}
              value={pilotCount}
              onChange={(e) => setPilotCount(Number(e.target.value))}
              className="w-full accent-teal-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              <span>10 (Pilot)</span>
              <span>50</span>
              <span>150 (Statewide)</span>
            </div>
          </div>

          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700">
            <p className="text-[11px] text-slate-400">Edge Kits ({pilotCount} × {formatInr(perFacilityCost)})</p>
            <p className="text-xl font-bold text-white mt-0.5">{formatInr(totalEdgeCost)}</p>
          </div>

          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700">
            <p className="text-[11px] text-slate-400">Hubs + Cloud + AI + Training</p>
            <p className="text-xl font-bold text-white mt-0.5">{formatInr(hubCost + softwareAndTrainingCost)}</p>
          </div>

          <div className="bg-teal-600/20 p-3.5 rounded-xl border border-teal-400/50">
            <p className="text-[11px] text-teal-300 font-semibold">Estimated Total Rollout</p>
            <p className="text-2xl font-extrabold text-teal-300 mt-0.5">{formatInr(grandTotal)}</p>
          </div>
        </div>
      </div>

      {/* Compatible Ultrasound Device Tiers */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5">
        <h3 className="text-base font-bold text-slate-900 mb-1">
          Compatible Obstetric Ultrasound Devices &amp; Technical Specifications
        </h3>
        <p className="text-xs text-slate-500 mb-4">
          MatriSono AI operates hardware-agnostically across portable POCUS probes and existing NHM facility consoles
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {DEVICE_OPTIONS.map((d) => (
            <div key={d.tier} className="rounded-xl border border-slate-200 p-4 bg-slate-50/70 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-teal-700">{d.tier}</span>
                <span className="px-2 py-0.5 rounded-full bg-teal-100 text-teal-900 text-[11px] font-bold">
                  {d.unitCostInr}
                </span>
              </div>
              <p className="text-xs font-semibold text-slate-900">{d.category}</p>
              <p className="text-[11px] text-slate-600">
                <strong>Indicative Models:</strong> {d.examples}
              </p>
              <p className="text-[11px] text-slate-600">
                <strong>Specs:</strong> {d.probeSpec}
              </p>
              <p className="text-[11px] text-slate-600">
                <strong>Interface:</strong> {d.connectivity}
              </p>
              <div className="pt-1 border-t border-slate-200 text-[11px] text-emerald-800 font-medium flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{d.idealFor}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Per-Facility Edge Kit BoM + Hub Infrastructure */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs p-5">
          <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
            <IndianRupee className="w-4 h-4 text-teal-600" />
            Per-Facility PHC/CHC Edge Kit Bill of Materials (BoM)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase">
                  <th className="py-2 pr-3">Component</th>
                  <th className="py-2 pr-3">Qty</th>
                  <th className="py-2 pr-3">Technical Spec</th>
                  <th className="py-2 text-right">Indicative Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {FACILITY_BOM.map((row) => (
                  <tr key={row.item}>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900">{row.item}</td>
                    <td className="py-2.5 pr-3 text-slate-600">{row.qty}</td>
                    <td className="py-2.5 pr-3 text-slate-600">{row.spec}</td>
                    <td className="py-2.5 text-right font-mono font-semibold text-slate-900">
                      ₹{row.cost.toLocaleString('en-IN')}
                    </td>
                  </tr>
                ))}
                <tr className="bg-teal-50/70 font-bold">
                  <td colSpan={3} className="py-2.5 pr-3 text-teal-950">
                    Total Complete Edge Kit per PHC/CHC (New POCUS)
                  </td>
                  <td className="py-2.5 text-right font-mono text-teal-900">
                    ₹5,08,000
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-3">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Server className="w-4 h-4 text-teal-600" />
            Hub, Cloud &amp; Clinical Safety Specs
          </h3>
          <div className="space-y-2.5 text-xs text-slate-700">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5">
              <Server className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">District / Medical College Hub Workstation (₹1.2L/Hub)</p>
                <p className="text-slate-600">27" IPS diagnostic-grade monitor, desktop/laptop, digital signature token for OB-GYN sign-off.</p>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5">
              <Wifi className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">Low-Bandwidth Store-and-Forward Sync</p>
                <p className="text-slate-600">Compressed JPEG2000/WebP frames (~180 KB/study) work reliably over 2G/3G in tea-garden &amp; char blocks.</p>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5">
              <BatteryCharging className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">ALARA Acoustic &amp; Power Safety</p>
                <p className="text-slate-600">Obstetric preset enforces MI &lt; 1.0, TIs &lt; 0.7; LiFePO4 backup supports 12+ hours of off-grid screening.</p>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5">
              <Printer className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">MeitY-Empanelled / Assam SDC Hosting (~₹25k/mo)</p>
                <p className="text-slate-600">TLS 1.3 + AES-256 + SHA-256 Form-F audit storage with zero third-party telemetry.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
