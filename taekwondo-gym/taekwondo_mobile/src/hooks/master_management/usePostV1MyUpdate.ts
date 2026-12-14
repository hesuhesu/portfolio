import { useMutation } from '@tanstack/react-query';
import { postV1AuthResetPwdApi, postV1MyUpdateApi } from '../../api/master_management';
import { PostV1MyUpdateApiForm } from '../../interface/master_management';

export const usePostV1MyUpdate = () => {
  return useMutation({
    mutationFn: (data: PostV1MyUpdateApiForm) => postV1MyUpdateApi(data),
    onSuccess: (res, variable) => {
      if (res?.data?.code === '1000') {
        
      }
    },
    onError: () => {},
  });
};
