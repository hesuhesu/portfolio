import { useMutation } from '@tanstack/react-query';
import { postAuthReissueApi } from '../../api/auth';
import { useModal } from '../../common/hooks/useModal';
import { jwtInfo, kioJwtInfo } from '../../common/state';
import { useSetAtom } from 'jotai';
import base64 from 'base-64';

export const usePostAuthReissue = (kio?: boolean) => {
  const setJwt = useSetAtom(jwtInfo);
  const setKioJwt = useSetAtom(kioJwtInfo);
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: () => postAuthReissueApi(),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        localStorage.setItem(
          kio ? 'kio_angel_accessToken' : 'angel_accessToken',
          res?.data?.result?.accessToken,
        );
        const payload = res.data.result.accessToken.split('.')[1];
        const decodedPayload = payload.replace(/-/g, '+').replace(/_/g, '/');
        const decoded = JSON.parse(
          decodeURIComponent(escape(base64.decode(decodedPayload))),
        );
        if (kio) {
          setKioJwt(decoded?.claims);
        } else {
          setJwt(decoded?.claims);
        }
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '토큰 재발급 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '토큰 재발급 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
