import { useMutation } from '@tanstack/react-query';
import { PostV1GymUpdateApiForm } from '../../interface/stamp_admin_management';
import { postV1GymUpdateApi } from '../../api/stamp_admin_management';

export const usePostV1GymUpdate = () => {
  return useMutation({
    mutationFn: (data: PostV1GymUpdateApiForm) => postV1GymUpdateApi(data),
  });
};
