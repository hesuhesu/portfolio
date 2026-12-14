import { useQuery } from '@tanstack/react-query';
import { getEmaQuestionListApi } from '../../../../api/ema';
import { GetEmaQuestionListForm } from '../interface';

export const useGetEmaQuestionList = (searchParams: GetEmaQuestionListForm) => {
  return useQuery({
    queryKey: ['emaQuestionList', searchParams],
    queryFn: async () => {
      const res = await getEmaQuestionListApi(searchParams);
      if (res?.data?.code === '0000') {
        return res.data.result;
      }
      throw new Error(res?.data?.message || '질문 목록 조회 실패');
    },
  });
};
