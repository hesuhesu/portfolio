import { useQuery } from '@tanstack/react-query';
import { PostV1GymAdmSelectApiForm } from '../../interface/account';
import { postV1GymAdmSelectApi } from '../../api/account';

// POST 요청에도 사용은 가능. 데이터 호출 방식에 따라 유동적으로 적용
export const usePostV1GymAdmSelectAll = (data: PostV1GymAdmSelectApiForm) => {
  return useQuery({
    queryKey: ['postV1GymAdmSelectAll', data?.g_master_id, data?.gym_id],
    queryFn: () => postV1GymAdmSelectApi(data),
    enabled: !!data?.g_master_id && !!data?.gym_id,
    select: (res) => res?.data?.data ?? [],
  });
};
