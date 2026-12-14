import { useQuery } from '@tanstack/react-query';
import { PostV1DshbInfoApiForm } from '../../interface/dashboard';
import { postV1DshbInfoApi } from '../../api/dashboard';

export const usePostV1DshbInfo = (data: PostV1DshbInfoApiForm) => {
  return useQuery({
    queryKey: ['postV1DshbInfo', data],
    queryFn: () => postV1DshbInfoApi(data),
    enabled: !!data?.g_master_id && !!data?.gym_id,
    select: (data) => data?.data?.data ?? [],
  });
};
