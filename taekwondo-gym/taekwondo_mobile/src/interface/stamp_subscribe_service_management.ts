export interface PostV1GymServiceInfoForm {
  GYM_ID: string;
  G_MASTER_ID: string;
  GYM_NAME: string;
  GYM_TEL_NO: string;
  SRVC_SEQ: number;
  SRVC_STUDENT_CNT: number; // 허용 수련생수
  SRVC_BDG_CNT: number; // 허용 배지 발급수
  SRVC_APPLY_YMD: string; // 서비스 신청일 (YYYY-MM-DD)
  SRVC_START_YMD: string; // 서비스 시작일
  SRVC_END_YMD: string; // 서비스 종료일
  USE_STUDENT_A_CNT: number; // 등록된 수련생
  USE_STUDENT_B_CNT: number; // 등록된 휴관생
  USE_BDG_CNT: number; // 발급된 배지 수
  GYM_SRVC_STTS: 'A' | 'B' | 'C' | 'D'; // 도장 서비스 상태
  SRVC_TYPE: 'A' | 'B'; // 서비스 타입: A(무료), B(유료)
  SRVC_STTS: 'Y' | 'N' | 'R'; // 승인 상태: Y(승인), N(미승인), R(거절)
}
