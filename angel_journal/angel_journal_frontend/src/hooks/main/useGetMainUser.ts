import { useQuery } from '@tanstack/react-query';
import { getMainUserApi } from '../../api/main';
import { GetMainUserApiForm } from '../../interface/main';

export const useGetMainUser = (data: GetMainUserApiForm) => {
  return useQuery({
    queryKey: ['getMainUser', data],
    queryFn: () => getMainUserApi(data),
    enabled: !!data?.schoolOid && !!data?.name && !!data?.year,
    select: (data) => data?.data?.result ?? [],
  });
};
