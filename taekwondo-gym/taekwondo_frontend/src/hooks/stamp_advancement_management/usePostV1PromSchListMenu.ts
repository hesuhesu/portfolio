import { useQuery } from '@tanstack/react-query';
import { postV1PromSchListApi } from '../../api/stamp_advancement_management';

export const usePostV1PromSchListMenu = ({
  gym_id,
  g_master_id,
}: {
  gym_id: string | null;
  g_master_id: string | null;
}) => {
  return useQuery({
    queryKey: ['postV1PromSchListMenu', g_master_id, gym_id],
    queryFn: () => postV1PromSchListApi(gym_id, g_master_id),
    enabled: !!g_master_id && !!gym_id && !sessionStorage.getItem('hasShownLoginAlert') && !sessionStorage.getItem('login'),
    select: (data) => data?.data?.data ?? [],
  });
};
