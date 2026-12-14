import dayjs from 'dayjs';
import type {
  CustomerKAphabFormAPayload,
  CustomerKAphabFormAResult,
} from '../../../../../../../../api/customer/kAphabFormA';

export const KAPHAB_Q_KEYS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;
export const KAPHAB_CHOICE_KEYS = [1, 2, 3, 4, 5, 6, 7] as const;

export const KAPHAB_SCALE_GUIDE = [
  { value: 1, percent: '99%', label: '항상 그렇다' },
  { value: 2, percent: '87%', label: '대부분 그렇다' },
  { value: 3, percent: '75%', label: '가끔 그렇다' },
  { value: 4, percent: '50%', label: '보통이다' },
  { value: 5, percent: '25%', label: '가끔 그렇지 않다' },
  { value: 6, percent: '12%', label: '대부분 그렇지 않다' },
  { value: 7, percent: '1%', label: '절대 그렇지 않다' },
];

export interface QuestionRow {
  no: number;
  text: string;
  label?: string;
}

export const KAPHAB_QUESTION_ROWS: QuestionRow[] = [
  {
    no: 1,
    text: '조용한 곳에서 마주앉아 이야기할 때 그 사람의 말을 알아듣기 어렵다.',
  },
  {
    no: 2,
    text: '전철 또는 기차역에서 전동차 또는 기차가 통과하는 소리가 너무 커서 불편하다.',
  },
  {
    no: 3,
    text: '소리가 울리는 큰 강당에서 대화할 때 상대방의 말을 알아듣기 위해서는 집중해야 한다.',
  },
  {
    no: 4,
    text: '가까이에서 지나가는 트럭 또는 오토바이의 소리가 너무 커서 불편하다.',
  },
  {
    no: 5,
    text: '소리가 울리는 큰 강의실에서 강의를 들을 때 많은 내용을 놓치곤 한다.',
  },
  {
    no: 6,
    label: '6 (r)',
    text: '혼잡한 상점 또는 마트에서 점원이 하는 말을 이해할 수 있다.',
  },
  {
    no: 7,
    text: '달리는 자동차 또는 전철 안에서 다른 사람의 말을 이해하기 어렵다.',
  },
  {
    no: 8,
    text: '누군가 나를 부를 때 그 사람을 찾기 위해서는 여러 번 두리번거려야 한다.',
  },
  {
    no: 9,
    label: '9 (r)',
    text: '주변에서 어떤 소리가 들릴 때 소리가 나는 위치를 쉽게 알 수 있다.',
  },
  {
    no: 10,
    text: '조용한 곳에서 상대방이 불러주는 주소나 전화번호를 받아 적기 어렵다.',
  },
];

export interface CustomerInfoFallback {
  customerInfo?: {
    name?: string | null;
    gender?: string | null;
    birth?: string | null;
  };
}

export interface CustomerBasicInfo {
  name?: string | null;
  gender?: string | null;
  birth?: string | null;
}

export type KaphabAnswerMap = Record<number, string>;

// 라디오 문자열 값을 API 숫자 포맷으로 변환한다.
export function parseQ(raw: string | undefined): number | null {
  const t = raw?.trim();
  if (!t) {
    return null;
  }
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

// Jasper 성별 파라미터 규칙(1=남자, 2=여자, 0=공백)을 화면 표기로 통일
export function toKoreanGender(raw?: string | null): string {
  const value = (raw ?? '').trim();
  if (!value || value === '0') {
    return '';
  }
  if (value === '1') {
    return '남자';
  }
  if (value === '2') {
    return '여자';
  }
  if (value.toLowerCase() === 'male') {
    return '남자';
  }
  if (value.toLowerCase() === 'female') {
    return '여자';
  }
  if (value === '남' || value === '남자') {
    return '남자';
  }
  if (value === '여' || value === '여자') {
    return '여자';
  }
  return value;
}

export function toKoreanDate(raw?: string | null): string {
  const value = (raw ?? '').trim();
  if (!value) {
    return '';
  }
  if (/^\d{8}$/.test(value)) {
    return `${value.slice(0, 4)}년 ${value.slice(4, 6)}월 ${value.slice(6, 8)}일`;
  }
  const parsed = dayjs(value);
  if (!parsed.isValid()) {
    return '';
  }
  return parsed.format('YYYY년 MM월 DD일');
}

// 고객 상세 API 응답 스키마 차이를 흡수해 기본정보를 추출한다.
export function extractCustomerInfo(
  raw: unknown,
): CustomerBasicInfo | undefined {
  if (!raw || typeof raw !== 'object') {
    return undefined;
  }

  const data = raw as {
    customerInfo?: CustomerBasicInfo;
    result?: { customerInfo?: CustomerBasicInfo };
    data?: { result?: { customerInfo?: CustomerBasicInfo } };
  };

  if (data.customerInfo) {
    return data.customerInfo;
  }
  if (data.result?.customerInfo) {
    return data.result.customerInfo;
  }
  if (data.data?.result?.customerInfo) {
    return data.data.result.customerInfo;
  }
  return undefined;
}

// API 응답에서 문항 답안을 라디오 값 형태(string)로 변환
export function toAnswerMap(
  formRes: CustomerKAphabFormAResult | null | undefined,
): KaphabAnswerMap {
  const next: KaphabAnswerMap = {};
  if (!formRes) {
    return next;
  }
  KAPHAB_Q_KEYS.forEach((no) => {
    const key = `q${no}` as keyof CustomerKAphabFormAResult;
    const v = formRes[key] as number | null | undefined;
    next[no] = v != null ? String(v) : '';
  });
  return next;
}

export function toWearingUiValue(
  wearing: boolean | null | undefined,
): 'true' | 'false' | '' {
  if (wearing === null || wearing === undefined) {
    return '';
  }
  return wearing ? 'true' : 'false';
}

export function toWearingPayload(wearing: string): boolean | null {
  if (wearing === '') {
    return null;
  }
  return wearing === 'true';
}

// q1~q10 페이로드 조립을 키 배열 기반으로 통일
export function toSubmitPayload(
  wearing: string,
  answers: KaphabAnswerMap,
): CustomerKAphabFormAPayload {
  const payload: CustomerKAphabFormAPayload = {
    hearingAidWearing: toWearingPayload(wearing),
  };
  type QPayloadKey = `q${(typeof KAPHAB_Q_KEYS)[number]}`;
  KAPHAB_Q_KEYS.forEach((no) => {
    const key = `q${no}` as QPayloadKey;
    payload[key] = parseQ(answers[no]);
  });
  return payload;
}
