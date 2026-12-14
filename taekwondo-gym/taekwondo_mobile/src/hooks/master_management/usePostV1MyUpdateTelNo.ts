import { useMutation } from '@tanstack/react-query';
import { postV1MyUpdateTelNoApi } from '../../api/master_management';
import { PostV1MyUpdateTelNoApiForm } from '../../interface/master_management';

export const usePostV1MyUpdateTelNo = () => {
  return useMutation({
    mutationFn: (data: PostV1MyUpdateTelNoApiForm) => postV1MyUpdateTelNoApi(data),
    onSuccess: (res, variable) => {
      if (res?.data?.code === '1000') {
        
      }
    },
    onError: () => {},
  });
};
