import { useMutation } from '@tanstack/react-query';
import { postV1AuthResetPwdApi } from '../../api/master_management';
import { PostV1AuthResetPwdApiForm } from '../../interface/master_management';

export const usePostV1AuthResetPwd = () => {
  return useMutation({
    mutationFn: (data: PostV1AuthResetPwdApiForm) =>
      postV1AuthResetPwdApi(data),
  });
};
