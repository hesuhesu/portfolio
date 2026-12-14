import { useQuery } from '@tanstack/react-query';
import { getCommcodeApi } from '../../api/kio-api';

export const useGetCommcode = (category: string | null) => {
  return useQuery({
    queryKey: ['getCommcode', category],
    queryFn: () => getCommcodeApi(category),
    // enabled: !!,
    select: (data) => data?.data?.result ?? [],
  });
};
