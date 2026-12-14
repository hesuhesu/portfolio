import { useMutation } from '@tanstack/react-query';
import base64 from 'base-64';
import { useSetAtom } from 'jotai';
import { postAuthSignInApi, postAuthSignInAutoApi } from '../../api/auth';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';
import { jwtInfo } from '../../common/state';

// 자동 로그인
export const usePostAuthSignInAuto = () => {
  const setJwt = useSetAtom(jwtInfo);
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: ({ id, password }: { id: string; password: string }) =>
      postAuthSignInAutoApi({ id, password }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        localStorage.setItem(
          'angel_accessToken',
          res?.data?.result?.accessToken,
        );
        const payload = res.data.result.accessToken.split('.')[1];
        const decodedPayload = payload.replace(/-/g, '+').replace(/_/g, '/');
        const decoded = JSON.parse(
          decodeURIComponent(escape(base64.decode(decodedPayload))),
        );

        setJwt(decoded?.claims);
        if (
          decoded?.claims?.schoolList?.length === 0 ||
          decoded?.claims?.schoolList === null
        ) {
          goToNavigation('menu/my-info', { flagYn: 'Y' }, false);
          return;
        }
        goToNavigation('home', '', false);
        return;
      }

      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '로그인에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '로그인에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
