import { formatDisplayDate } from '../../../../../common/utils/format';
import {
  GetApprovalDocumentsIdFormOutOfRangeRules,
  GetApprovalDocumentsIdMembersForm,
} from '../../../../../interfaces/승인처리';
import { SelectOption } from '../../../../../common/utils/selectOptionUtils';

const DEGREE_BADGE_CLASS: Record<string, string> = {
  D3: 'red',
  D2: 'orange',
  D1: 'blue',
  D0: 'green',
};

export const APPROVAL_DEGREE_META = [
  { degree: 'D0', cardClass: 'green', title: '특이사항 없음' },
  { degree: 'D1', cardClass: 'blue', title: 'User 검토' },
  { degree: 'D2', cardClass: 'orange', title: '팀장 승인' },
  { degree: 'D3', cardClass: 'red', title: '관리자 승인' },
] as const;

const STATUS_DISPLAY: Record<string, { label: string; className: string }> = {
  WAITING: { label: '대기', className: 'status dot grey' },
  REQUEST: { label: '승인 요청', className: 'status dot orange' },
  COMPLETE: { label: '승인 완료', className: 'status dot green' },
};

/** 결재자 라인 뱃지 — 문서 상태 기준 */
const APPROVER_BADGE: Record<string, { label: string; className: string }> = {
  WAITING: { label: '승인 대기', className: 'badge ver2 orange' },
  REQUEST: { label: '승인 대기', className: 'badge ver2 orange' },
  COMPLETE: { label: '승인 완료', className: 'badge ver2 green' },
};

export const getDegreeBadgeClass = (degree?: string) =>
  DEGREE_BADGE_CLASS[degree ?? ''] ?? 'grey';

export const getApprovalStatusDisplay = (status?: string) =>
  STATUS_DISPLAY[status ?? ''] ?? {
    label: status ?? '-',
    className: 'status dot grey',
  };

export const getApproverBadgeDisplay = (status?: string) =>
  APPROVER_BADGE[status ?? ''] ?? {
    label: '-',
    className: 'badge ver2 grey',
  };

export const getApprovalDegreeMeta = (degree?: string) =>
  APPROVAL_DEGREE_META.find((item) => item.degree === degree);

export const formatApprovalRequestDate = (requestDate?: string) =>
  formatDisplayDate(requestDate);

export const formatApprovalRequestDateDetail = (requestDate?: string) =>
  formatDisplayDate(requestDate);

/** 이탈 Rule 기준 Risk Score·가중 합산 (상세 카드·info_list용) */
export type ApprovalWeightedSumLine = {
  ruleId: string;
  riskScore: number;
  weight: number;
  product: number;
};

export const calcApprovalRuleScores = (
  rules?: GetApprovalDocumentsIdFormOutOfRangeRules[],
) => {
  const items = rules ?? [];
  const weightedSumLines: ApprovalWeightedSumLine[] = items.map((item) => {
    const riskScore = item.rule?.riskScore ?? 0;
    const weight = item.rule?.weight ?? 0;
    return {
      ruleId: item.rule?.ruleId ?? '-',
      riskScore,
      weight,
      product: riskScore * weight,
    };
  });
  const riskScoreSum = weightedSumLines.reduce(
    (sum, line) => sum + line.riskScore,
    0,
  );
  const weightedSum = weightedSumLines.reduce(
    (sum, line) => sum + line.product,
    0,
  );

  return { riskScoreSum, weightedSum, weightedSumLines };
};

/** 가중 합산 — 소수 둘째 자리 절삭 표시 (등급 판정과 동일하게 버림) */
export const formatApprovalWeightedSumDisplay = (value: number): string => {
  const truncated = Math.trunc(value * 100) / 100;
  return truncated.toLocaleString('ko-KR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

/**
 * 점수·가중치 원본 — tooltip용
 * IEEE 754 부동소수점 오차 제거(예: 22×1.1 → 24.200000000000003) 후 의미 있는 소수만 표시
 */
export const formatApprovalScoreExact = (value: number): string => {
  if (!Number.isFinite(value)) return '-';
  const cleaned = parseFloat(value.toPrecision(12));
  if (Number.isInteger(cleaned)) {
    return cleaned.toLocaleString('ko-KR');
  }
  return cleaned.toLocaleString('ko-KR', { maximumFractionDigits: 10 });
};

/** 결재 대상자 API → 셀렉트 options */
export const getApproverMemberOptions = (
  members?: GetApprovalDocumentsIdMembersForm[] | null,
): SelectOption[] =>
  (members ?? []).map((member) => ({
    value: String(member.id ?? ''),
    label: member.position
      ? `${member.name ?? ''}(${member.position})`
      : (member.name ?? ''),
  }));

/** 결재자 표시명 */
export const formatApproverLabel = (
  name?: string,
  position?: string,
): string => {
  if (!name) return '-';
  return position ? `${name}(${position})` : name;
};
