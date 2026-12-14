import { useMutation } from '@tanstack/react-query';
import { PostV1PromSchMinAttDaysApiForm } from '../../interface/stamp_advancement_management';
import { postV1PromSchMinAttDaysApi } from '../../api/stamp_advancement_management';

export const usePostV1PromSchMinAttDays = () => {
  return useMutation({
    mutationFn: (data: PostV1PromSchMinAttDaysApiForm) =>
      postV1PromSchMinAttDaysApi(data),
  });
};
