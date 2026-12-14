export interface PostSmsVerificationApiForm {
  phoneNumber: string;
  code: string;
}

export const defaultPostSmsVerificationApiForm: PostSmsVerificationApiForm = {
  phoneNumber: '',
  code: '',
};

export interface PostSmsVerificationCodeApiForm {
  phoneNumber: string;
}

export const defaultPostSmsVerificationCodeApiForm: PostSmsVerificationCodeApiForm =
  {
    phoneNumber: '',
  };
