import { useQuery } from '@tanstack/react-query';
import { postV1PromSystemListApi } from '../../api/stamp_advancement_management';
import { PostV1PromSystemListApiForm } from '../../interface/stamp_advancement_management';

export const usePostV1PromSystemList = (data: PostV1PromSystemListApiForm) => {
  return useQuery({
    queryKey: ['postV1PromSystemList', data],
    queryFn: () => postV1PromSystemListApi(data),
    enabled: !!data?.g_master_id && !!data?.gym_id,
    select: (data) => data?.data?.data ?? [],
  });
};
