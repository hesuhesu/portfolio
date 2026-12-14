import { useQuery } from '@tanstack/react-query';
import { getEmaStatConfigsApi } from '../../../../api/ema';

export const useGetEmaStatConfigs = () => {
  return useQuery({
    queryKey: ['emaStatConfigs'],
    queryFn: async () => {
      const res = await getEmaStatConfigsApi();
      if (res?.data?.code === '0000') {
        return res.data.result;
      }
      throw new Error(res?.data?.message || '통계 설정 조회 실패');
    },
  });
};
