import { useQuery } from '@tanstack/react-query';
import { postV1PromItemWholeViewApi } from '../../api/stamp_advancement_management';

export const usePostV1PromItemWholeView = ({
  gym_id,
  g_master_id,
}: {
  gym_id: string | null;
  g_master_id: string | null;
}) => {
  return useQuery({
    queryKey: ['postV1PromItemWholeView', gym_id, g_master_id],
    queryFn: () => postV1PromItemWholeViewApi(gym_id, g_master_id),
    enabled: !!g_master_id && !!gym_id,
    select: (data) => data?.data?.data ?? [],
  });
};
