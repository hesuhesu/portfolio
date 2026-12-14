import {
  CustomerListeningRecordListResponse,
  CustomerListeningRecordRound,
} from '../../interface/listeningRecord';
import { formatListeningDateTime } from './listeningRecordUtils';

export type PracticeSummaryMeta = {
  status: CustomerListeningRecordRound['status'];
  statusName: string;
  lines: Array<{ label: string; value: string }>;
};

/** 연습 요약 카드 — 상태별 보조 문구 */
export function getPracticeSummaryMeta(
  data: CustomerListeningRecordListResponse,
): PracticeSummaryMeta {
  const practice = data.practice;
  const status = practice?.status ?? 'U';
  const statusName = practice?.statusName ?? '미기록';
  const practiceRoundsCount = (data.practiceRounds ?? []).length;
  const lines: Array<{ label: string; value: string }> = [];

  if (data.tutorialEmaCompletedAt) {
    lines.push({
      label: status === 'A' ? '튜토리얼 완료' : '완료',
      value: formatListeningDateTime(data.tutorialEmaCompletedAt),
    });
  } else if (status === 'C' && practice?.endAt) {
    lines.push({
      label: '완료',
      value: formatListeningDateTime(practice.endAt),
    });
  } else if (status === 'A' && practice?.endAt) {
    lines.push({
      label: '마지막 기록',
      value: formatListeningDateTime(practice.endAt),
    });
  }

  if (practiceRoundsCount > 0) {
    lines.push({ label: '연습 기록', value: `${practiceRoundsCount}건` });
  } else if (status === 'U') {
    lines.push({ label: '연습 기록', value: '없음' });
  }

  return { status, statusName, lines };
}
