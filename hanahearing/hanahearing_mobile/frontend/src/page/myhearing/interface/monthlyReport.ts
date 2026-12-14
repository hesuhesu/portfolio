import type { SpeechUnderstandingApiResponse } from '@/page/myhearing/utils/emaSpeechMetrics';

export type MonthlyReportGroupedMetric = {
  label: string;
  score: number | null;
  count: number;
  barPercent: number;
};

export type MonthlyReportTimeSlotWear = {
  dailySequence: number;
  label: string;
  wearingCount: number;
  barPercent: number;
};

export type MonthlyReportRankedCount = {
  label: string;
  count: number;
  barPercent: number;
};

export type MonthlyReportDynamicStatItem = {
  label: string;
  score: number | null;
  count: number;
  barPercent: number;
};

export type MonthlyReportDynamicStatSection = {
  statConfigId: number;
  statName: string;
  statType: 'AVG' | 'COUNT';
  priority: number;
  items: MonthlyReportDynamicStatItem[];
};

/** GET /api/myhearing/stat-configs/data */
export type DynamicStatResponse = {
  sections: MonthlyReportDynamicStatSection[];
};

export type MonthlyReportBadge = {
  code: string;
  title: string;
  description: string;
  achieved: boolean;
};

export type MonthlyReportAdaptationSummary = {
  wearingRatePercent: number | null;
  satisfactionAvg: number | null;
  understandingAvg: number | null;
  effortAvg: number | null;
  totalRecords: number;
  wearingRecords: number;
};

export type MonthlyReportBestAchievement = {
  label: string;
  valueText: string;
};

/** GET /api/myhearing/monthly-report */
export type MonthlyReportResponse = {
  yearMonth: string;
  bestAchievement: MonthlyReportBestAchievement | null;
  adaptationSummary: MonthlyReportAdaptationSummary;
  speechUnderstanding: SpeechUnderstandingApiResponse;
  environmentSatisfaction: MonthlyReportGroupedMetric[];
  activityUnderstanding: MonthlyReportGroupedMetric[];
  timeSlotWear: MonthlyReportTimeSlotWear[];
  discomfortTop: MonthlyReportRankedCount[];
  badges: MonthlyReportBadge[];
  insights: string[];
};
