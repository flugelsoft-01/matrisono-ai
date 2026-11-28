import { AIAnalysisResult, BiometryMeasurements, PlaneQuality, RiskLevel, ScanWindow } from '../types';

/**
 * Computes Hadlock Estimated Fetal Weight (g) from BPD (cm), HC (cm), AC (cm), FL (cm).
 * Uses standard Hadlock IV regression: log10(EFW) = 1.3596 + 0.0064*HC + 0.0424*AC + 0.174*FL + 0.00061*BPD*AC - 0.00386*AC*FL
 */
export function computeHadlockEFW(m: BiometryMeasurements): number {
  const bpd = m.bpdMm / 10;
  const hc = m.hcMm / 10;
  const ac = m.acMm / 10;
  const fl = m.flMm / 10;
  if (bpd <= 0 || hc <= 0 || ac <= 0 || fl <= 0) return 0;
  const log10Efw =
    1.3596 +
    0.0064 * hc +
    0.0424 * ac +
    0.174 * fl +
    0.00061 * bpd * ac -
    0.00386 * ac * fl;
  return Math.round(Math.pow(10, log10Efw));
}

/**
 * Estimates gestational age (weeks + days) from biometry.
 */
export function estimateGestationalAge(
  m: BiometryMeasurements,
  scanWindow: ScanWindow
): { weeks: number; days: number } {
  if (scanWindow === 'Early (8-13w)' && m.crlMm && m.crlMm > 0) {
    // Robinson formula approximation: GA (days) = 8.052 * sqrt(CRL) + 23.73
    const totalDays = Math.round(8.052 * Math.sqrt(m.crlMm) + 23.73);
    return { weeks: Math.floor(totalDays / 7), days: totalDays % 7 };
  }
  // Composite second/third trimester approximation from BPD & FL
  const totalDays = Math.round(
    39.1 + 2.1 * m.bpdMm + 1.4 * m.flMm - 0.004 * m.bpdMm * m.bpdMm
  );
  const clamped = Math.max(98, Math.min(285, totalDays));
  return { weeks: Math.floor(clamped / 7), days: clamped % 7 };
}

/**
 * Runs deterministic AI triage & plane quality assessment for point-of-care simulation.
 */
export function runAITriageEngine(
  m: BiometryMeasurements,
  scanWindow: ScanWindow,
  qualityOffset = 0
): AIAnalysisResult {
  const { weeks, days } = estimateGestationalAge(m, scanWindow);
  const efw = scanWindow === 'Early (8-13w)' ? Math.round((m.crlMm || 45) * 0.45) : computeHadlockEFW(m);

  const riskFlags: string[] = [];
  let riskLevel: RiskLevel = 'LOW';

  if (m.placentaSite === 'Low-Lying / Marginal') {
    riskFlags.push('Low-lying / marginal placenta — requires specialist review & FRU delivery planning');
    riskLevel = 'HIGH';
  }
  if (m.afiCm < 5) {
    riskFlags.push(`Oligohydramnios (AFI ${m.afiCm.toFixed(1)} cm < 5.0 cm) — urgent OB-GYN evaluation`);
    riskLevel = 'HIGH';
  } else if (m.afiCm > 24) {
    riskFlags.push(`Polyhydramnios (AFI ${m.afiCm.toFixed(1)} cm > 24.0 cm) — GDM & anomaly follow-up`);
    riskLevel = riskLevel === 'HIGH' ? 'HIGH' : 'MODERATE';
  }
  if (m.fhrBpm < 110 || m.fhrBpm > 165) {
    riskFlags.push(`Abnormal Fetal Heart Rate (${m.fhrBpm} bpm) — immediate clinical correlation`);
    riskLevel = 'HIGH';
  }
  if (scanWindow === 'Late (32-36w)' && (m.presentation === 'Breech' || m.presentation === 'Transverse')) {
    riskFlags.push(`Malpresentation (${m.presentation}) in late trimester — refer to FRU/District Hospital`);
    riskLevel = 'HIGH';
  }

  // Approximate expected EFW for GA to flag suspected IUGR
  const expectedEfwByWeek = Math.max(150, Math.round(Math.pow(Math.max(12, weeks) - 8, 2.45) * 6.2));
  const ratio = efw > 0 ? efw / expectedEfwByWeek : 1;
  let growthPercentile = Math.min(97, Math.max(3, Math.round(ratio * 50)));

  if (scanWindow !== 'Early (8-13w)' && ratio < 0.78) {
    growthPercentile = Math.max(3, Math.round(ratio * 25));
    riskFlags.push(`Suspected Fetal Growth Restriction (EFW ${efw}g, ~${growthPercentile}th pct)`);
    riskLevel = 'HIGH';
  }

  const baseQ = Math.min(98, Math.max(64, 88 + qualityOffset));
  const planes: PlaneQuality[] = [
    {
      plane: scanWindow === 'Early (8-13w)' ? 'Crown-Rump Length (CRL) Mid-Sagittal' : 'Transthalamic Head (BPD / HC)',
      score: Math.min(99, baseQ + 3),
      status: baseQ + 3 >= 80 ? 'PASS' : 'MARGINAL',
      feedback: baseQ + 3 >= 80 ? 'Midline falx & thalami clearly visualized' : 'Slight obliquity; acceptable for triage',
    },
    {
      plane: 'Abdominal Circumference (AC) Portal Vein',
      score: Math.min(99, baseQ - 2),
      status: baseQ - 2 >= 80 ? 'PASS' : 'MARGINAL',
      feedback: baseQ - 2 >= 80 ? 'Stomach bubble & umbilical vein in view' : 'Adjust gain to sharpen abdominal border',
    },
    {
      plane: 'Femur Length (FL) Diaphysis',
      score: Math.min(99, baseQ + 1),
      status: baseQ + 1 >= 80 ? 'PASS' : 'MARGINAL',
      feedback: baseQ + 1 >= 80 ? 'Full ossified diaphysis horizontal <30°' : 'Align probe perpendicular to femur',
    },
    {
      plane: 'Placental Site & Amniotic Fluid (AFI)',
      score: Math.min(99, baseQ),
      status: baseQ >= 80 ? 'PASS' : 'MARGINAL',
      feedback: 'Internal os relationship & fluid pockets documented',
    },
  ];

  const overallQualityScore = Math.round(planes.reduce((acc, p) => acc + p.score, 0) / planes.length);

  return {
    overallQualityScore,
    estimatedGaWeeks: weeks,
    estimatedGaDays: days,
    estimatedFetalWeightG: efw,
    growthPercentile,
    riskLevel,
    riskFlags,
    planes,
    pcpndtGuardrailPassed: true,
    confidence: Number((0.89 + (overallQualityScore - 75) * 0.003).toFixed(2)),
  };
}
