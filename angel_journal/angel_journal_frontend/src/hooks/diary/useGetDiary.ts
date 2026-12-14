import { useQuery } from '@tanstack/react-query';
import { getDiaryApi } from '../../api/diary';
import { GetDiaryApiForm } from '../../interface/diary';

export const useGetDiary = (data: GetDiaryApiForm) => {
  return useQuery({
    queryKey: ['getDiary', data],
    queryFn: () => getDiaryApi(data),
    enabled: !!data?.date && !!data?.schoolOid && !!data?.schoolSub,
    select: (data) => data?.data?.result ?? [],
  });
};
