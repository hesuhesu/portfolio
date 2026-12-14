import { useQuery } from '@tanstack/react-query';
import { getSymptomAllApi } from '../../api/symptom';

export const useGetSymptomAll = (
  schoolOid: number | null,
  showSpinner: boolean,
) => {
  return useQuery({
    queryKey: ['getSymptomAll', schoolOid],
    queryFn: () => getSymptomAllApi(schoolOid),
    enabled: !!schoolOid,
    select: (data) => data?.data?.result ?? [],
    meta: { showSpinner },
  });
};
