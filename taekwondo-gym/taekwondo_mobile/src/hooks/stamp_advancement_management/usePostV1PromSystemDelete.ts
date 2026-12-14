import { useMutation } from '@tanstack/react-query';
import { PostV1PromSystemDeleteApiForm } from '../../interface/stamp_advancement_management';
import { postV1PromSystemDeleteApi } from '../../api/stamp_advancement_management';

export const usePostV1PromSystemDelete = () => {
  return useMutation({
    mutationFn: (data: PostV1PromSystemDeleteApiForm) =>
      postV1PromSystemDeleteApi(data),
  });
};
