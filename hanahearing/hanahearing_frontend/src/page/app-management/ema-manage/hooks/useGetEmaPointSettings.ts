import { useQuery } from '@tanstack/react-query';
import { getEmaPointSettingsApi } from '../../../../api/ema';

export const useGetEmaPointSettings = () => {
  return useQuery({
    queryKey: ['emaPointSettings'],
    queryFn: async () => {
      const res = await getEmaPointSettingsApi();
      if (res?.data?.code === '0000') {
        return res.data.result;
      }
      throw new Error(res?.data?.message || '적립금 관리 목록 조회 실패');
    },
  });
};
