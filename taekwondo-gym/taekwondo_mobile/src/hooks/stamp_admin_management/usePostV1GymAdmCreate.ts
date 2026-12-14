import { useMutation } from '@tanstack/react-query';
import { PostV1GymAdmCreateApiForm } from '../../interface/stamp_admin_management';
import { postV1GymAdmCreateApi } from '../../api/stamp_admin_management';

export const usePostV1GymAdmCreate = () => {
  return useMutation({
    mutationFn: (data: PostV1GymAdmCreateApiForm) => postV1GymAdmCreateApi(data),
  });
};
