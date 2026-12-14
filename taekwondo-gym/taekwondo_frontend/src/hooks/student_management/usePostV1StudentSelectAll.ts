import { useQuery } from '@tanstack/react-query';
import { PostV1StudentSelectApiForm } from '../../interface/student_management';
import { postV1StudentSelectApi } from '../../api/student_management';

export const usePostV1StudentSelectAll = (data: PostV1StudentSelectApiForm) => {
  return useQuery({
    queryKey: ['postV1StudentSelectAll', data],
    queryFn: () => postV1StudentSelectApi(data),
    enabled: !!data?.g_master_id && !!data?.gym_id,
    select: (data) => data?.data?.data ?? [],
  });
};
