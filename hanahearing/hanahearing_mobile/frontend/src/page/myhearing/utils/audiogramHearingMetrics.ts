import type { Audiogram } from '../features/interface/audiogram';
import {
  frequencyPositions,
  parseAudiogramData,
} from '../features/interface/audiogram';

/** FF 비교·PC A/S 차트 공통 주파수 */
const FF_COMPARISON_FREQS = [
  '250',
  '500',
  '1000',
  '2000',
  '4000',
  '8000',
] as const;

/** PC parseAudiogramData 기준 — lFf(S)·rFf(A) 곡선을 주파수별 dB 배열로 */
export function buildFfChartSeries(
  ffClick: string | undefined,
): (number | null)[] {
  const points = parseAudiogramData(ffClick);
  return FF_COMPARISON_FREQS.map((freq) => {
    const x = frequencyPositions[freq];
    const point = points.find((p) => Math.abs(p.x - x) < 0.01);
    return point?.y ?? null;
  });
}

/** dataFrequencies 인덱스 — PC ServiceJourneyAudiogramRuleSupport 와 동일 */
const IDX_500 = 2;
const IDX_1000 = 4;
const IDX_2000 = 6;
const IDX_4000 = 8;

/** FF 비교 차트 주파수(250~8k) 슬롯 */
const COMPARISON_CHART_INDICES = [1, 2, 4, 6, 8, 10] as const;

export type EarSide = 'left' | 'right';

export type HearingLevelMetric = {
  db: number | null;
  label: string;
};

export type SpeechUnderstandingMetric = {
  quietPercent: number | null;
  quietLevelDb: number | null;
  noisePercent: number | null;
  noiseLevelDb: number | null;
  /** 직전 30일 대비 개선 % */
  quietImprovementPercent?: number | null;
  noiseImprovementPercent?: number | null;
  quietHasRecords?: boolean;
  noiseHasRecords?: boolean;
  quietCaption?: string | null;
  noiseCaption?: string | null;
};

export type FfComparisonMetric = {
  worn: (number | null)[];
  unworn: (number | null)[];
  averageBenefitDb: number | null;
};

export type AudiogramHearingMetrics = {
  before: {
    left: HearingLevelMetric;
    right: HearingLevelMetric;
    speech: SpeechUnderstandingMetric;
  };
  after: {
    left: HearingLevelMetric;
    right: HearingLevelMetric;
    speech: SpeechUnderstandingMetric;
  };
  /** 어음청취역치(SRT) — 월간 리포트 좌·우 표시용 */
  srtByEar: {
    left: HearingLevelMetric;
    right: HearingLevelMetric;
  };
  ffComparison: FfComparisonMetric;
  wrsBeforePercent: number | null;
  wrsAfterPercent: number | null;
  speechImprovementPercent: number | null;
};

function numericAtCommaIndex(
  click: string | undefined,
  index: number,
): number | null {
  if (!click?.trim() || index < 0) {
    return null;
  }
  const parts = click.split(',');
  if (index >= parts.length) {
    return null;
  }
  const trimmed = parts[index]?.trim() ?? '';
  const match = trimmed.match(/-?\d+(?:\.\d+)?/);
  if (!match) {
    return null;
  }
  const value = Number.parseFloat(match[0]);
  return Number.isNaN(value) ? null : value;
}

/** 기도 PTA — (500 + 1000×2 + 2000×2 + 4000) / 6 */
export function ptaWeightedAvgAc(click: string | undefined): number | null {
  const v500 = numericAtCommaIndex(click, IDX_500);
  const v1000 = numericAtCommaIndex(click, IDX_1000);
  const v2000 = numericAtCommaIndex(click, IDX_2000);
  const v4000 = numericAtCommaIndex(click, IDX_4000);
  if (
    v500 == null ||
    v1000 == null ||
    v2000 == null ||
    v4000 == null
  ) {
    return null;
  }
  return (v500 + 2 * v1000 + 2 * v2000 + v4000) / 6;
}

