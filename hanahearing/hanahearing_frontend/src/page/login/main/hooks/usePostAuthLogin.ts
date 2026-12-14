import { useMutation } from '@tanstack/react-query';
import { useSetAtom } from 'jotai';
import { LoginApiForm } from '../../interface/login';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { postAuthloginApi } from '../../../../api/login/Login';
import { useModal } from '../../../../common/hooks/useModal';
import { jwtInfo } from '../../../../common/state';
import { resetSessionExpiredGuard } from '../../../../common/utils/sessionExpired';
import base64 from 'base-64';
// import { useGetFranchise } from '../../../franchise/main/hooks/useGetFranchise';
// import { useGetFranchiseUserIdFranchise } from '../../../franchise/main/hooks/useGetFranchiseUserIdFranchise';

export const usePostAuthLogin = () => {
  // const { data: getFranchiseUserIdFranchise } =
  //   useGetFranchiseUserIdFranchise();
  const { goToNavigation } = useGoToNavigation();
  const { handleModal } = useModal();
  const setJwtInfo = useSetAtom(jwtInfo);

  const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(
    typeof navigator !== 'undefined' ? navigator.userAgent : '',
  );

  const loginMutate = useMutation({
    mutationFn: (data: LoginApiForm) =>
      postAuthloginApi({ loginId: data.loginId, password: data.password }),
    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        resetSessionExpiredGuard();
        localStorage.setItem(
          'hanahearing_accessToken',
          res?.data?.result?.accessToken,
        );

        // Local/Dev: refreshToken을 localStorage에 저장
        const useCookieRefreshToken =
          process.env.REACT_APP_USE_COOKIE_REFRESH_TOKEN === 'true';
        if (!useCookieRefreshToken && res?.data?.result?.refreshToken) {
          localStorage.setItem(
            'hanahearing_refreshToken',
            res?.data?.result?.refreshToken,
          );
        }

        localStorage.removeItem('hanahearing_termsAgreed');
        const payload = res.data.result.accessToken.split('.')[1];
        const decodedPayload = payload.replace(/-/g, '+').replace(/_/g, '/');
        const decoded = JSON.parse(
          decodeURIComponent(escape(base64.decode(decodedPayload))),
        );

        // ⭐ JWT 정보를 전역 상태에 저장
        const jwtData = {
          loginId: decoded?.claims?.loginId,
          role: decoded?.claims?.role,
          mobilePhone: decoded?.claims?.mobilePhone,
          name: decoded?.claims?.name,
          franchiseIds: decoded?.claims?.franchiseIds,
          userId: decoded?.claims?.userId,
          email: decoded?.claims?.email,
          status: decoded?.claims?.status,
          isBoardExcluded: decoded?.claims?.isBoardExcluded,
          manufacturerIds: decoded?.claims?.manufacturerIds, // ⭐ manufacturerIds 추가
          manufacturerNames: decoded?.claims?.manufacturerNames, // ⭐ manufacturerNames 추가
        };
        setJwtInfo(jwtData);

        if (isMobile) {
          if (decoded?.claims?.role === '1' || decoded?.claims?.role === '4')
            goToNavigation('mobile/order/search', '', false);
          else goToNavigation('mobile/dashboard', '', false);
        } else {
          if (decoded?.claims?.role === '1' || decoded?.claims?.role === '4')
            goToNavigation('order/search', '', false);
          else goToNavigation('dashboard', '', false);
        }
      } else {
        if ('message' in res.data) {
          handleModal({
            isOpen: true,
            title: '로그인 실패',
            contents:
              res?.data?.message ?? '아이디 또는 비밀번호가 일치하지 않습니다.',
            type: 'error',
          });
        }
      }
    },
    onError: (res) => {
      handleModal({
        isOpen: true,
        title: '로그인 실패',
        contents: '로그인할 수 없습니다.',
        type: 'error',
      });
    },
  });
  return loginMutate;
};
