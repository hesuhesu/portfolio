import { useQuery } from '@tanstack/react-query';
import { postV1GymAdmSelectApi } from '../../api/stamp_admin_management';

export const usePostV1GymAdmSelect = ({ g_master_id, gym_id } : {g_master_id: string; gym_id: string}) => {
  return useQuery({
    queryKey: ['postV1GymAdmSelect', g_master_id, gym_id],
    queryFn: () => postV1GymAdmSelectApi(g_master_id, gym_id),
    enabled: !!g_master_id && !!gym_id,
    select: (data) => data?.data?.data ?? [],
  });
};