function positiveOrNull(value: number | undefined | null): number | null {
  if (value == null || value <= 0 || Number.isNaN(value)) {
    return null;
  }
  return value;
}

export type EarSpeechMetric = {
  score: number | null;
  levelDb: number | null;
};

export type AudiogramEarSpeech = {
  wrs: { left: EarSpeechMetric; right: EarSpeechMetric };
  srs: { left: EarSpeechMetric; right: EarSpeechMetric };
};

export type AudiogramSpeechPhase = 'before' | 'after';

/** R / L / AU 열 값 */
export type SpeechTriplet = {
  right: number | null;
  left: number | null;
  au: number | null;
};

/** PC 어음청력표 — WRS·SRS 전 행 */
export type AudiogramSpeechTableData = {
  wrsSpeechLv: SpeechTriplet;
  wrsSpeechScore: SpeechTriplet;
  wrsNoiseLv: SpeechTriplet;
  wrsNoiseScore: SpeechTriplet;
  srsSpeechLv: SpeechTriplet;
  srs: SpeechTriplet;
  srsNoiseLv: SpeechTriplet;
  srsNoiseScore: SpeechTriplet;
};

const EMPTY_TRIPLET: SpeechTriplet = { right: null, left: null, au: null };

const EMPTY_SPEECH_TABLE: AudiogramSpeechTableData = {
  wrsSpeechLv: { ...EMPTY_TRIPLET },
  wrsSpeechScore: { ...EMPTY_TRIPLET },
  wrsNoiseLv: { ...EMPTY_TRIPLET },
  wrsNoiseScore: { ...EMPTY_TRIPLET },
  srsSpeechLv: { ...EMPTY_TRIPLET },
  srs: { ...EMPTY_TRIPLET },
  srsNoiseLv: { ...EMPTY_TRIPLET },
  srsNoiseScore: { ...EMPTY_TRIPLET },
};

type SpeechTableFieldMap = {
  wrsSpeechLv: [keyof Audiogram, keyof Audiogram, keyof Audiogram];
  wrsSpeechScore: [keyof Audiogram, keyof Audiogram, keyof Audiogram];
  wrsNoiseLv: [keyof Audiogram, keyof Audiogram, keyof Audiogram];
  wrsNoiseScore: [keyof Audiogram, keyof Audiogram, keyof Audiogram];
  srsSpeechLv: [keyof Audiogram, keyof Audiogram, keyof Audiogram];
  srs: [keyof Audiogram, keyof Audiogram, keyof Audiogram];
  srsNoiseLv: [keyof Audiogram, keyof Audiogram, keyof Audiogram];
  srsNoiseScore: [keyof Audiogram, keyof Audiogram, keyof Audiogram];
};

const SPEECH_TABLE_FIELD_MAP: Record<AudiogramSpeechPhase, SpeechTableFieldMap> =
  {
    before: {
      wrsSpeechLv: ['rWrsSpeechLv', 'lWrsSpeechLv', 'auWrsSpeechLv'],
      wrsSpeechScore: ['rWrsSpeechScore', 'lWrsSpeechScore', 'auWrsSpeechScore'],
      wrsNoiseLv: ['rWrsNoiseLv', 'lWrsNoiseLv', 'auWrsNoiseLv'],
      wrsNoiseScore: ['rWrsNoiseScore', 'lWrsNoiseScore', 'auWrsNoiseScore'],
      srsSpeechLv: ['rSrsSpeechLv', 'lSrsSpeechLv', 'auSrsSpeechLv'],
      srs: ['rSrs', 'lSrs', 'auSrs'],
      srsNoiseLv: ['rSrsNoiseLv', 'lSrsNoiseLv', 'auSrsNoiseLv'],
      srsNoiseScore: ['rSrsNoiseScore', 'lSrsNoiseScore', 'auSrsNoiseScore'],
    },
    after: {
      wrsSpeechLv: ['rAidedWrsSpeechLv', 'lAidedWrsSpeechLv', 'auAidedWrsSpeechLv'],
      wrsSpeechScore: [
        'rAidedWrsSpeechScore',
        'lAidedWrsSpeechScore',
        'auAidedWrsSpeechScore',
      ],
      wrsNoiseLv: ['rAidedWrsNoiseLv', 'lAidedWrsNoiseLv', 'auAidedWrsNoiseLv'],
      wrsNoiseScore: [
        'rAidedWrsNoiseScore',
        'lAidedWrsNoiseScore',
        'auAidedWrsNoiseScore',
      ],
      srsSpeechLv: [
        'rAidedSrsSpeechLv',
        'lAidedSrsSpeechLv',
        'auAidedSrsSpeechLv',
      ],
      srs: ['rAidedSrs', 'lAidedSrs', 'auAidedSrs'],
      srsNoiseLv: ['rAidedSrsNoiseLv', 'lAidedSrsNoiseLv', 'auAidedSrsNoiseLv'],
      srsNoiseScore: [
        'rAidedSrsNoiseScore',
        'lAidedSrsNoiseScore',
        'auAidedSrsNoiseScore',
      ],
    },
  };

