import { useQuery } from '@tanstack/react-query';
import { GetMyApiForm, GetMyForm } from '../../interfaces/내정보';
import { getMyApi } from '../../apis/내정보';
import { ACCESS_TOKEN_KEY } from '../../common/utils/authToken';

export const GET_MY_QUERY_KEY = ['getMy'] as const;

const hasAccessToken = () => !!localStorage.getItem(ACCESS_TOKEN_KEY);

/**
 * 내정보 조회
 * GET /api/my
 * Hook: useGetMy
 */
export const useGetMy = (data?: GetMyApiForm) => {
  return useQuery({
    queryKey: [...GET_MY_QUERY_KEY, data],
    queryFn: () => getMyApi(data),
    enabled: hasAccessToken(),
    select: (res): GetMyForm | null => res?.data?.result ?? null,
    meta: { showSpinner: false },
    // RequireAuth 단일 구독 — 페이지 이동 시 PrivateLayout invalidateQueries
    staleTime: 30_000,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
};
