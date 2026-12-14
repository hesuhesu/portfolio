export const defaultSignUpApiForm: SignUpApiForm = {
  loginId: '',
  name: '',
  password: '',
  passwordConfirm: '',
  mobilePhone: '',
  email: '',
  authCode: '',
  role: '2',
  franchiseList: [],
  agreedTermsList: [],
  checkId: false,
  key: null,
  agreedTermsWithSignature: [],
};

export interface SignUpApiForm {
  loginId: string;
  name: string;
  password: string;
  passwordConfirm: string;
  mobilePhone: string;
  email: string;
  authCode: string;
  role: string;
  franchiseList: number[]; // 가맹점 목록
  agreedTermsList: number[]; // 동의한 약관 목록
  checkId: boolean;
  key: string | null;
  agreedTermsWithSignature?: TermsSignatureData[]; // 전자서명 포함 약관 동의
}

export interface TermsSignatureData {
  termsId: number;
  signature: string;
  publicKey: string;
  agreementTextHash: string;
  agreedAt: string;
  userAgent: string;
  ip: string;
}

export interface TermsData {
  termsId: number;
  title: string;
  content: string;
  version: string;
  createdAt: string;
  isMandatory: boolean;
}