function speechTripletFromAudiogram(
  audiogram: Audiogram,
  rKey: keyof Audiogram,
  lKey: keyof Audiogram,
  auKey: keyof Audiogram,
): SpeechTriplet {
  return {
    right: positiveOrNull(audiogram[rKey] as number),
    left: positiveOrNull(audiogram[lKey] as number),
    au: positiveOrNull(audiogram[auKey] as number),
  };
}

/** PC 어음청력표 — R/L/AU 조회용 */
export function extractAudiogramSpeechTable(
  audiogram: Audiogram | null | undefined,
  phase: AudiogramSpeechPhase = 'before',
): AudiogramSpeechTableData {
  if (!audiogram) {
    return EMPTY_SPEECH_TABLE;
  }

  const map = SPEECH_TABLE_FIELD_MAP[phase];
  return {
    wrsSpeechLv: speechTripletFromAudiogram(audiogram, ...map.wrsSpeechLv),
    wrsSpeechScore: speechTripletFromAudiogram(audiogram, ...map.wrsSpeechScore),
    wrsNoiseLv: speechTripletFromAudiogram(audiogram, ...map.wrsNoiseLv),
    wrsNoiseScore: speechTripletFromAudiogram(audiogram, ...map.wrsNoiseScore),
    srsSpeechLv: speechTripletFromAudiogram(audiogram, ...map.srsSpeechLv),
    srs: speechTripletFromAudiogram(audiogram, ...map.srs),
    srsNoiseLv: speechTripletFromAudiogram(audiogram, ...map.srsNoiseLv),
    srsNoiseScore: speechTripletFromAudiogram(audiogram, ...map.srsNoiseScore),
  };
}

/** @deprecated 원형 게이지용 — extractAudiogramSpeechTable 사용 권장 */
export function extractAudiogramEarSpeech(
  audiogram: Audiogram | null | undefined,
  phase: AudiogramSpeechPhase = 'before',
): AudiogramEarSpeech {
  const empty: EarSpeechMetric = { score: null, levelDb: null };
  if (!audiogram) {
    return {
      wrs: { left: empty, right: empty },
      srs: { left: empty, right: empty },
    };
  }

  if (phase === 'before') {
    return {
      wrs: {
        left: {
          score: positiveOrNull(audiogram.lWrsSpeechScore),
          levelDb: positiveOrNull(audiogram.lWrsSpeechLv),
        },
        right: {
          score: positiveOrNull(audiogram.rWrsSpeechScore),
          levelDb: positiveOrNull(audiogram.rWrsSpeechLv),
        },
      },
      srs: {
        left: {
          score: positiveOrNull(audiogram.lSrs),
          levelDb: positiveOrNull(audiogram.lSrsSpeechLv),
        },
        right: {
          score: positiveOrNull(audiogram.rSrs),
          levelDb: positiveOrNull(audiogram.rSrsSpeechLv),
        },
      },
    };
  }

  return {
    wrs: {
      left: {
        score: positiveOrNull(audiogram.lAidedWrsSpeechScore),
        levelDb: positiveOrNull(audiogram.lAidedWrsSpeechLv),
      },
      right: {
        score: positiveOrNull(audiogram.rAidedWrsSpeechScore),
        levelDb: positiveOrNull(audiogram.rAidedWrsSpeechLv),
      },
    },
    srs: {
      left: {
        score: positiveOrNull(audiogram.lAidedSrs),
        levelDb: positiveOrNull(audiogram.lAidedSrsSpeechLv),
      },
      right: {
        score: positiveOrNull(audiogram.rAidedSrs),
        levelDb: positiveOrNull(audiogram.rAidedSrsSpeechLv),
      },
    },
  };
}

