import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useSetAtom } from 'jotai';
import { PostAuthLoginApiForm } from '../../interfaces/인증인가';
import { postAuthLoginApi } from '../../apis/인증인가';
import { getMyApi } from '../../apis/내정보';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import {
  parseJwtMenuPermissions,
  parseJwtToken,
} from '../../common/utils/authCheck';
import { resolveFirstAccessibleMenuPath } from '../../common/utils/menuPermissionUtils';
import { jwtInfo } from '../../common/state';
import { GetMyForm } from '../../interfaces/내정보';
import { GET_MY_QUERY_KEY } from '../내정보/useGetMy';

import { setAccessToken } from '../../common/utils/authToken';

/**
 * 로그인 API
 * POST /api/auth/login
 * Hook: usePostAuthLogin
 */
// @preserve-start
export const usePostAuthLogin = (depth: number = 8) => {
  const qc = useQueryClient();
  const setJwt = useSetAtom(jwtInfo);
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PostAuthLoginApiForm) => postAuthLoginApi(data),

    onSuccess: async (res) => {
      const code = res?.data?.code;
      if (code !== '0000') {
        errorModal(
          (res?.data as { message?: string })?.message ??
            '로그인에 실패했습니다.',
          depth,
        );
        return;
      }

      const accessToken = res?.data?.result?.accessToken;
      if (!accessToken) {
        errorModal('액세스 토큰을 받지 못했습니다.', depth);
        return;
      }

      if (!parseJwtToken(accessToken)) {
        errorModal('유효하지 않은 토큰입니다.', depth);
        return;
      }

      setAccessToken(accessToken);
      setJwt(null);
      qc.removeQueries({ queryKey: GET_MY_QUERY_KEY });

      let landingPath = 'mainpage';
      let me: GetMyForm | null = null;

      // JWT claim 우선 — 없으면 GET /api/my (현재 백엔드는 후자)
      const tokenPermissions = parseJwtMenuPermissions(accessToken);

      try {
        const myRes = await getMyApi();
        if (myRes?.data?.code === '0000') {
          me = myRes.data.result ?? null;
          qc.setQueryData([...GET_MY_QUERY_KEY, undefined], myRes);
        }
      } catch {
        // getMy 실패 시 토큰 claim·mainpage fallback
      }

      if (me) {
        setJwt(me);
      }

      const jwtPayload = parseJwtToken(accessToken);
      const systemRole = me?.role ?? jwtPayload?.role;
      const permissions = tokenPermissions ?? me?.menuPermissions;
      landingPath = resolveFirstAccessibleMenuPath(permissions, systemRole);

      goToNavigation(landingPath, {}, false);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
// @preserve-end
