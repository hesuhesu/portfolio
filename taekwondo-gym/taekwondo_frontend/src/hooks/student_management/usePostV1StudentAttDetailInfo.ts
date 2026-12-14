import { useQuery } from '@tanstack/react-query';
import { PostV1StudentAttDetailInfoApiForm } from '../../interface/student_management';
import { postV1StudentAttDetailInfoApi } from '../../api/student_management';

export const usePostV1StudentAttDetailInfo = (data: PostV1StudentAttDetailInfoApiForm) => {
  return useQuery({
    queryKey: ['postV1StudentAttDetailInfo', data],
    queryFn: () => postV1StudentAttDetailInfoApi(data),
    enabled: !!data?.g_master_id && !!data?.gym_id,
    select: (data) => data?.data?.data ?? [],
  });
};