function averagePositive(values: Array<number | null>): number | null {
  const nums = values.filter((v): v is number => v != null);
  if (!nums.length) {
    return null;
  }
  return nums.reduce((sum, v) => sum + v, 0) / nums.length;
}

function tripletValues(triplet: SpeechTriplet): Array<number | null> {
  return [triplet.right, triplet.left, triplet.au];
}

function roundAveragePositive(values: Array<number | null>): number | null {
  const avg = averagePositive(values);
  return avg == null ? null : Math.round(avg);
}

/** PTA dB → 난청 정도 라벨 (오디오그램 범례 구간) */
export function getHearingLossLabel(pta: number | null): string {
  if (pta == null) {
    return '-';
  }
  if (pta <= 25) {
    return '정상';
  }
  if (pta <= 40) {
    return '경도 난청';
  }
  if (pta <= 55) {
    return '중등도 난청';
  }
  if (pta <= 70) {
    return '중고도 난청';
  }
  if (pta <= 90) {
    return '고도 난청';
  }
  return '심도 난청';
}

function resolveEarHearingLevel(
  click: string | undefined,
  srt: number | undefined | null,
): HearingLevelMetric {
  const pta = ptaWeightedAvgAc(click) ?? positiveOrNull(srt);
  return {
    db: pta == null ? null : Math.round(pta),
    label: getHearingLossLabel(pta),
  };
}

/** 어음청취역치(SRT) dB — PTA가 아닌 오디오그램 SRT 필드 직접 사용 */
export function resolveEarSrtLevel(
  srt: number | undefined | null,
): HearingLevelMetric {
  const db = positiveOrNull(srt);
  return {
    db: db == null ? null : Math.round(db),
    label: getHearingLossLabel(db),
  };
}

function buildUnaidedSpeech(audiogram: Audiogram): SpeechUnderstandingMetric {
  const table = extractAudiogramSpeechTable(audiogram, 'before');
  return {
    quietPercent: roundAveragePositive([
      ...tripletValues(table.wrsSpeechScore),
      ...tripletValues(table.srs),
    ]),
    quietLevelDb: roundAveragePositive([
      ...tripletValues(table.wrsSpeechLv),
      ...tripletValues(table.srsSpeechLv),
    ]),
    noisePercent: roundAveragePositive([
      ...tripletValues(table.wrsNoiseScore),
      ...tripletValues(table.srsNoiseScore),
    ]),
    noiseLevelDb: roundAveragePositive([
      ...tripletValues(table.wrsNoiseLv),
      ...tripletValues(table.srsNoiseLv),
    ]),
  };
}

/** 착용 후 — Aided WRS·SRS 평균 (R/L/AU) */
function buildAidedSpeech(audiogram: Audiogram): SpeechUnderstandingMetric {
  const table = extractAudiogramSpeechTable(audiogram, 'after');
  return {
    quietPercent: roundAveragePositive([
      ...tripletValues(table.wrsSpeechScore),
      ...tripletValues(table.srs),
    ]),
    quietLevelDb: roundAveragePositive([
      ...tripletValues(table.wrsSpeechLv),
      ...tripletValues(table.srsSpeechLv),
    ]),
    noisePercent: roundAveragePositive([
      ...tripletValues(table.wrsNoiseScore),
      ...tripletValues(table.srsNoiseScore),
    ]),
    noiseLevelDb: roundAveragePositive([
      ...tripletValues(table.wrsNoiseLv),
      ...tripletValues(table.srsNoiseLv),
    ]),
  };
}

