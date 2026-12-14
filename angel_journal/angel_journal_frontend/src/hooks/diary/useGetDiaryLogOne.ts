import { useQuery } from '@tanstack/react-query';
import { getDiaryLogApi } from '../../api/diary';
import { GetDiaryLogApiForm } from '../../interface/diary';

export const useGetDiaryLogOne = (data: GetDiaryLogApiForm) => {
  return useQuery({
    queryKey: [
      'getDiaryLogOne',
      data?.diaryOid,
      data?.schoolSub,
      data?.orderby,
      data?.diaryLogOid,
    ],
    queryFn: () => getDiaryLogApi(data),
    enabled:
      !!data?.diaryOid &&
      !!data?.schoolSub &&
      !!data?.orderby &&
      !!data?.diaryLogOid,
    select: (data) => data?.data?.result ?? [],
  });
};
