import { Audiogram } from '../../../interface/audiogram';

/** 어음청력 전(Unaided) / 후(Aided) 폼 필드명 매핑 */
export type SpeechPhase = 'before' | 'after';

export type SpeechRecognitionFields = {
  rWrsSpeechLv: string;
  lWrsSpeechLv: string;
  rWrsSpeechScore: string;
  lWrsSpeechScore: string;
  rWrsNoiseLv: string;
  lWrsNoiseLv: string;
  rWrsNoiseScore: string;
  lWrsNoiseScore: string;
  rSrsSpeechLv: string;
  lSrsSpeechLv: string;
  rSrs: string;
  lSrs: string;
  rSrsNoiseLv: string;
  lSrsNoiseLv: string;
  rSrsNoiseScore: string;
  lSrsNoiseScore: string;
  auWrsSpeechLv: string;
  auWrsSpeechScore: string;
  auWrsNoiseLv: string;
  auWrsNoiseScore: string;
  auSrsSpeechLv: string;
  auSrs: string;
  auSrsNoiseLv: string;
  auSrsNoiseScore: string;
};

export const SPEECH_RECOGNITION_FIELD_KEYS: Record<
  SpeechPhase,
  SpeechRecognitionFields
> = {
  before: {
    rWrsSpeechLv: 'rWrsSpeechLv',
    lWrsSpeechLv: 'lWrsSpeechLv',
    rWrsSpeechScore: 'rWrsSpeechScore',
    lWrsSpeechScore: 'lWrsSpeechScore',
    rWrsNoiseLv: 'rWrsNoiseLv',
    lWrsNoiseLv: 'lWrsNoiseLv',
    rWrsNoiseScore: 'rWrsNoiseScore',
    lWrsNoiseScore: 'lWrsNoiseScore',
    rSrsSpeechLv: 'rSrsSpeechLv',
    lSrsSpeechLv: 'lSrsSpeechLv',
    rSrs: 'rSrs',
    lSrs: 'lSrs',
    rSrsNoiseLv: 'rSrsNoiseLv',
    lSrsNoiseLv: 'lSrsNoiseLv',
    rSrsNoiseScore: 'rSrsNoiseScore',
    lSrsNoiseScore: 'lSrsNoiseScore',
    auWrsSpeechLv: 'auWrsSpeechLv',
    auWrsSpeechScore: 'auWrsSpeechScore',
    auWrsNoiseLv: 'auWrsNoiseLv',
    auWrsNoiseScore: 'auWrsNoiseScore',
    auSrsSpeechLv: 'auSrsSpeechLv',
    auSrs: 'auSrs',
    auSrsNoiseLv: 'auSrsNoiseLv',
    auSrsNoiseScore: 'auSrsNoiseScore',
  },
  after: {
    rWrsSpeechLv: 'rAidedWrsSpeechLv',
    lWrsSpeechLv: 'lAidedWrsSpeechLv',
    rWrsSpeechScore: 'rAidedWrsSpeechScore',
    lWrsSpeechScore: 'lAidedWrsSpeechScore',
    rWrsNoiseLv: 'rAidedWrsNoiseLv',
    lWrsNoiseLv: 'lAidedWrsNoiseLv',
    rWrsNoiseScore: 'rAidedWrsNoiseScore',
    lWrsNoiseScore: 'lAidedWrsNoiseScore',
    rSrsSpeechLv: 'rAidedSrsSpeechLv',
    lSrsSpeechLv: 'lAidedSrsSpeechLv',
    rSrs: 'rAidedSrs',
    lSrs: 'lAidedSrs',
    rSrsNoiseLv: 'rAidedSrsNoiseLv',
    lSrsNoiseLv: 'lAidedSrsNoiseLv',
    rSrsNoiseScore: 'rAidedSrsNoiseScore',
    lSrsNoiseScore: 'lAidedSrsNoiseScore',
    auWrsSpeechLv: 'auAidedWrsSpeechLv',
    auWrsSpeechScore: 'auAidedWrsSpeechScore',
    auWrsNoiseLv: 'auAidedWrsNoiseLv',
    auWrsNoiseScore: 'auAidedWrsNoiseScore',
    auSrsSpeechLv: 'auAidedSrsSpeechLv',
    auSrs: 'auAidedSrs',
    auSrsNoiseLv: 'auAidedSrsNoiseLv',
    auSrsNoiseScore: 'auAidedSrsNoiseScore',
  },
};

/**
 * 어음 MCL 입력 시 WRS·SRS Speech Lv에 함께 반영할 필드.
 * 보청기 착용 전(unaided) Speech Lv만 동기화한다.
 * 착용 후(aided) Speech Lv(rAidedWrsSpeechLv, rAidedSrsSpeechLv, lAidedWrsSpeechLv, lAidedSrsSpeechLv)는
 * 자동 반영하지 않는다. 착용 후 값은 사용자가 직접 입력한다.
 */
export const MCL_SPEECH_LV_SYNC_TARGETS = {
  rMcl: ['rWrsSpeechLv', 'rSrsSpeechLv'],
  lMcl: ['lWrsSpeechLv', 'lSrsSpeechLv'],
} as const;

export const ALL_SPEECH_RECOGNITION_FIELD_NAMES: string[] = Array.from(
  new Set([
    ...Object.values(SPEECH_RECOGNITION_FIELD_KEYS.before),
    ...Object.values(SPEECH_RECOGNITION_FIELD_KEYS.after),
  ]),
);

export function toNullableSpeechNumber(value: unknown): number | null {
  if (value === '' || value === null || value === undefined) {
    return null;
  }
  const n = Number(value);
  return Number.isNaN(n) ? null : n;
}

export function normalizeSpeechRecognitionFields(data: Audiogram): Audiogram {
  const next: Audiogram = { ...data };
  for (const key of ALL_SPEECH_RECOGNITION_FIELD_NAMES) {
    if (key in next) {
      (next as unknown as Record<string, number | null>)[key] =
        toNullableSpeechNumber(
          (next as unknown as Record<string, unknown>)[key],
        );
    }
  }
  return next;
}
