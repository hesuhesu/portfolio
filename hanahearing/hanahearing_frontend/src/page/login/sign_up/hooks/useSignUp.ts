import { useMutation } from '@tanstack/react-query';
import { signUpApi } from '../../../../api/login/SignUp';
import { SignUpApiForm } from '../../interface/sign_up';

export const useSignUp = () => {
  return useMutation({
    mutationFn: (data: SignUpApiForm) => signUpApi(data),
  });
};