function calcAverageBenefitDb(
  unworn: (number | null)[],
  worn: (number | null)[],
): number | null {
  const diffs: number[] = [];
  unworn.forEach((unaided, index) => {
    const aided = worn[index];
    if (unaided == null || aided == null) {
      return;
    }
    diffs.push(unaided - aided);
  });
  if (!diffs.length) {
    return null;
  }
  const avg = diffs.reduce((sum, v) => sum + v, 0) / diffs.length;
  return Math.round(avg);
}

/** PC audiogram 1건 → 내 청력 탭 표시용 지표 */
export function buildAudiogramHearingMetrics(
  audiogram: Audiogram | null | undefined,
): AudiogramHearingMetrics | null {
  if (!audiogram) {
    return null;
  }

  const beforeLeft = resolveEarHearingLevel(audiogram.lClick, audiogram.lSrt);
  const beforeRight = resolveEarHearingLevel(audiogram.rClick, audiogram.rSrt);

  // FF 비교: lFf=S(Unaided·미착용), rFf=A(Aided·착용) — PC AudiogramChart convention
  const unwornFromFf = buildFfChartSeries(audiogram.lFf);
  const wornFromFf = buildFfChartSeries(audiogram.rFf);
  const hasFfUnworn = unwornFromFf.some((v) => v != null);
  const unwornSeries = hasFfUnworn
    ? unwornFromFf
    : FF_COMPARISON_FREQS.map((_, index) =>
        averagePositive([
          buildFfChartSeries(audiogram.lClick)[index],
          buildFfChartSeries(audiogram.rClick)[index],
        ]),
      );
  const wornSeries = wornFromFf;

  const speechBefore = buildUnaidedSpeech(audiogram);
  const speechAfter = buildAidedSpeech(audiogram);

  const wrsBeforePercent = speechBefore.quietPercent;
  const wrsAfterPercent = speechAfter.quietPercent;
  const speechImprovementPercent =
    wrsBeforePercent != null && wrsAfterPercent != null
      ? Math.round(wrsAfterPercent - wrsBeforePercent)
      : null;

  return {
    before: {
      left: beforeLeft,
      right: beforeRight,
      speech: speechBefore,
    },
    after: {
      left: { db: null, label: '-' },
      right: { db: null, label: '-' },
      speech: speechAfter,
    },
    srtByEar: {
      left: resolveEarSrtLevel(audiogram.lSrt),
      right: resolveEarSrtLevel(audiogram.rSrt),
    },
    ffComparison: {
      worn: wornSeries,
      unworn: unwornSeries,
      averageBenefitDb: calcAverageBenefitDb(unwornSeries, wornSeries),
    },
    wrsBeforePercent,
    wrsAfterPercent,
    speechImprovementPercent,
  };
}

export function formatDbMetric(
  value: number | null | undefined,
  ready: boolean,
): string {
  if (!ready || value == null) {
    return '-';
  }
  return String(value);
}

export function formatPercentMetric(
  value: number | null | undefined,
  ready: boolean,
): string {
  if (!ready || value == null) {
    return '-';
  }
  return String(Math.round(value));
}

export function formatSignedDbCompact(
  value: number | null | undefined,
  ready: boolean,
): string {
  if (!ready || value == null) {
    return '-';
  }
  const prefix = value > 0 ? '+' : '';
  return `${prefix}${value}dB`;
}

export function formatSignedDbMetric(
  value: number | null | undefined,
  ready: boolean,
): string {
  if (!ready || value == null) {
    return '-';
  }
  const prefix = value > 0 ? '+' : '';
  return `${prefix}${value} dB`;
}

export function formatSignedPercentMetric(
  value: number | null | undefined,
  ready: boolean,
): string {
  if (!ready || value == null) {
    return '-';
  }
  const prefix = value > 0 ? '+' : '';
  return `${prefix}${value}%`;
}

