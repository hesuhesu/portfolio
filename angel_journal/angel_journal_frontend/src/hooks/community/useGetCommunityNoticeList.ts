import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getCommunityNoticeListApi } from '../../api/community';
import { GetCommunityNoticeListApiForm } from '../../interface/community';

export const useGetCommunityNoticeList = (
  data: GetCommunityNoticeListApiForm,
) => {
  return useQuery({
    queryKey: ['getCommunityNoticeList', data],
    queryFn: () => getCommunityNoticeListApi(data),
    enabled: !!data?.searchType,
    // 페이지 이동 시 이전 데이터/페이지 버튼 유지
    placeholderData: keepPreviousData,
    select: (data) => data?.data?.result,
  });
};
