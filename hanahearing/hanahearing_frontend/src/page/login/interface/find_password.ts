export interface FindPasswordForm {
  id: string;
  name: string;
  email: string;
  key: string;
  authNumber: string | null;
  authState: boolean;
}

export const defaultFindPasswordForm: FindPasswordForm = {
  id: '',
  name: '',
  email: '',
  key: '',
  authNumber: null,
  authState: false,
};

export interface AuthCodeUpdateApiForm {
  loginId: string;
  email: string;
  key: string;
  password: string;
  passwordConfirm: string;
}
export interface AuthCodeUpdateForm extends AuthCodeUpdateApiForm {
  passwordConfirm: string; // UI에서만 쓰는 필드
}

export const defaultAuthCodeUpdateForm: AuthCodeUpdateForm = {
  loginId: '',
  email: '',
  key: '',
  password: '',
  passwordConfirm: '',
};

export interface GetUserValidateUserInfoApiForm {
  loginId: string;
  email: string;
  name: string;
}
export const defaultGetUserValidateUserInfoApiForm: GetUserValidateUserInfoApiForm =
  {
    loginId: '',
    email: '',
    name: '',
  };
