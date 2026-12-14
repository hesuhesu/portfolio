import { useQuery } from '@tanstack/react-query';
import { testApi } from '../api';

// POST 요청에도 사용은 가능. 데이터 호출 방식에 따라 유동적으로 적용
export const useGet = (data: any) => {
  return useQuery({
    queryKey: ['test', data],
    queryFn: () => testApi(data),
    enabled: !!data?.g_master_id && !!data?.gym_id,
    select: (res) => res?.data?.data ?? [],
  });
};
