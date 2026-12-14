import { useQuery } from '@tanstack/react-query';
import { postV1GymServiceInfoApi } from '../../api/stamp_subscribe_service_register';

export const usePostV1GymServiceInfo = ({
  gym_id,
  g_master_id,
}: {
  gym_id: string | null;
  g_master_id: string | null;
}) => {
  return useQuery({
    queryKey: ['postV1GymServiceInfo', gym_id, g_master_id],
    queryFn: () => postV1GymServiceInfoApi(gym_id, g_master_id),
    enabled: !!gym_id && !!g_master_id,
    select: (res) => res?.data?.data ?? [],
  });
};
