import { useQuery } from '@tanstack/react-query';
import { getV1GymGymInfoImageViewApi } from '../../api/stamp_admin_management';
import { GetV1GymGymInfoImageViewApiForm } from '../../interface/stamp_admin_management';

export const useGetV1GymGymInfoImageViewSign = (
  data: GetV1GymGymInfoImageViewApiForm,
) => {
  return useQuery({
    queryKey: ['getV1GymGymInfoImageViewSign', data],
    queryFn: () => getV1GymGymInfoImageViewApi(data),
    enabled: !!data.g_master_id && !!data.gym_id,
  });
};
