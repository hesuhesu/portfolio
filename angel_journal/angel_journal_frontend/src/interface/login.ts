export interface LoginApiForm {
  loginId: string;
  loginPw: string;
}
export const defaultLoginApiForm: LoginApiForm = {
  loginId: '',
  loginPw: '',
};

export interface FindIdApiForm {
  name: string;
  phoneNumber: string;
  phoneCode: string;
  email: string;
  emailCode: string;
}
export const defaultFindIdApiForm: FindIdApiForm = {
  name: '',
  phoneNumber: '',
  phoneCode: '',
  email: '',
  emailCode: '',
};

export interface FindPwApiForm {
  id: string;
  name: string;
  email: string;
  emailCode: string;
  phoneNumber: string;
  phoneCode: string;
}
export const defaultFindPwApiForm: FindPwApiForm = {
  id: '',
  name: '',
  email: '',
  emailCode: '',
  phoneNumber: '',
  phoneCode: '',
};

export interface ResetPwApiForm {
  newPassword: string;
  confirmPassword: string;
}
export const defaultResetPwApiForm: ResetPwApiForm = {
  newPassword: '',
  confirmPassword: '',
};

export interface SignUpApiForm {
  confirmPassword: string;
  name: string;
  email: string;
  phone: string;
  authCode: string;
  schoolName: string;
  schoolType: string;
  postCode: string;
  address: string;
  businessNumber: string;
  detailAddress: string;
}
export const defaultSignUpApiForm: SignUpApiForm = {
  confirmPassword: '',
  name: '',
  email: '',
  phone: '',
  authCode: '',
  schoolName: '',
  schoolType: '',
  postCode: '',
  address: '',
  businessNumber: '',
  detailAddress: '',
};
