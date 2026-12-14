import { useQuery } from '@tanstack/react-query';
import { getAdminMedicalSurveyApi } from '../../api/admin-medical-survey';

export const useGetAdminMedicalSurvey = (
  schoolOid: number | null,
  questionnaire: number | null,
) => {
  return useQuery({
    queryKey: ['getAdminMedicalSurvey', schoolOid],
    queryFn: () => getAdminMedicalSurveyApi(schoolOid),
    enabled: !!schoolOid && !!questionnaire,
    select: (data) => data?.data?.result ?? [],
    meta: { showSpinner: false },
  });
};
