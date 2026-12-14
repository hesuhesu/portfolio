import { useQuery } from '@tanstack/react-query';
import { postV1GymSelectApi } from '../../api/stamp_admin_management';

export const usePostV1GymSelect = ({
  g_master_id,
  gym_id,
}: {
  g_master_id: string | null;
  gym_id: string | null;
}) => {
  return useQuery({
    queryKey: ['postV1GymSelect', g_master_id, gym_id],
    queryFn: () => postV1GymSelectApi(g_master_id, gym_id),
    enabled: !!g_master_id && !!gym_id,
    select: (data) => data?.data ?? [],
  });
};
