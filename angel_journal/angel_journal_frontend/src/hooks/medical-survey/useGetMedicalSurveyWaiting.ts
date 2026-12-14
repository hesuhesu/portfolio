import { useQuery } from '@tanstack/react-query';
import { getMedicalSurveyWaitingApi } from '../../api/medical-survey';
import { GetMedicalSurveyWaitingApiForm } from '../../interface/medical-survey';

export const useGetMedicalSurveyWaiting = (
  data: GetMedicalSurveyWaitingApiForm,
) => {
  return useQuery({
    queryKey: ['getMedicalSurveyWaiting', data],
    queryFn: () => getMedicalSurveyWaitingApi(data),
    enabled:
      !!data?.date && !!data?.schoolOid && !!data?.state && !!data?.schoolSub,
    select: (data) => data?.data?.result ?? [],
    // refetchInterval: 30000, // 30초 간격으로 재호출
    // refetchIntervalInBackground: true, // ✅ 화면이 포커스를 잃어도 계속 폴링 (선택)
    meta: { showSpinner: false },
  });
};
