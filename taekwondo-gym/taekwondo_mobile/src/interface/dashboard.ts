import dayjs from 'dayjs';

export interface PostV1DshbInfoApiForm {
  /** 대시보드 기본 정보 [요청] */
  gym_id: string | null;
  g_master_id: string | null;
  target_year: string;
}
export const defaultPostV1DshbInfoApiForm: PostV1DshbInfoApiForm = {
  gym_id: null,
  g_master_id: null,
  target_year: String(dayjs().year()),
};

// 최소 출석, 휴관생, 정회원, 다음 승급일 등 기본 정보
export interface GymInfo {
  GYM_MIN_ATT_DAYS: number; // 최소 출석일 수
  STUDENT_ACTIVITY_OFF_COUNT: number; // 휴관생 수
  STUDENT_ACTIVITY_ON_COUNT: number; // 정상 수련생 수
  PROM_SCH_YMD: string; // 다음 승급일 (YYYY-MM-DD)
  D_DAY: string; // 디데이 (예: D-9)
}
// 최근 3개월 승급 심사 합격률
export interface PostV1DshbInfoForm_A {
  MONTH: number;
  YEAR: number;
  PASS_OK_COUNT: number;
  PASS_NO_COUNT: number;
  PASS_OK_PERCENT: number; // %
}
// 월별 출석 현황
export interface PostV1DshbInfoForm_B {
  MONTH: number;
  YEAR: string;
  MONTHLY_ATT_COUNT: number;
}
// 수련생 출석률 랭킹
export interface PostV1DshbInfoForm_C {
  ATT_COUNT: number;
  GYM_USER_NAME: string;
  GYM_USER_SEQ: number;
  IDX: number;
  GYM_ID: string;
  G_MASTER_ID: string;
  STUDENT_ID: string;
}
// 품계별 수련생 현황
export interface PostV1DshbInfoForm_D {
  TYPE_NM: string; // 예: "9급", "2단"
  TYPE_GBN: 'GEUB' | 'POOM' | 'DAN'; // 구분
  CNT: number; // 인원 수
  SORT_ORDER: number; // 정렬 우선순위
  TYPE: number; // 품/단/급 값
}
export interface PostV1DshbInfoForm {
  /** 대시보드 기본 정보 [응답] */
  info: GymInfo;
  a: PostV1DshbInfoForm_A[]; // 최근 3개월 승급 심사 합격률
  b: PostV1DshbInfoForm_B[]; // 월별 출석 현황
  c: PostV1DshbInfoForm_C[]; // 수련생 출석률 랭킹
  d: PostV1DshbInfoForm_D[]; // 품계별 수련생 현황
}
