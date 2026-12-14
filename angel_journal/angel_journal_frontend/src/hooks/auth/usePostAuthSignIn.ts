import { useMutation } from '@tanstack/react-query';
import base64 from 'base-64';
import { useSetAtom } from 'jotai';
import { postAuthSignInApi } from '../../api/auth';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';
import { jwtInfo, kioJwtInfo } from '../../common/state';
import dayjs from 'dayjs';

// mode 1: 일반 로그인, 2: 인증 로그인, 3: KIO 자동 로그인
export const usePostAuthSignIn = (mode: number = 1) => {
  const setJwt = useSetAtom(jwtInfo);
  const setKioJwt = useSetAtom(kioJwtInfo);
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: ({
      id,
      password,
      logYn,
    }: {
      id: string;
      password: string;
      logYn: 'Y' | 'N';
    }) => postAuthSignInApi({ id, password, logYn, mode }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        localStorage.setItem('lastLoginDate', dayjs().format('YYYY-MM-DD'));
        if (mode === 1 || mode === 3) {
          localStorage.setItem(
            mode === 3 ? 'kio_angel_accessToken' : 'angel_accessToken',
            res?.data?.result?.accessToken,
          );
          const payload = res.data.result.accessToken.split('.')[1];
          const decodedPayload = payload.replace(/-/g, '+').replace(/_/g, '/');
          const decoded = JSON.parse(
            decodeURIComponent(escape(base64.decode(decodedPayload))),
          );

          if (mode === 3) {
            // console.log('KIO decoded claims:', decoded?.claims);
            setKioJwt(decoded?.claims);
            return;
          }
          setJwt(decoded?.claims);

          if (mode === 1) {
            if (
              decoded?.claims?.schoolList?.length === 0 ||
              decoded?.claims?.schoolList === null
            ) {
              goToNavigation('menu/my-info', { flagYn: 'Y' }, false);
              return;
            }
            localStorage.setItem(
              'schoolOid',
              decoded?.claims?.schoolList?.[0]?.oid,
            );
            goToNavigation('home', '', false);
            return;
          }
        } else if (mode === 2) {
          return;
        }
      }

      if (mode === 1) {
        handleModal({
          isOpen: true,
          contents: res?.data?.message ?? '로그인에 실패했습니다.',
          type: 'alert',
        });
      }
    },
    onError: (err: any) => {
      console.log(err);
      handleModal({
        isOpen: true,
        contents: '로그인에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
