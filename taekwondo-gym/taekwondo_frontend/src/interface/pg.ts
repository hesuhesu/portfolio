export interface PostV1GymPgPaymentReqForm {
    /** 마스터 PG 결제 요청을 위한 정보 요청 API [응답] */
     EDI_DATE: string; // 예: "20250728154805" (YYYYMMDDHHmmss)
  ENC_DATA: string;
  GOODS_VAT: number; // 부가세
  GYM_ID: string;
  ORD_NO: string;
  ORD_EMAIL: string;
  PAY_METHOD1: 'CARD' | string; // 카드 외 다른 방식 있을 경우 string
  ORD_NM: string;
  SRVC_APPLY_YMD: string; // ISO 날짜 (예: 2025-07-28T06:48:09.000+00:00)
  SRVC_TYPE: 'A' | 'B' | string; // 서비스 유형
  GOODS_AMT: number; // 총 결제 금액
  ORD_TEL: string; // 전화번호
  GOODS_NM: string; // 상품 이름
  PAYMENT_STTS: 'A' | 'C' | 'F' | string; // 결제 상태: A(성공), C(취소), F(실패) 등
  TRX_CD: string;
  SRVC_BDG_CNT: number; // 배정 횟수
  SRVC_END_YMD: string; // 예: "2025-08-28"
  MID: string; // 가맹점 ID
  SRVC_START_YMD: string; // 예: "2025-07-28"
  MODEL: 'WEB' | 'APP' | string;
  SRVC_STTS: 'Y' | 'N' | string;
  GOODS_SPL_AMT: number; // 공급가
  AGENT_REFERRER: string; // 대리점 추천인 (빈 문자열 가능)
  RETURN_URL: string; // 결제 결과 리턴 URL
  SRVC_STUDENT_CNT: number; // 수강생 수
  G_MASTER_ID: string;
}

export interface PostV1GymPgPaymentResApiForm {
    /** 마스터 PG 결제 요청 후 승인 API [요청] */
    gym_id: string | null | undefined; // undefined 허용
    g_master_id: string;
    tid: string;
    resultCd: string;
    resultMsg?: string;
    payMethod: string;
    ordNo: string;
    amt: string;
    mbsReserved?: string;
    ediDate: string;
    encData: string;
}