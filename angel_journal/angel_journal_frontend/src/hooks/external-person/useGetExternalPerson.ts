import { useQuery } from '@tanstack/react-query';
import { getExternalPersonApi } from '../../api/external-person';
import { GetExternalPersonApiForm } from '../../interface/external-person';

export const useGetExternalPerson = (data: GetExternalPersonApiForm) => {
  return useQuery({
    queryKey: ['getExternalPerson', data],
    enabled: !!data?.schoolOid && !!data?.schoolSub,
    queryFn: async () => {
      const res = await getExternalPersonApi(data);
      return res?.data?.result ?? [];
    },
    staleTime: 30 * 1000,
    gcTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: 1,
    meta: { showSpinner: false },
  });
};
