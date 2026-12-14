import { useMutation } from '@tanstack/react-query';
import { PostV1GymAdmUpdateApiForm } from '../../interface/stamp_admin_management';
import { postV1GymAdmUpdateApi } from '../../api/stamp_admin_management';

export const usePostV1GymAdmUpdate = () => {
  return useMutation({
    mutationFn: (data: PostV1GymAdmUpdateApiForm) => postV1GymAdmUpdateApi(data),
  });
};
