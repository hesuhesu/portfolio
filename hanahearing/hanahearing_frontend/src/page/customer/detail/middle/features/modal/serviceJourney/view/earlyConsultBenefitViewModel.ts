/** 초기상담 문진(early_consult_questionnaire.jrxml) — JRXML 파라미터 키와 동일 */

export const EARLY_CONSULT_MOT_KEYS = [
  'MOT_NAVER',
  'MOT_DAUM',
  'MOT_FRIEND',
  'MOT_YOUTUBE',
  'MOT_SIGN',
  'MOT_GOOGLE',
  'MOT_ETC',
] as const;

/** JRXML 초기상담 문진과 동일 문구 */
export const EARLY_CONSULT_MOT_LABELS: Record<
  (typeof EARLY_CONSULT_MOT_KEYS)[number],
  string
> = {
  MOT_NAVER: '네이버 (블로그/지도/검색광고/카페)',
  MOT_DAUM: '다음 (블로그/지도/검색광고/카페)',
  MOT_FRIEND: '지인 소개 (착용자/기타)',
  MOT_YOUTUBE: '유튜브',
  MOT_SIGN: '간판',
  MOT_GOOGLE: '구글 검색',
  MOT_ETC: '기타',
};

export type EarlyConsultStringMap = Record<string, string>;

export function emptyEarlyConsultForm(): EarlyConsultStringMap {
  return {
    GUARDIAN_PHONE: '',
    GUARDIAN_RELATION: '',
    MOT_NAVER: '',
    MOT_DAUM: '',
    MOT_FRIEND: '',
    MOT_YOUTUBE: '',
    MOT_SIGN: '',
    MOT_GOOGLE: '',
    MOT_ETC: '',
    MOT_ETC_TEXT: '',
    DISABILITY_REG: '',
    HA_EXPERIENCE: '',
    TINNITUS: '',
    Q1_ONSET: '',
    Q2_SIDE: '',
    Q3_TREATMENT: '',
    Q4_PRIORITY: '',
    Q5_PRICE: '',
    Q6_APP: '',
  };
}

export function mergeEarlyConsultFromApi(
  raw: Record<string, unknown> | null | undefined,
): EarlyConsultStringMap {
  const base = emptyEarlyConsultForm();
  if (!raw || typeof raw !== 'object') {
    return base;
  }
  for (const k of Object.keys(base)) {
    const v = raw[k];
    base[k] = v != null ? String(v).trim() : '';
  }
  for (const k of Object.keys(raw)) {
    if (!(k in base) && k !== 'NAME' && k !== 'BIRTH' && k !== 'PHONE') {
      const v = raw[k];
      base[k] = v != null ? String(v).trim() : '';
    }
  }
  return base;
}

function yn(v: string): boolean {
  const t = v.trim().toUpperCase();
  return t === 'Y' || t === 'N';
}

function nonBlank(v: string): boolean {
  return v.trim().length > 0;
}

/** 백엔드 CustomerKAphabBenefitProfileEarlyConsultSupport.isEarlyConsultComplete 와 동일 조건 */
export function isEarlyConsultFormComplete(m: EarlyConsultStringMap): boolean {
  const anyMotivation =
    EARLY_CONSULT_MOT_KEYS.some((k) => m[k]?.trim().toUpperCase() === 'Y') ||
    (m.MOT_ETC?.trim().toUpperCase() === 'Y' && nonBlank(m.MOT_ETC_TEXT ?? ''));
  if (!anyMotivation) {
    return false;
  }
  if (!yn(m.DISABILITY_REG) || !yn(m.HA_EXPERIENCE) || !yn(m.TINNITUS)) {
    return false;
  }
  const q1 = new Set(['6M', '2Y', 'OVER2Y', 'UNKNOWN']);
  if (!q1.has(m.Q1_ONSET?.trim())) {
    return false;
  }
  const q2 = new Set(['R', 'L', 'BOTH']);
  if (!q2.has(m.Q2_SIDE?.trim())) {
    return false;
  }
  if (!new Set(['Y', 'N']).has(m.Q3_TREATMENT?.trim())) {
    return false;
  }
  if (!new Set(['R', 'L', 'BOTH', 'CONSULT']).has(m.Q4_PRIORITY?.trim())) {
    return false;
  }
  if (!new Set(['ECO', 'STD', 'PREM', 'LUX']).has(m.Q5_PRICE?.trim())) {
    return false;
  }
  return new Set(['SELF', 'GUARDIAN', 'HELP']).has(m.Q6_APP?.trim());
}
