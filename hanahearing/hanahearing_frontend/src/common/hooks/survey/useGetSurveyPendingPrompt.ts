import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { getSurveyApi } from '../../../api/board/survey';
import type {
  GetSurveyForm,
  SurveySummary,
} from '../../../page/board/survey/interface';

const PENDING_SURVEY_PARAMS = {
  keyword: '',
  fromDate: dayjs().subtract(1, 'year').format('YYYY-MM-DD'),
  toDate: dayjs().add(1, 'year').format('YYYY-MM-DD'),
  limit: 100,
  pageNo: 1,
  inProgressFlag: true,
} as const;

function filterPendingInProgress(
  list: SurveySummary[] | undefined,
): SurveySummary[] {
  return (list ?? []).filter(
    (s) => s.answeredYn === '미참여' && s.status === 1,
  );
}

/** 제출 직후 등에서 동일 필터로 미참여 목록만 재조회할 때 사용 */
export async function fetchSurveyPendingPromptList(
  userId: number,
): Promise<SurveySummary[]> {
  const res = await getSurveyApi({
    ...PENDING_SURVEY_PARAMS,
    userId,
  });
  if (res?.data?.code === '0000') {
    const body = res.data.result as GetSurveyForm | undefined;
    return filterPendingInProgress(body?.list);
  }
  throw new Error(res?.data?.message || '설문 목록 조회 실패');
}

/** 공지 게이트 이후 미참여·진행중 설문 목록만 조회(전역 안내용) */
export function useGetSurveyPendingPrompt(options: {
  userId: number | null;
  enabled: boolean;
}) {
  const userId = options.userId ?? 0;

  return useQuery<SurveySummary[], Error>({
    queryKey: ['surveyPendingPrompt', userId],
    queryFn: () => fetchSurveyPendingPromptList(userId),
    enabled: options.enabled && userId > 0,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
    retry: 2,
  });
}
