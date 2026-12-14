/**
 * @file 승인 로그 목록 표시 포맷
 * @description 승인 상태 라벨·배지 (승인 처리와 동일 라벨, REQUEST만 blue)
 * @see approval-management/approval-processing/main/hooks/approvalProcessingDisplay.ts
 */
import { getApprovalStatusDisplay } from '../../../approval-processing/main/hooks/approvalProcessingDisplay';

/** 승인 로그: 변경 전/후 — 승인 요청(REQUEST)은 blue */
const APPROVAL_LOG_STATUS_OVERRIDE: Record<
  string,
  { label: string; className: string }
> = {
  REQUEST: { label: '승인 요청', className: 'status dot blue' },
};

/** 승인 상태 코드 → 라벨·className */
export const getApprovalLogStatusDisplay = (status?: string) =>
  APPROVAL_LOG_STATUS_OVERRIDE[status ?? ''] ??
  getApprovalStatusDisplay(status);
