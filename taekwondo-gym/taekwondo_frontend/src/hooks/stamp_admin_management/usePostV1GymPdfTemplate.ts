import { useMutation } from '@tanstack/react-query';
import { postV1GymPdfTemplateApi } from '../../api/stamp_admin_management';

export const usePostV1GymPdfTemplate = () => {
  return useMutation({
    mutationFn: ({ g_master_id, gym_id} : {g_master_id: string; gym_id: string}) => postV1GymPdfTemplateApi(g_master_id, gym_id),
  });
};
