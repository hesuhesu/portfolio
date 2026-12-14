import { useQuery } from '@tanstack/react-query';
import { getSymptomApi } from '../../api/symptom';

export const useGetSymptom = ({
  schoolOid,
  symptomCategoryCode,
}: {
  schoolOid: number | null;
  symptomCategoryCode: string;
}) => {
  return useQuery({
    queryKey: ['getSymptom', schoolOid, symptomCategoryCode],
    queryFn: () =>
      getSymptomApi({
        schoolOid: schoolOid,
        symptomCategoryCode: symptomCategoryCode,
      }),
    enabled: !!schoolOid && !!symptomCategoryCode,
    select: (data) => data?.data?.result ?? [],
    meta: { showSpinner: false },
  });
};
