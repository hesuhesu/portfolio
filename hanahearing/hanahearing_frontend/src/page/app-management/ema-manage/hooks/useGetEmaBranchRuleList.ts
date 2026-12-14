import { useQuery } from '@tanstack/react-query';
import { getEmaBranchRuleListApi } from '../../../../api/ema';

export const useGetEmaBranchRuleList = (questionId: number | null) => {
  return useQuery({
    queryKey: ['emaBranchRuleList', questionId],
    queryFn: async () => {
      const res = await getEmaBranchRuleListApi(questionId!);
      if (res?.data?.code === '0000') {
        return res.data
          .result as import('../interface').EmaBranchRuleResponse[];
      }
      throw new Error(res?.data?.message || '분기 규칙 목록 조회 실패');
    },
    enabled: !!questionId,
  });
};
