// 사용자 등록 [요청]
export interface PostAuthSignUpApiForm {
  bang1004MemberOid: number | null;
  businessNumber?: string;
  schoolOid: number | null;
  schoolName: string;
  zip: string;
  addr1: string;
  addr2: string;
  roomTel: string;
  type: string;
  subList: string[];
  schoolSubList: string[];
  bang1004Id: string;
  bang1004Pw: string;
  privacyAgreeYn: string;
}
export const defaultPostAuthSignUpApiForm: PostAuthSignUpApiForm = {
  bang1004MemberOid: null,
  // businessNumber: '',
  schoolOid: null,
  schoolName: '',
  zip: '',
  addr1: '',
  addr2: '',
  roomTel: '',
  type: '',
  subList: [],
  schoolSubList: [],
  bang1004Id: '',
  bang1004Pw: '',
  privacyAgreeYn: 'N',
};

// 로그인 [응답]
export interface PostAuthSignInForm {
  oid: number;
  bang1004MemberOid: number;
  name: string;
  schoolInfo: SchoolInfoForm;
  accessToken: string;
  refreshToken: string;
}
interface SchoolInfoForm {
  oid: number;
  schoolName: string;
  type: string;
  schoolSub: string;
  businessNum?: string;
  zip: string;
  addr1: string;
  addr2: string;
  registDt: string;
  updateDt: string;
  memo1Name: string;
  memo2Name: string;
  memo3Name: string;
  memo4Name: string;
  region01: string;
  region02: string;
  paidYn: string;
  caution: string;
}

// 로그인 ID 중복 체크 [응답]
export interface PostAuthIdCheckForm {
  isDuplicate: boolean;
  memberId: string;
}

// 휴대전화로 비밀번호 찾기 [요청]
export interface PostAuthFindPwPhoneApiForm {
  id: string;
  name: string;
  phoneNumber: string;
  phoneCode: string;
}
export const defaultPostAuthFindPwPhoneApiForm: PostAuthFindPwPhoneApiForm = {
  id: '',
  name: '',
  phoneNumber: '',
  phoneCode: '',
};

// 이메일 주소로 비밀번호 찾기 [요청]
export interface PostAuthFindPwEmailApiForm {
  id: string;
  name: string;
  email: string;
  emailCode: string;
}
export const defaultPostAuthFindPwEmailApiForm: PostAuthFindPwEmailApiForm = {
  id: '',
  name: '',
  email: '',
  emailCode: '',
};

// 휴대전화로 아이디 찾기 [요청]
export interface PostAuthFindIdPhoneApiForm {
  name: string;
  phoneNumber: string;
  phoneCode: string;
}
export const defaultPostAuthFindIdPhoneApiForm: PostAuthFindIdPhoneApiForm = {
  name: '',
  phoneNumber: '',
  phoneCode: '',
};

// 이메일 주소로 아이디 찾기 [요청]
export interface PostAuthFindIdEmailApiForm {
  name: string;
  email: string;
  emailCode: string;
}
export const defaultPostAuthFindIdEmailApiForm: PostAuthFindIdEmailApiForm = {
  name: '',
  email: '',
  emailCode: '',
};

// 천사방 계정 인증 [응답]
export interface PostAuth1004bangCheckForm {
  bang1004MemberOid: number;
  memberId: string;
}

// 비밀번호 변경 [요청]
export interface PutAuthPwApiForm {
  password: string;
  password2: string;
  token: string;
}

// 기존 천사일지 계정 확인 [요청]
export interface PostAuthOriginCheckApiForm {
  id: string;
  password: string;
  schoolOid: number | null;
}
