import { useQuery } from '@tanstack/react-query';
import {  getV1GymPdfTemplateApi } from '../../api/stamp_admin_management';

export const useGetV1GymPdfTemplate = (
  gym_id: string | null,
) => {
  return useQuery({
    queryKey: ['getV1GymPdfTemplate', gym_id],
    queryFn: () => getV1GymPdfTemplateApi(gym_id),
    enabled: gym_id !== null && gym_id !== undefined,
  });
};
