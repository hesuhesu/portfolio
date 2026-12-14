/** 급여 현황(/claim) API 타입 */
export type ClaimTimelineStatus = 'pending' | 'active' | 'done';

export interface ClaimTimelineStep {
  step: number;
  date: string | null;
  status: ClaimTimelineStatus;
  title: string;
  subtitle: string;
}

export interface ClaimSummary {
  saleId: number | null;
  receivedAmount: number | null;
  supportLimitEndDate: string | null;
  supportLimitDaysUntil: number | null;
  reapplyEligibleDate: string | null;
  reapplyDaysUntil: number | null;
  policyNote: string | null;
}

export interface ClaimChecklistItem {
  id: string;
  title: string;
  subtitle: string;
  completed: boolean;
}

export interface ClaimChecklistSummary {
  readyCount: number;
  totalCount: number;
  progressPercent: number;
}

export interface GetMyHearingClaimResponse {
  hasSubsidyTarget: boolean;
  summary: ClaimSummary | null;
  timeline: ClaimTimelineStep[];
  checklistSummary: ClaimChecklistSummary;
  checklist: ClaimChecklistItem[];
}
