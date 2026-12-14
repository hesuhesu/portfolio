import type {
  CustomerKAphabBenefitProfilePayload,
  CustomerKAphabBenefitProfileResult,
} from '../../../../../../../../api/customer/kAphabBenefitProfile';

/** k_aphab_appendix1_page1·page2 JRXML 문항 문구와 동일 순서 */
export const K_APHAB_BENEFIT_CHOICE_CHARS = [
  '가',
  '나',
  '다',
  '라',
  '마',
  '바',
  '사',
] as const;

export type KAphabBenefitChoiceChar =
  (typeof K_APHAB_BENEFIT_CHOICE_CHARS)[number];

export const BENEFIT_PROFILE_FIELD_KEYS = [
  'q1Wo',
  'q1W',
  'q2Wo',
  'q2W',
  'q3Wo',
  'q3W',
  'q4Wo',
  'q4W',
  'q5Wo',
  'q5W',
  'q6Wo',
  'q6W',
  'q7Wo',
  'q7W',
  'q8Wo',
  'q8W',
  'q9Wo',
  'q9W',
  'q10Wo',
  'q10W',
  'q11Wo',
  'q11W',
  'q12Wo',
  'q12W',
  'q13Wo',
  'q13W',
  'q14Wo',
  'q14W',
  'q15Wo',
  'q15W',
  'q16Wo',
  'q16W',
  'q17Wo',
  'q17W',
  'q18Wo',
  'q18W',
  'q19Wo',
  'q19W',
  'q20Wo',
  'q20W',
  'q21Wo',
  'q21W',
  'q22Wo',
  'q22W',
  'q23Wo',
  'q23W',
  'q24Wo',
  'q24W',
] as const;

export type BenefitProfileFieldKey =
  (typeof BENEFIT_PROFILE_FIELD_KEYS)[number];

export interface BenefitProfileQuestionRow {
  no: number;
  text: string;
}

export const K_APHAB_BENEFIT_PROFILE_QUESTION_ROWS: BenefitProfileQuestionRow[] =
  [
    {
      no: 1,
      text: '나는 혼잡한 식품 매장에서 계산을 할 때 잘 알아들을 수 있습니다.',
    },
    { no: 2, text: '나는 강의나 수업을 들을 때 많은 내용을 놓칩니다.' },
    {
      no: 3,
      text: '화재 경보기나 또는 자명종과 같은 갑작스러운 소리가 불쾌합니다.',
    },
    {
      no: 4,
      text: '나는 집에서 가족 중 한 명과 대화할 때 어려움이 있습니다.',
    },
    {
      no: 5,
      text: '나는 영화관이나 공연장에서 대사를 이해하는 데 어려움이 있습니다.',
    },
    {
      no: 6,
      text: '나는 차 안에서 뉴스를 들을 때 식구들이 말을 하면, 라디오의 뉴스를 듣기가 어렵습니다.',
    },
    {
      no: 7,
      text: '나는 여러 사람과의 저녁식사 중 한 사람과 이야기를 할 때 어려움이 있습니다.',
    },
    { no: 8, text: '거리의 교통 소음이 너무 시끄럽습니다.' },
    {
      no: 9,
      text: '나는 커다란 빈 방안에서 건너편 누군가와 이야기를 할 때 그 말을 이해할 수 있습니다.',
    },
    {
      no: 10,
      text: '나는 작은 사무실 안에서 면접을 보거나 질문에 대답할 때 대화를 이해하는 것이 어렵습니다.',
    },
    {
      no: 11,
      text: '나는 극장에서 영화나 연극을 볼 때 주변에서 속삭이거나 바스락거리는 소리가 나도 대사를 이해할 수 있습니다.',
    },
    {
      no: 12,
      text: '나는 친구와 조용히 이야기를 할 때 알아듣기가 어렵습니다.',
    },
    {
      no: 13,
      text: '샤워기 또는 변기의 물을 내릴 때 나는 소리는 불쾌하게 시끄럽습니다.',
    },
    {
      no: 14,
      text: '누군가 작은 모임에서 말을 하고 청중이 조용히 듣고 있을 때에도 나는 내용을 알아들으려면 애써야 합니다.',
    },
    {
      no: 15,
      text: '나는 진찰실에서 담당 의사와 조용히 대화할 때 알아듣기가 어렵습니다.',
    },
    {
      no: 16,
      text: '나는 여러 사람이 이야기를 하고 있을 때에도 그 대화들을 알아들을 수 있습니다.',
    },
    { no: 17, text: '공사장의 소음은 불쾌하게 시끄럽습니다.' },
    {
      no: 18,
      text: '나는 강의 또는 예배에서 하는 말을 알아듣기 어렵습니다.',
    },
    {
      no: 19,
      text: '나는 군중 속에 있을 때 다른 사람들과 대화를 나눌 수 있습니다.',
    },
    {
      no: 20,
      text: '가까이에서 소방차 사이렌 소리가 나면 너무 시끄러워서 귀를 막아야 합니다.',
    },
    {
      no: 21,
      text: '나는 종교의식에서 설교나 강의를 이해할 수 있습니다.',
    },
    {
      no: 22,
      text: '급정거할 때 나는 타이어 소리는 불쾌하게 시끄럽습니다.',
    },
    {
      no: 23,
      text: '나는 조용한 방에서 일대일로 대화를 나눌 때 사람들에게 다시 말해달라고 부탁해야 합니다.',
    },
    {
      no: 24,
      text: '나는 에어컨이나 환풍기가 켜져 있을 때 다른 사람들의 대화를 알아듣기가 어렵습니다.',
    },
  ];

