import { useQuery } from '@tanstack/react-query';
import { PostDrawerNoticeListApiForm } from '../interface';
import { postDrawerNoticeListApi } from '../../../../../api/dashboard/announcement';

export const usePostDrawerNoticeList = (data: PostDrawerNoticeListApiForm) => {
  return useQuery({
    queryKey: ['postDrawerNoticeList', data],
    queryFn: () => postDrawerNoticeListApi(data),
    enabled: !!data?.pageNo,
    select: (data) => data?.data?.result ?? [],
  });
};
