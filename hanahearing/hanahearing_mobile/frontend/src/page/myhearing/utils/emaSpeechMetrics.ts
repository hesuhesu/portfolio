import type { SpeechUnderstandingMetric } from './audiogramHearingMetrics';

export type SpeechEnvironmentMetric = {
  percent: number | null;
  recordCount: number | null;
  improvementPercent: number | null;
};

/** GET /api/myhearing/speech-understanding — 최근 30일 착용 Y1 집계 */
export type SpeechUnderstandingApiResponse = {
  general: SpeechEnvironmentMetric | null;
  noisy: SpeechEnvironmentMetric | null;
};

function toGaugeMetric(
  data: SpeechUnderstandingApiResponse | null | undefined,
): SpeechUnderstandingMetric {
  const general = data?.general;
  const noisy = data?.noisy;

  return {
    quietPercent: general?.recordCount ? general.percent : null,
    noisePercent: noisy?.recordCount ? noisy.percent : null,
    quietLevelDb: null,
    noiseLevelDb: null,
    quietImprovementPercent: general?.improvementPercent ?? null,
    noiseImprovementPercent: noisy?.improvementPercent ?? null,
    quietHasRecords: (general?.recordCount ?? 0) > 0,
    noiseHasRecords: (noisy?.recordCount ?? 0) > 0,
  };
}

/** 청취기록 API → 말소리 이해 게이지 props */
export function buildEmaSpeechMetrics(
  data: SpeechUnderstandingApiResponse | null | undefined,
) {
  const speech = toGaugeMetric(data);
  const generalPercent =
    data?.general?.recordCount && data.general.recordCount > 0
      ? data.general.percent
      : null;
  const noisyPercent =
    data?.noisy?.recordCount && data.noisy.recordCount > 0
      ? data.noisy.percent
      : null;

  return {
    speech,
    generalPercent,
    noisyPercent,
    generalImprovementPercent: data?.general?.improvementPercent ?? null,
    noisyImprovementPercent: data?.noisy?.improvementPercent ?? null,
    speechImprovementPercent: data?.general?.improvementPercent ?? null,
  };
}

export function formatSpeechImprovementLabel(
  value: number | null | undefined,
): string | null {
  if (value == null) {
    return null;
  }
  const prefix = value > 0 ? '+' : '';
  return `${prefix}${value}% 개선`;
}

/** 홈·카드용 — 로딩 `-`, 0건 `기록 없음`, 값 `%` */
export function formatEmaSpeechPercentDisplay(
  percent: number | null | undefined,
  ready: boolean,
  hasRecords: boolean,
): string {
  if (!ready) {
    return '-';
  }
  if (!hasRecords) {
    return '기록 없음';
  }
  if (percent == null) {
    return '-';
  }
  return `${percent}%`;
}
