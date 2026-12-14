import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getCommunityQnaListApi } from '../../api/community';
import { GetCommunityQnaListApiForm } from '../../interface/community';

export const useGetCommunityQnaList = (data: GetCommunityQnaListApiForm) => {
  return useQuery({
    queryKey: ['getCommunityQnaList', data],
    queryFn: () => getCommunityQnaListApi(data),
    enabled: !!data?.searchType,
    // 페이지 이동 시 이전 데이터/페이지 버튼 유지
    placeholderData: keepPreviousData,
    select: (data) => data?.data?.result,
  });
};
