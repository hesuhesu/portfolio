import { useQuery } from '@tanstack/react-query';
import { getCommunityNoticePopupApi } from '../../api/community';

export const useGetCommunityNoticePopup = () => {
  return useQuery({
    queryKey: ['getCommunityNoticePopup'],
    queryFn: () => getCommunityNoticePopupApi(),
    select: (res) => res?.data?.result ?? [],
  });
};

