import { useMutation } from '@tanstack/react-query';
import { postV1MyUpdatePwdApi } from '../../api/master_management';
import { PostV1MyUpdatePwdApiForm } from '../../interface/master_management';

export const usePostV1MyUpdatePwd = () => {
  return useMutation({
    mutationFn: (data: PostV1MyUpdatePwdApiForm) => postV1MyUpdatePwdApi(data),
    onSuccess: (res, variable) => {
      if (res?.data?.code === '1000') {
        
      }
    },
    onError: () => {},
  });
};
