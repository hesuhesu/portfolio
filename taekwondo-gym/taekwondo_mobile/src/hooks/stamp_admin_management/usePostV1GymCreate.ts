import { useMutation } from '@tanstack/react-query';
import { PostV1GymCreateApiForm } from '../../interface/stamp_admin_management';
import { postV1GymCreateApi } from '../../api/stamp_admin_management';

export const usePostV1GymCreate = () => {
  return useMutation({
    mutationFn: (data: PostV1GymCreateApiForm) => postV1GymCreateApi(data),
  });
};
