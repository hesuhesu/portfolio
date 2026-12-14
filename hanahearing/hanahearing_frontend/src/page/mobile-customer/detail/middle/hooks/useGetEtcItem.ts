import { useQuery } from '@tanstack/react-query';
import { getEtcApi } from '../../../../../api/inventory/inventory';

export const useGetEtcItem = (etcType: 'T' | 'Z') => {
  return useQuery({
    queryKey: ['etcItem', etcType],
    queryFn: async () => {
      const res = await getEtcApi(etcType);

      if (res?.data?.code === '0000') {
        return res.data.result;
      }

      throw new Error(res?.data?.message || '기타품목 조회 실패');
    },
    enabled: false, // 버튼 클릭 시에만 실행
  });
};