export function formatLevelDbSubtitle(
  value: number | null | undefined,
  ready: boolean,
): string {
  if (!ready || value == null) {
    return '-';
  }
  return `${Math.round(value)}dB 제시`;
}

/** 착용 전후 어음 비교 — 점수·제시음량 */
export type SpeechCompareImprovement = {
  scoreDelta: number | null;
  /** 착용 전 dB − 착용 후 dB (양수 = 더 작은 음량으로 이해) */
  levelBenefitDb: number | null;
};

export function computeSpeechCompareImprovement(
  beforeScore: number | null,
  afterScore: number | null,
  beforeLevelDb: number | null = null,
  afterLevelDb: number | null = null,
): SpeechCompareImprovement {
  const scoreDelta =
    beforeScore != null && afterScore != null
      ? Math.round(afterScore - beforeScore)
      : null;
  const levelBenefitDb =
    beforeLevelDb != null && afterLevelDb != null
      ? Math.round(beforeLevelDb - afterLevelDb)
      : null;
  return { scoreDelta, levelBenefitDb };
}

function averageRounded(values: number[]): number | null {
  if (!values.length) {
    return null;
  }
  return Math.round(values.reduce((sum, v) => sum + v, 0) / values.length);
}

/** 귀별 비교 결과 평균 (카드 요약용) */
export function summarizeSpeechCompareImprovement(
  beforeScores: SpeechTriplet,
  afterScores: SpeechTriplet,
  beforeLevels?: SpeechTriplet,
  afterLevels?: SpeechTriplet,
): SpeechCompareImprovement {
  const scoreDeltas: number[] = [];
  const levelBenefits: number[] = [];

  (['right', 'left', 'au'] as const).forEach((key) => {
    const result = computeSpeechCompareImprovement(
      beforeScores[key],
      afterScores[key],
      beforeLevels?.[key] ?? null,
      afterLevels?.[key] ?? null,
    );
    if (result.scoreDelta != null) {
      scoreDeltas.push(result.scoreDelta);
    }
    if (result.levelBenefitDb != null) {
      levelBenefits.push(result.levelBenefitDb);
    }
  });

  return {
    scoreDelta: averageRounded(scoreDeltas),
    levelBenefitDb: averageRounded(levelBenefits),
  };
}

/** 비교 배지 문구 — dB 이득·점수 향상 병기 */
export function formatSpeechCompareBadge(
  improvement: SpeechCompareImprovement,
  ready: boolean,
): string {
  if (!ready) {
    return '-';
  }

  const parts: string[] = [];
  const { scoreDelta, levelBenefitDb } = improvement;

  if (levelBenefitDb != null && levelBenefitDb !== 0) {
    parts.push(formatSignedDbCompact(levelBenefitDb, true));
  }
  if (scoreDelta != null && scoreDelta !== 0) {
    const prefix = scoreDelta > 0 ? '+' : '';
    parts.push(`${prefix}${scoreDelta}%p`);
  }
  if (parts.length > 0) {
    return parts.join(' · ');
  }
  if (levelBenefitDb === 0 && scoreDelta === 0) {
    return '변화 없음';
  }
  if (scoreDelta === 0) {
    return '0%p';
  }
  if (levelBenefitDb === 0) {
    return '0dB';
  }
  return '-';
}

export function isSpeechComparePositive(
  improvement: SpeechCompareImprovement,
): boolean | null {
  const { scoreDelta, levelBenefitDb } = improvement;
  const improved =
    (levelBenefitDb != null && levelBenefitDb > 0) ||
    (scoreDelta != null && scoreDelta > 0);
  const worsened =
    (levelBenefitDb != null && levelBenefitDb < 0) ||
    (scoreDelta != null && scoreDelta < 0);

  if (improved && worsened) {
    return null;
  }
  if (improved) {
    return true;
  }
  if (worsened) {
    return false;
  }
  return null;
}

