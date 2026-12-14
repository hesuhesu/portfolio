import { useQuery } from '@tanstack/react-query';
import { getDiaryLogHistoryApi } from '../../api/diary';
import { GetDiaryLogHistoryApiForm } from '../../interface/diary';

export const useGetDiaryLogHistory = (data: GetDiaryLogHistoryApiForm) => {
  return useQuery({
    queryKey: ['getDiaryLogHistory', data],
    queryFn: () => getDiaryLogHistoryApi(data),
    enabled: !!data.patientOid && !!data.target,
    select: (data) => data?.data?.result ?? [],
  });
};
