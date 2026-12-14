import { useQuery } from '@tanstack/react-query';
import { getEmaQuestionItemListApi } from '../../../../api/ema';

export const useGetEmaQuestionItemList = (
  questionId: number | null,
  params: { pageNo: number; limit: number },
) => {
  return useQuery({
    queryKey: ['emaQuestionItemList', questionId, params],
    queryFn: async () => {
      const res = await getEmaQuestionItemListApi(questionId!, params);
      if (res?.data?.code === '0000') {
        return res.data.result;
      }
      throw new Error(res?.data?.message || '문항 목록 조회 실패');
    },
    enabled: !!questionId,
  });
};
