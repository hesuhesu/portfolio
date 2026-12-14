import { useQuery } from '@tanstack/react-query';
import { postV1PromItemListApi } from '../../api/stamp_advancement_management';

export const usePostV1PromItemList = ({
  gym_id,
  g_master_id,
}: {
  gym_id: string | null;
  g_master_id: string | null;
}) => {
  return useQuery({
    queryKey: ['postV1PromItemList', gym_id, g_master_id],
    queryFn: () => postV1PromItemListApi(gym_id, g_master_id),
    enabled: !!g_master_id && !!gym_id,
    select: (data) => data?.data?.data ?? [],
  });
};
