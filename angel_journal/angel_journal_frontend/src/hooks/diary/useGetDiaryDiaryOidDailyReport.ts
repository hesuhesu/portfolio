import { useQuery } from '@tanstack/react-query';
import { getDiaryDiaryOidDailyReportApi } from '../../api/diary';
import { GetDiaryDiaryOidDailyReportApiForm } from '../../interface/diary';

export const useGetDiaryDiaryOidDailyReport = (
  data: GetDiaryDiaryOidDailyReportApiForm,
  key: string,
) => {
  return useQuery({
    queryKey: ['getDiaryDiaryOidDailyReport', data],
    queryFn: () => getDiaryDiaryOidDailyReportApi(data),
    enabled:
      !!data?.schoolOid &&
      !!data?.diaryOid &&
      !!data?.date &&
      key === '일일집계',
    select: (data) => data?.data?.result ?? [],
  });
};
