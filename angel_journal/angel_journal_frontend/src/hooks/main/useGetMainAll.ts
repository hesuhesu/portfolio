import { useQuery } from '@tanstack/react-query';
import { getMainAllApi } from '../../api/main';
import { GetMainAllApiForm } from '../../interface/main';

export const useGetMainAll = (data: GetMainAllApiForm) => {
  return useQuery({
    queryKey: ['getMainAll', data],
    queryFn: () => getMainAllApi(data),
    enabled:
      !!data?.schoolOid &&
      !!data?.diaryOid &&
      !!data?.date &&
      !!data?.schoolSub,
    select: (data) => data?.data?.result ?? [],
  });
};
