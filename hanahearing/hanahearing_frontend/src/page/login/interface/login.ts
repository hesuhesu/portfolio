export interface LoginForm {
  loginId: string;
  password: string;
  rememberId: boolean;
}
export const DefaultLoginForm: LoginForm = {
  loginId: '',
  password: '',
  rememberId: false,
};

export interface LoginApiForm {
  loginId: string;
  password: string;
}
