import { useQuery } from '@tanstack/react-query';
import { PostV1StudentAttSelectApiForm } from '../../interface/student_management';
import { postV1StudentAttSelectApi } from '../../api/student_management';

// POST 요청에도 사용은 가능. 데이터 호출 방식에 따라 유동적으로 적용
export const useGet = (data: PostV1StudentAttSelectApiForm) => {
  return useQuery({
    queryKey: ['test', data],
    queryFn: () => postV1StudentAttSelectApi(data),
    enabled: !!data?.g_master_id && !!data?.gym_id,
    select: (res) => res?.data?.data ?? [],
  });
};
