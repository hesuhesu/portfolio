import { useQuery } from '@tanstack/react-query';
import { getExampleApi } from '../api/example';

export const useGetExample = (data: number | null) => {
  return useQuery({
    queryKey: ['getExample', data],
    queryFn: () => getExampleApi(data),
    enabled: !!data,
    select: (data) => data?.data?.result ?? [],
    meta: { showSpinner: false },
  });
};
