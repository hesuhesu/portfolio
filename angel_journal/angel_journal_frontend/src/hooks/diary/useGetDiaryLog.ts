import { useQuery } from '@tanstack/react-query';
import { getDiaryLogApi } from '../../api/diary';
import { GetDiaryLogApiForm } from '../../interface/diary';

export const useGetDiaryLog = (data: GetDiaryLogApiForm) => {
  return useQuery({
    queryKey: ['getDiaryLog', data?.diaryOid, data?.schoolSub, data?.orderby],
    queryFn: () => getDiaryLogApi(data),
    enabled: !!data?.diaryOid && !!data?.schoolSub && !!data?.orderby,
    select: (data) => data?.data?.result ?? [],
  });
};
