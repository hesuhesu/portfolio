import { useQuery } from '@tanstack/react-query';
import { getQnAIdApi } from '../../../../api/board/qna';

export const useGetQnAId = (inquiryId: number) => {
  return useQuery({
    queryKey: ['getQnAId', inquiryId],
    queryFn: () => getQnAIdApi(inquiryId),
    enabled: !!inquiryId,
    select: (data) => data?.data?.result ?? [],
  });
};
