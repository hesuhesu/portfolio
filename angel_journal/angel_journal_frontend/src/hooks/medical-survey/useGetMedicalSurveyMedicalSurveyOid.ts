import { useQuery } from '@tanstack/react-query';
import { getMedicalSurveyMedicalSurveyOidApi } from '../../api/medical-survey';

export const useGetMedicalSurveyMedicalSurveyOid = (
  medicalSurveyOid: number | null,
) => {
  return useQuery({
    queryKey: ['getMedicalSurveyMedicalSurveyOid', medicalSurveyOid],
    queryFn: () => getMedicalSurveyMedicalSurveyOidApi(medicalSurveyOid),
    enabled: !!medicalSurveyOid,
    select: (data) => data?.data?.result ?? [],
    meta: { showSpinner: false },
  });
};
