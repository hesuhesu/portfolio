import type {
  CustomerKIoiHaPayload,
  CustomerKIoiHaResult,
} from '../../../../../../../../api/customer/kIoiHa';
import { parseQ } from './kaphabFormAViewModel';

export const KIOI_HA_Q_KEYS = [1, 2, 3, 4, 5, 6, 7] as const;
export const KIOI_HA_CHOICE_KEYS = [1, 2, 3, 4, 5] as const;

type KIoiHaChoiceTuple = [string, string, string, string, string];

export interface KIoiHaQuestionRow {
  no: number;
  text: string;
  choices: KIoiHaChoiceTuple;
}

// STEP12 K-IOI-HA 문항/보기 라벨을 Jasper 양식 순서 그대로 유지한다.
export const KIOI_HA_QUESTION_ROWS: KIoiHaQuestionRow[] = [
  {
    no: 1,
    text: '지난 2주 동안 현재 사용하고 있는 보청기를 얼마나 사용하셨는지 생각해 보십시오. 하루에 평균 몇 시간 정도 보청기를 사용하셨습니까?',
    choices: [
      '전혀 사용하지 않았다',
      '1시간 이하',
      '1~4시간',
      '4~8시간',
      '8시간 이상',
    ],
  },
  {
    no: 2,
    text: '현재의 보청기를 착용하기 전에 더 잘 듣고 싶었던 상황을 생각해 보십시오. 지난 2주 동안 현재의 보청기가 그 상황에서 얼마나 도움이 되었습니까?',
    choices: [
      '전혀 도움이 되지 않았다',
      '조금 도움이 되었다',
      '보통으로 도움이 되었다',
      '꽤 많이 도움이 되었다',
      '아주 많이 도움이 되었다',
    ],
  },
  {
    no: 3,
    text: '특히 더 잘 듣고 싶었던 상황을 다시 생각해 보십시오. 현재의 보청기를 사용할 때 그러한 상황에서 아직도 얼마나 어려우십니까?',
    choices: [
      '아주 많이 어렵다',
      '꽤 많이 어렵다',
      '보통으로 어렵다',
      '조금 어렵다',
      '전혀 어려움이 없다',
    ],
  },
  {
    no: 4,
    text: '모든 것을 고려할 때, 현재의 보청기가 사용할 만한 가치가 있다고 생각하십니까?',
    choices: [
      '전혀 가치가 없다',
      '조금 가치 있다',
      '보통으로 가치 있다',
      '꽤 많이 가치 있다',
      '아주 많이 가치 있다',
    ],
  },
  {
    no: 5,
    text: '지난 2주 동안 현재의 보청기를 착용한 상태에서, 난청이 당신이 하고자 하시는 일에 얼마나 방해가 됩니까?',
    choices: [
      '아주 많이 방해된다',
      '꽤 많이 방해된다',
      '보통으로 방해된다',
      '조금 방해된다',
      '전혀 방해되지 않는다',
    ],
  },
  {
    no: 6,
    text: '지난 2주 동안에 현재의 보청기를 착용한 상태에서, 다른 사람들이 당신의 난청 때문에 얼마나 불편해 합니까?',
    choices: [
      '아주 많이 불편해 한다',
      '꽤 많이 불편해 한다',
      '보통으로 불편해 한다',
      '조금 불편해 한다',
      '전혀 불편해 하지 않는다',
    ],
  },
  {
    no: 7,
    text: '모든 것을 고려할 때, 현재의 보청기가 당신의 인생을 얼마나 더 즐겁게 합니까?',
    choices: [
      '더 우울하게 한다',
      '변화 없다',
      '조금 더 즐겁게 한다',
      '꽤 즐겁게 한다',
      '아주 많이 즐겁게 한다',
    ],
  },
];

export type KIoiHaAnswerMap = Record<number, string>;

// API 응답에서 문항 답안을 라디오 값 형태(string)로 변환
export function toAnswerMap(
  formRes: CustomerKIoiHaResult | null | undefined,
): KIoiHaAnswerMap {
  const next: KIoiHaAnswerMap = {};
  if (!formRes) {
    return next;
  }
  KIOI_HA_Q_KEYS.forEach((no) => {
    const key = `q${no}` as keyof CustomerKIoiHaResult;
    const value = formRes[key] as number | null | undefined;
    next[no] = value != null ? String(value) : '';
  });
  return next;
}

// q1~q7 페이로드 조립을 키 배열 기반으로 통일
export function toSubmitPayload(
  answers: KIoiHaAnswerMap,
): CustomerKIoiHaPayload {
  const payload: CustomerKIoiHaPayload = {};
  type QPayloadKey = `q${(typeof KIOI_HA_Q_KEYS)[number]}`;
  KIOI_HA_Q_KEYS.forEach((no) => {
    const key = `q${no}` as QPayloadKey;
    payload[key] = parseQ(answers[no]);
  });
  return payload;
}
