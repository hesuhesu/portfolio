import { useQuery } from '@tanstack/react-query';
import { getDiaryLogHistoryOrderNo } from '../../api/diary';
import { GetDiaryLogHistoryOrderNoApiForm } from '../../interface/diary';

export const useGetDiaryLogHistoryOrderNo = (
  data: GetDiaryLogHistoryOrderNoApiForm,
  isHover: boolean,
) => {
  return useQuery({
    queryKey: ['getDiaryLogHistoryOrderNo', data?.diaryOid, data?.diaryLogOid],
    queryFn: () => getDiaryLogHistoryOrderNo(data),
    enabled: !!data?.diaryOid && !!data?.diaryOid && isHover,
    select: (data) => data?.data?.result ?? null,
    gcTime: 1000 * 10,
    staleTime: 1000 * 20,
    meta: { showSpinner: false },
  });
};
