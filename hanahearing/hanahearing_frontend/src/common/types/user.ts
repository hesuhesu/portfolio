export interface PostUserMyInfoApiForm {
  userId: number;
  name: string;
  mobilePhone: string;
  email: string;
}

/** 로그인 상태 본인 비밀번호 변경 API 요청 */
export interface PostChangeMyPasswordApiForm {
  currentPassword: string;
  newPassword: string;
}
