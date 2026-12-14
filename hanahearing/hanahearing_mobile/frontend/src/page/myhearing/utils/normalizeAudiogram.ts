import type { Audiogram } from '../features/interface/audiogram';

/** snake_case → camelCase (r_aided_wrs_speech_score → rAidedWrsSpeechScore) */
function snakeToCamel(key: string): string {
  return key.replace(/_([a-z0-9])/g, (_, c: string) => c.toUpperCase());
}

/** Jackson/Lombok r·l 접두 필드(RAided*, r_aided_*)를 프론트 camelCase로 통합 */
function flattenAudiogramApiKeys(
  raw: Record<string, unknown>,
): Record<string, unknown> {
  const merged: Record<string, unknown> = { ...raw };

  for (const [key, value] of Object.entries(raw)) {
    if (key.includes('_')) {
      const camel = snakeToCamel(key);
      if (merged[camel] === undefined) {
        merged[camel] = value;
      }
    }
    if (/^[RL][A-Z]/.test(key)) {
      const camel = key.charAt(0).toLowerCase() + key.slice(1);
      if (merged[camel] === undefined) {
        merged[camel] = value;
      }
    }
  }

  return merged;
}

function toNum(value: unknown): number {
  if (value == null || value === '') {
    return 0;
  }
  const n = typeof value === 'number' ? value : Number(value);
  return Number.isNaN(n) ? 0 : n;
}

const NUMERIC_FIELDS = [
  'rSrt',
  'rMcl',
  'rUcl',
  'rWrsSpeechLv',
  'rWrsSpeechScore',
  'rWrsNoiseLv',
  'rWrsNoiseScore',
  'rSrsSpeechLv',
  'rSrs',
  'rSrsNoiseLv',
  'rSrsNoiseScore',
  'lSrt',
  'lMcl',
  'lUcl',
  'lWrsSpeechLv',
  'lWrsSpeechScore',
  'lWrsNoiseLv',
  'lWrsNoiseScore',
  'lSrsSpeechLv',
  'lSrs',
  'lSrsNoiseLv',
  'lSrsNoiseScore',
  'auWrsSpeechLv',
  'auWrsSpeechScore',
  'auWrsNoiseLv',
  'auWrsNoiseScore',
  'auSrsSpeechLv',
  'auSrs',
  'auSrsNoiseLv',
  'auSrsNoiseScore',
  'rAidedWrsSpeechLv',
  'lAidedWrsSpeechLv',
  'rAidedWrsSpeechScore',
  'lAidedWrsSpeechScore',
  'rAidedWrsNoiseLv',
  'lAidedWrsNoiseLv',
  'rAidedWrsNoiseScore',
  'lAidedWrsNoiseScore',
  'rAidedSrsSpeechLv',
  'lAidedSrsSpeechLv',
  'rAidedSrs',
  'lAidedSrs',
  'rAidedSrsNoiseLv',
  'lAidedSrsNoiseLv',
  'rAidedSrsNoiseScore',
  'lAidedSrsNoiseScore',
  'auAidedWrsSpeechLv',
  'auAidedWrsSpeechScore',
  'auAidedWrsNoiseLv',
  'auAidedWrsNoiseScore',
  'auAidedSrsSpeechLv',
  'auAidedSrs',
  'auAidedSrsNoiseLv',
  'auAidedSrsNoiseScore',
] as const;

/** API 응답 → Audiogram (키·숫자 타입 정규화) */
export function normalizeAudiogram(
  raw: Audiogram | Record<string, unknown> | null | undefined,
): Audiogram | null {
  if (!raw) {
    return null;
  }

  const flat = flattenAudiogramApiKeys(raw as Record<string, unknown>);
  const audiogramId = flat.audiogramId ?? flat.audiogram_id;
  if (!audiogramId) {
    return null;
  }

  const normalized = {
    ...flat,
    audiogramId: Number(audiogramId),
  } as unknown as Audiogram;

  for (const field of NUMERIC_FIELDS) {
    normalized[field] = toNum(flat[field]);
  }

  return normalized;
}
