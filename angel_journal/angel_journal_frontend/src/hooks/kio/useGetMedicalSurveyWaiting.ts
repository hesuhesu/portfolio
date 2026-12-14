import { useQuery } from '@tanstack/react-query';
import { getMedicalSurveyWaitingApi } from '../../api/kio-api';
import { GetMedicalSurveyWaitingApiForm } from '../../interface/medical-survey';

const KIO_WAITING_POLL_MS = 5000;

export const useGetMedicalSurveyWaiting = (
  data: GetMedicalSurveyWaitingApiForm,
) => {
  return useQuery({
    queryKey: ['getMedicalSurveyWaiting', data],
    queryFn: () => getMedicalSurveyWaitingApi(data),
    enabled: !!data?.date && !!data?.schoolOid && !!data?.state,
    select: (data) => data?.data?.result ?? [],
    // 403 등 실패 시에는 폴링 중단, 성공 상태에서만 5초 간격 재조회
    refetchInterval: (query) =>
      query.state.status === 'success' ? KIO_WAITING_POLL_MS : false,
    refetchIntervalInBackground: true,
    // 401·403 은 재시도하지 않음 (인터셉터에서 로그인 유도)
    retry: (failureCount, error: unknown) => {
      const status = (error as { response?: { status?: number } })?.response
        ?.status;
      if (status === 401 || status === 403) {
        return false;
      }
      return failureCount < 3;
    },
    meta: { showSpinner: false },
  });
};
