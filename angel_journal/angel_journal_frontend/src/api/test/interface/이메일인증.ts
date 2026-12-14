export interface PostEmailVerificationApiForm {
  email: string;
  code: string;
}

export const defaultPostEmailVerificationApiForm: PostEmailVerificationApiForm =
  {
    email: '',
    code: '',
  };

export interface PostEmailVerificationCodeApiForm {
  email: string;
}

export const defaultPostEmailVerificationCodeApiForm: PostEmailVerificationCodeApiForm =
  {
    email: '',
  };