export type BenefitProfileAnswerMap = Record<BenefitProfileFieldKey, string>;

function emptyAnswerMap(): BenefitProfileAnswerMap {
  const m = {} as BenefitProfileAnswerMap;
  BENEFIT_PROFILE_FIELD_KEYS.forEach((k) => {
    m[k] = '';
  });
  return m;
}

/** 조회 결과를 라디오 UI 상태로 변환 */
export function benefitProfileToAnswerMap(
  formRes: CustomerKAphabBenefitProfileResult | null | undefined,
): BenefitProfileAnswerMap {
  const next = emptyAnswerMap();
  if (!formRes) {
    return next;
  }
  BENEFIT_PROFILE_FIELD_KEYS.forEach((k) => {
    const v = formRes[k];
    next[k] = v != null && v.trim() !== '' ? v.trim() : '';
  });
  return next;
}

function isValidChoice(v: string): v is KAphabBenefitChoiceChar {
  return (K_APHAB_BENEFIT_CHOICE_CHARS as readonly string[]).includes(v);
}

export function woKeyForQuestion(no: number): BenefitProfileFieldKey {
  return `q${no}Wo` as BenefitProfileFieldKey;
}

export function wKeyForQuestion(no: number): BenefitProfileFieldKey {
  return `q${no}W` as BenefitProfileFieldKey;
}

/** 48칸 모두 가~사일 때만 true (스텝2+10 동시 완료 등 전체 검증용) */
export function isBenefitProfileComplete(
  answers: BenefitProfileAnswerMap,
): boolean {
  return BENEFIT_PROFILE_FIELD_KEYS.every((k) => isValidChoice(answers[k]));
}

const Q_NOS = Array.from({ length: 24 }, (_, i) => i + 1);

/** 보청기 미착용 시 24문항 필드 키 */
export const BENEFIT_PROFILE_WO_KEYS: readonly BenefitProfileFieldKey[] =
  Q_NOS.map((n) => woKeyForQuestion(n));

/** 보청기 사용 시 24문항 필드 키 */
export const BENEFIT_PROFILE_W_KEYS: readonly BenefitProfileFieldKey[] =
  Q_NOS.map((n) => wKeyForQuestion(n));

export function isBenefitProfileWoComplete(
  answers: BenefitProfileAnswerMap,
): boolean {
  return BENEFIT_PROFILE_WO_KEYS.every((k) => isValidChoice(answers[k]));
}

export function isBenefitProfileWComplete(
  answers: BenefitProfileAnswerMap,
): boolean {
  return BENEFIT_PROFILE_W_KEYS.every((k) => isValidChoice(answers[k]));
}

/** 스텝8 저장: Wo + 초기상담 JSON */
export function benefitProfileToSubmitPayloadStep8(
  answers: BenefitProfileAnswerMap,
  early: Record<string, string>,
): CustomerKAphabBenefitProfilePayload {
  const payload: CustomerKAphabBenefitProfilePayload = {
    earlyConsult: { ...early },
  };
  BENEFIT_PROFILE_WO_KEYS.forEach((k) => {
    const v = answers[k]?.trim();
    if (isValidChoice(v)) {
      payload[k] = v;
    }
  });
  return payload;
}

/** 스텝11 저장: 착용(W)만 */
export function benefitProfileToSubmitPayloadStep11(
  answers: BenefitProfileAnswerMap,
): CustomerKAphabBenefitProfilePayload {
  const payload: CustomerKAphabBenefitProfilePayload = {};
  BENEFIT_PROFILE_W_KEYS.forEach((k) => {
    const v = answers[k]?.trim();
    if (isValidChoice(v)) {
      payload[k] = v;
    }
  });
  return payload;
}

/** 저장용: 유효한 칸만 보내 부분 갱신도 허용 */
export function benefitProfileToSubmitPayload(
  answers: BenefitProfileAnswerMap,
): CustomerKAphabBenefitProfilePayload {
  const payload: CustomerKAphabBenefitProfilePayload = {};
  BENEFIT_PROFILE_FIELD_KEYS.forEach((k) => {
    const v = answers[k]?.trim();
    if (isValidChoice(v)) {
      payload[k] = v;
    }
  });
  return payload;
}

/** PDF 재생성용: 서버에 이미 있는 값만 그대로 재전송 */
export function benefitProfileToPayloadFromResult(
  form: CustomerKAphabBenefitProfileResult,
): CustomerKAphabBenefitProfilePayload {
  const payload: CustomerKAphabBenefitProfilePayload = {};
  BENEFIT_PROFILE_FIELD_KEYS.forEach((k) => {
    const v = form[k];
    if (typeof v === 'string' && isValidChoice(v.trim())) {
      payload[k] = v.trim();
    }
  });
  if (form.earlyConsult && typeof form.earlyConsult === 'object') {
    const e: Record<string, string> = {};
    Object.entries(form.earlyConsult).forEach(([key, val]) => {
      e[key] = val != null ? String(val) : '';
    });
    payload.earlyConsult = e;
  }
  return payload;
}
