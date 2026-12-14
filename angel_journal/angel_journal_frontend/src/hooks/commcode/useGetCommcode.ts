import { useQuery } from '@tanstack/react-query';
import { getCommcodeApi } from '../../api/commcode';

export const useGetCommcode = (category: string | null) => {
  return useQuery({
    queryKey: ['getCommcode', category],
    queryFn: () => getCommcodeApi(category),
    // enabled: !!,
    select: (data) => data?.data?.result ?? [],
  });
};
