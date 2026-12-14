import dayjs from 'dayjs';
import { CustomerListeningRecordRound } from '../../interface/listeningRecord';

const WEEKDAY_LABELS = ['일', '월', '화', '수', '목', '금', '토'];

/** 1~4차 고정 기록 가능 시간대 */
export const EMA_ROUND_WINDOWS: Record<number, string> = {
  1: '09:00 ~ 10:30',
  2: '12:00 ~ 13:30',
  3: '16:00 ~ 17:30',
  4: '20:00 ~ 21:30',
};

export function formatListeningDate(value?: string | null) {
  if (!value || !dayjs(value).isValid()) {
    return '-';
  }
  const date = dayjs(value);
  return `${date.format('YYYY.MM.DD')} (${WEEKDAY_LABELS[date.day()]})`;
}

export function formatListeningTime(value?: string | null) {
  if (!value || !dayjs(value).isValid()) {
    return '-';
  }
  return dayjs(value).format('HH:mm');
}

export function formatListeningDateTime(value?: string | null) {
  if (!value || !dayjs(value).isValid()) {
    return '-';
  }
  return dayjs(value).format('YYYY-MM-DD HH:mm');
}

export function getRoundWindowLabel(round: CustomerListeningRecordRound) {
  if (round.dailySequence <= 0) {
    return '앱 연습';
  }
  return EMA_ROUND_WINDOWS[round.dailySequence] ?? '-';
}

export function isRoundDetailAvailable(round: CustomerListeningRecordRound) {
  return round.status === 'C' && !!round.emaRoundId;
}

export function getRoundTileModifier(round: CustomerListeningRecordRound) {
  if (round.status === 'C') return 'completed';
  if (round.status === 'A') return 'aborted';
  return 'pending';
}

/** pill_status 색상 — 완료/중단/미기록 */
export function getStatusPillClass(
  status: CustomerListeningRecordRound['status'],
) {
  if (status === 'C') return 'pill_status color-4 h-30px';
  if (status === 'A') return 'pill_status color-3 h-30px';
  return 'pill_status color-7 h-30px';
}

/** EMA 첨부 음성 URL — CommonFileController(mo_ema/{fileKey}) 기준으로 변환 */
export function resolveListeningRecordFileUrl(
  fileUrl?: string | null,
): string | null {
  if (!fileUrl?.trim()) {
    return null;
  }
  const trimmed = fileUrl.trim();
  if (trimmed.startsWith('blob:') || trimmed.startsWith('http')) {
    return trimmed;
  }

  const base = process.env.REACT_APP_FILE_SERVER_URL?.replace(/\/$/, '');
  if (!base) {
    return trimmed;
  }

  // 서버 절대 경로·file:// — mo_ema/{fileKey} 로 변환
  const absolutePath = trimmed.replace(/^file:\/\//, '').replace(/^\//, '');
  if (absolutePath.startsWith('data/') || absolutePath.includes('/ema/')) {
    const lastSegment = absolutePath.split('/').pop()?.trim() ?? '';
    const fileKey = lastSegment.replace(/\.[^.]+$/, '');
    if (fileKey) {
      return `${base}/mo_ema/${fileKey}`;
    }
  }

  const withoutHanahearingFilePrefix = trimmed
    .replace(/^\/?hanahearingFile\/?/, '')
    .replace(/^\//, '');

  if (withoutHanahearingFilePrefix.startsWith('mo_ema/')) {
    return `${base}/${withoutHanahearingFilePrefix}`;
  }

  // 레거시 모바일 API: ema/{날짜}/.../파일명.ext → mo_ema/{fileKey}
  if (withoutHanahearingFilePrefix.startsWith('ema/')) {
    const lastSegment =
      withoutHanahearingFilePrefix.split('/').pop()?.trim() ?? '';
    const fileKey = lastSegment.replace(/\.[^.]+$/, '');
    if (fileKey) {
      return `${base}/mo_ema/${fileKey}`;
    }
  }

  if (!withoutHanahearingFilePrefix.includes('/')) {
    return `${base}/mo_ema/${withoutHanahearingFilePrefix}`;
  }

  return `${base}/${withoutHanahearingFilePrefix}`;
}
