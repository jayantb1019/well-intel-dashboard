export interface WellMetadata {
  id: string;
  name: string;
  operator: string;
  field: string;
  basin: string;
  basinType: string;
  spudDate: string;
  completionDate: string;
  td: number; // Total Depth in ft
  waterDepth: number;
  status: 'Active' | 'Suspended' | 'P&A' | 'Completed';
  targetFormation: string;
}

export interface DailyLog {
  date: string;
  depthStart: number;
  depthEnd: number;
  activity: string;
  remarks: string;
  npt: number; // Non-productive time in hours
}

export interface LoggingRun {
  runNumber: number;
  date: string;
  intervalTop: number;
  intervalBottom: number;
  tools: string[]; // e.g., GR, RES, SONIC
  vendor: string;
}

export interface DrillingMetric {
  day: number;
  depth: number;
  phase: string;
}

export interface WellData {
  metadata: WellMetadata;
  dailyLogs: DailyLog[];
  loggingRuns: LoggingRun[];
  drillingCurve: DrillingMetric[];
  summary?: string;
  petroleumSystem?: {
    sourceRock: string;
    reservoir: string;
    seal: string;
    shows: string[];
  };
}

export enum AppView {
  UPLOAD = 'UPLOAD',
  DASHBOARD = 'DASHBOARD',
}
