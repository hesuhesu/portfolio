export interface GetV1CommonNationCodeForm {
  ISO_NM_KR: string; // 국가 이름 (한글)
  ISO_NM: string; // 국가 이름 (영문)
  ISO_ALPHA_2: string; // 2자리 ISO 코드
  ISO_NUMERIC: string; // 숫자 ISO 코드
  ISO_ALPHA_3: string; // 3자리 ISO 코드
  CTNT_NM: string; // 대륙 이름 (영문)
  CTNT_NM_KR: string; // 대륙 이름 (한글)
}

export interface PostV1CommonSendKakaoApiForm {
  kakao_se: string; // 카카오톡 메시지 유형
  kakao_to: string; // 수신자 전화번호
  gym_user_invite_code: string; // 초대 코드
  sub_manager_id?: string; // 서브 매니저 ID
  sub_manager_pw?: string; // 서브 매니저 비밀번호
}