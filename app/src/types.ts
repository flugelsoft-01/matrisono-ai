export type UserRole = 'operator' | 'specialist' | 'admin' | 'hardware';

export type ScanWindow = 'Early (8-13w)' | 'Anomaly (18-22w)' | 'Late (32-36w)';

export type RiskLevel = 'LOW' | 'MODERATE' | 'HIGH';

export type ReviewStatus = 'AI_TRIAGED' | 'PENDING_REVIEW' | 'SIGNED_OFF' | 'REFERRED_FRU';

export interface BiometryMeasurements {
  crlMm?: number;
  bpdMm: number;
  hcMm: number;
  acMm: number;
  flMm: number;
  afiCm: number;
  fhrBpm: number;
  placentaSite: 'Anterior' | 'Posterior' | 'Fundal' | 'Low-Lying / Marginal';
  presentation: 'Cephalic' | 'Breech' | 'Transverse' | 'Variable (Early)';
}

export interface PlaneQuality {
  plane: string;
  score: number; // 0-100
  status: 'PASS' | 'MARGINAL' | 'REACQUIRE';
  feedback: string;
}

export interface AIAnalysisResult {
  overallQualityScore: number;
  estimatedGaWeeks: number;
  estimatedGaDays: number;
  estimatedFetalWeightG: number;
  growthPercentile: number;
  riskLevel: RiskLevel;
  riskFlags: string[];
  planes: PlaneQuality[];
  pcpndtGuardrailPassed: boolean;
  confidence: number;
}

export interface UltrasoundCase {
  id: string;
  jananiId: string;
  patientName: string;
  age: number;
  villageOrBlock: string;
  facilityName: string;
  district: 'Kamrup Rural' | 'Barpeta';
  lmpDate: string;
  eddDate: string;
  scanWindow: ScanWindow;
  scansCompletedCount: number; // out of >=2 target
  operatorName: string;
  operatorId: string;
  pcpndtRegNo: string;
  capturedAt: string;
  status: ReviewStatus;
  measurements: BiometryMeasurements;
  aiAnalysis: AIAnalysisResult;
  specialistNotes?: string;
  signedOffBy?: string;
  signedOffAt?: string;
  referralFacility?: string;
  uploadedImageUrl?: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  caseId: string;
  jananiId: string;
  facilityName: string;
  actor: string;
  role: UserRole;
  action: string;
  pcpndtCheck: 'PASSED — NO SEX DATA' | 'BLOCKED — NON-COMPLIANT QUERY';
  hash: string;
}

export interface FacilityMetric {
  facilityName: string;
  type: 'PHC' | 'CHC';
  district: 'Kamrup Rural' | 'Barpeta';
  pcpndtRegNo: string;
  scansCompleted: number;
  twoScanCoveragePct: number;
  highRiskFlagged: number;
  avgQualityScore: number;
  medianTurnaroundHrs: number;
}
