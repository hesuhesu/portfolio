import { useQuery } from '@tanstack/react-query';
import { getDiaryLogStatusApi } from '../../api/diary';
import { GetDiaryLogStatusApiForm } from '../../interface/diary';

export const useGetDiaryLogStatus = (data: GetDiaryLogStatusApiForm) => {
  return useQuery({
    queryKey: ['getDiaryLogStatus', data],
    queryFn: () => getDiaryLogStatusApi(data),
    enabled:
      !!data?.schoolOid &&
      !!data?.hasStudent &&
      !!data?.hasWorker &&
      !!data?.hasToCare &&
      !!data?.hasSpecial,
    select: (data) => data?.data?.result ?? [],
  });
};
