import { useMutation } from '@tanstack/react-query';
import { PostV1PromSchCreateApiForm } from '../../interface/stamp_advancement_management';
import { postV1PromSchCreateApi } from '../../api/stamp_advancement_management';

export const usePostV1PromSchCreate = () => {
  return useMutation({
    mutationFn: (data: PostV1PromSchCreateApiForm) =>
      postV1PromSchCreateApi(data),
  });
};
