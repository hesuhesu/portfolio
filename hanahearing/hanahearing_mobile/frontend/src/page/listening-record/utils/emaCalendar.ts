import { format, isAfter, isBefore, parseISO, startOfDay } from 'date-fns';
import type { EmaDailyRound, EmaDailyRoundStatus } from '@/api/ema';

/** 차수별 고정 기록 가능 구간 */
export const EMA_ROUND_FIXED_WINDOWS: Record<number, string> = {
  1: '09:00 ~ 10:30',
  2: '12:00 ~ 13:30',
  3: '16:00 ~ 17:30',
  4: '20:00 ~ 21:30',
};

/** 수신 시각 기준 기록 가능 시간(분) — start/submit과 동일 */
export const EMA_RECORD_AVAILABLE_MINUTES = 60;

/** VITE_EMA_RECORD_WINDOW_ENFORCED=false 시 1시간 제한 해제(로컬·개발) */
export const EMA_RECORD_WINDOW_ENFORCED =
  String(import.meta.env.VITE_EMA_RECORD_WINDOW_ENFORCED ?? 'true') === 'true';

/** 수신 시각으로부터 기록 가능 구간이 지났는지 (sendTime 없으면 서버 검증에 위임) */
export function isEmaRecordWindowExpired(
  sendTime: string | null | undefined,
  now: Date = new Date(),
): boolean {
  if (!EMA_RECORD_WINDOW_ENFORCED) {
    return false;
  }
  if (!sendTime) return false;

  const parsed = parseISO(sendTime);
  if (Number.isNaN(parsed.getTime())) return false;
  if (isAfter(parsed, now)) return false;

  const elapsedMinutes = (now.getTime() - parsed.getTime()) / (1000 * 60);
  return elapsedMinutes > EMA_RECORD_AVAILABLE_MINUTES;
}

/** 차수별 고정 기록 가능 구간 라벨 */
export function formatEmaRoundFixedWindow(dailySequence: number): string {
  return EMA_ROUND_FIXED_WINDOWS[dailySequence] ?? '-';
}

/** ISO 시각 → HH:mm */
export function formatEmaTime(value: string | null | undefined): string {
  if (!value) return '-';
  const parsed = parseISO(value);
  if (Number.isNaN(parsed.getTime())) return '-';
  return format(parsed, 'HH:mm');
}

/** 수신 시각 — 해당 시각이 지난 뒤에만 표시 (미래 회차 미리보기 방지) */
export function formatVisibleEmaSendTime(
  sendTime: string | null | undefined,
  options?: { referenceDate?: Date; now?: Date },
): string {
  if (!sendTime) return '-';

  const parsed = parseISO(sendTime);
  if (Number.isNaN(parsed.getTime())) return '-';

  const now = options?.now ?? new Date();
  const referenceDate = options?.referenceDate ?? now;
  const todayStart = startOfDay(now);
  const referenceStart = startOfDay(referenceDate);

  if (isBefore(todayStart, referenceStart)) {
    return '-';
  }

  if (isBefore(referenceStart, todayStart)) {
    return format(parsed, 'HH:mm');
  }

  return isAfter(parsed, now) ? '-' : format(parsed, 'HH:mm');
}

export function getEmaRoundBadgeClass(status: EmaDailyRoundStatus): string {
  switch (status) {
    case 'C':
      return 'badge large green';
    case 'A':
      return 'badge large brown';
    default:
      return 'badge large grey';
  }
}

const DAILY_ROUND_COUNT = 4;

const DEFAULT_DAILY_ROUND: Omit<EmaDailyRound, 'dailySequence'> = {
  sendTime: null,
  startAt: null,
  endAt: null,
  status: 'U',
  statusName: '미기록',
};

/** 1~4차 전체 목록 — 수신 여부와 관계없이 항상 4개 */
export function getAllDailyRounds(rounds: EmaDailyRound[]): EmaDailyRound[] {
  const roundBySequence = new Map(
    rounds.map((round) => [round.dailySequence, round]),
  );

  return Array.from({ length: DAILY_ROUND_COUNT }, (_, index) => {
    const dailySequence = index + 1;
    return (
      roundBySequence.get(dailySequence) ?? {
        dailySequence,
        ...DEFAULT_DAILY_ROUND,
      }
    );
  });
}

export function countCompletedRounds(rounds: EmaDailyRound[]): number {
  return rounds.filter((round) => round.status === 'C').length;
}

export type ListeningRecordStartCardBadge =
  | 'recordable'
  | 'roundCompleted'
  | 'notRecordTime';

export type ListeningRecordStartCardState = {
  displayRoundSequence: number;
  canRecordNow: boolean;
  badge: ListeningRecordStartCardBadge;
};

/** 청취 기록 시작 카드 — 오늘 회차·기록 가능·완료 안내 */
export function resolveListeningRecordStartCardState(
  rounds: EmaDailyRound[],
  now: Date = new Date(),
): ListeningRecordStartCardState {
  const allRounds = getAllDailyRounds(rounds);
  const inProgressRound = allRounds.find((round) => round.status === 'A');
  const latestReceivedRound = [...allRounds]
    .filter((round) => round.sendTime && round.status !== 'C')
    .sort((a, b) => b.dailySequence - a.dailySequence)[0];
  const nextPendingRound = allRounds.find((round) => round.status === 'U');

  const recordableRound = [...allRounds]
    .filter((round) => round.sendTime && round.status !== 'C')
    .filter((round) => {
      const sendTime = parseISO(round.sendTime!);
      if (Number.isNaN(sendTime.getTime()) || isAfter(sendTime, now)) {
        return false;
      }
      return !isEmaRecordWindowExpired(round.sendTime, now);
    })
    .sort((a, b) => b.dailySequence - a.dailySequence)[0];

  const latestCompletedRound = [...allRounds]
    .filter((round) => round.status === 'C')
    .sort((a, b) => b.dailySequence - a.dailySequence)[0];

  const hasIncompleteReceivedRound = allRounds.some(
    (round) => round.status === 'A' && round.sendTime,
  );

  const displayRoundSequence = recordableRound
    ? recordableRound.dailySequence
    : (latestCompletedRound?.dailySequence ??
      inProgressRound?.dailySequence ??
      latestReceivedRound?.dailySequence ??
      nextPendingRound?.dailySequence ??
      1);

  if (recordableRound) {
    return {
      displayRoundSequence: recordableRound.dailySequence,
      canRecordNow: true,
      badge: 'recordable',
    };
  }

  if (latestCompletedRound && !hasIncompleteReceivedRound) {
    return {
      displayRoundSequence: latestCompletedRound.dailySequence,
      canRecordNow: false,
      badge: 'roundCompleted',
    };
  }

  return {
    displayRoundSequence,
    canRecordNow: false,
    badge: 'notRecordTime',
  };
}
