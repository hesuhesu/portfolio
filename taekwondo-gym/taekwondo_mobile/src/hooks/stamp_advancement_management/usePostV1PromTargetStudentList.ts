import { useQuery } from '@tanstack/react-query';
import { postV1PromTargetStudentListApi } from '../../api/stamp_advancement_management';
import { PostV1PromTargetStudentListApiForm } from '../../interface/stamp_advancement_management';

export const usePostV1PromTargetStudentList = (
  data: PostV1PromTargetStudentListApiForm,
) => {
  return useQuery({
    queryKey: ['postV1PromTargetStudentList', data],
    queryFn: () => postV1PromTargetStudentListApi(data),
    enabled: !!data?.g_master_id && !!data?.gym_id,
    select: (data) => data?.data?.data ?? [],
  });
};