/** 귀별·항목별 착용 전후 설명 문장 */
export function buildSpeechCompareNarrative(
  beforeScore: number | null,
  afterScore: number | null,
  beforeLevelDb: number | null = null,
  afterLevelDb: number | null = null,
): string | null {
  if (beforeScore == null && afterScore == null) {
    return null;
  }

  const improvement = computeSpeechCompareImprovement(
    beforeScore,
    afterScore,
    beforeLevelDb,
    afterLevelDb,
  );

  if (
    beforeLevelDb != null &&
    afterLevelDb != null &&
    beforeScore != null &&
    afterScore != null
  ) {
    const beforeLv = Math.round(beforeLevelDb);
    const afterLv = Math.round(afterLevelDb);
    const beforePct = Math.round(beforeScore);
    const afterPct = Math.round(afterScore);
    const benefit = improvement.levelBenefitDb;
    const scoreDelta = improvement.scoreDelta;

    let text = `착용 전 ${beforeLv}dB에서 ${beforePct}% 이해하였으며, 착용 후 ${afterLv}dB에서 ${afterPct}% 이해하였습니다.`;

    if (benefit != null && benefit > 0) {
      text += ` ${benefit}dB 더 작은 소리에서도 잘 들을 수 있습니다.`;
    } else if (scoreDelta != null && scoreDelta > 0) {
      text += ` 이해도가 ${scoreDelta}%p 향상되었습니다.`;
    } else if (scoreDelta != null && scoreDelta < 0) {
      text += ` 이해도가 ${Math.abs(scoreDelta)}%p 낮아졌습니다.`;
    } else if (benefit != null && benefit < 0) {
      text += ` 착용 후에는 더 큰 소리에서 검사되었습니다.`;
    } else {
      text += ` 큰 변화는 없습니다.`;
    }

    return text;
  }

  if (beforeScore != null && afterScore != null) {
    const beforePct = Math.round(beforeScore);
    const afterPct = Math.round(afterScore);
    const scoreDelta = improvement.scoreDelta;

    if (scoreDelta != null && scoreDelta > 0) {
      return `착용 전 ${beforePct}% 이해하였으며, 착용 후 ${afterPct}% 이해하여 이해도가 ${scoreDelta}%p 향상되었습니다.`;
    }
    if (scoreDelta != null && scoreDelta < 0) {
      return `착용 전 ${beforePct}% 이해하였으며, 착용 후 ${afterPct}% 이해하여 이해도가 ${Math.abs(scoreDelta)}%p 낮아졌습니다.`;
    }
    return `착용 전 ${beforePct}% 이해하였으며, 착용 후 ${afterPct}%로 큰 변화는 없습니다.`;
  }

  return null;
}

/** 카드 상단 요약 문장 */
export function buildSpeechCompareSummaryNarrative(
  beforeScores: SpeechTriplet,
  afterScores: SpeechTriplet,
  beforeLevels?: SpeechTriplet,
  afterLevels?: SpeechTriplet,
): string | null {
  const summary = summarizeSpeechCompareImprovement(
    beforeScores,
    afterScores,
    beforeLevels,
    afterLevels,
  );
  const { levelBenefitDb, scoreDelta } = summary;

  if (levelBenefitDb != null && levelBenefitDb > 0) {
    return `평균적으로 ${levelBenefitDb}dB 더 작은 소리에서도 비슷하게 이해할 수 있습니다.`;
  }
  if (scoreDelta != null && scoreDelta > 0) {
    return `평균 이해도가 ${scoreDelta}%p 향상되었습니다.`;
  }
  if (levelBenefitDb != null && levelBenefitDb < 0) {
    return `평균적으로 착용 후 더 큰 소리에서 검사되었습니다.`;
  }
  if (scoreDelta != null && scoreDelta < 0) {
    return `평균 이해도가 ${Math.abs(scoreDelta)}%p 낮아졌습니다.`;
  }
  if (levelBenefitDb === 0 && scoreDelta === 0) {
    return '평균적으로 큰 변화는 없습니다.';
  }
  return null;
}
