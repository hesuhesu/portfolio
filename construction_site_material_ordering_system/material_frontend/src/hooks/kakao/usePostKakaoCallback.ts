import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postKakaoCallbackApi } from '../../api/kakao';
import { useDeviceType } from '../../common/hooks/useDeviceType';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';

export const usePostKakaoCallback = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const device = useDeviceType();
  return useMutation({
    mutationFn: (code: string) => postKakaoCallbackApi(code),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // qc.invalidateQueries({
        //   queryKey: ['getExample'],
        // });
        localStorage.setItem(
          'material_accessToken',
          res?.data?.result?.accessToken,
        );
        // const hasCompany = res?.data?.result?.hasCompany === true;
        const adminYn = res?.data?.result?.adminYn === 'Y';

        if (adminYn) {
          goToNavigation(
            device === 'desktop' ? 'dashboard' : 'm/dashboard',
            {},
            true,
          );
          return;
        }

        goToNavigation(device === 'desktop' ? 'mypage' : 'm/mypage', {}, true);

        // if (hasCompany) {
        //   goToNavigation(
        //     device === 'desktop' ? 'mypage' : 'm/mypage',
        //     {},
        //     true,
        //   );
        //   return;
        // }

        // goToNavigation(
        //   device === 'desktop'
        //     ? 'login/selected_company'
        //     : 'm/login/selected_company',
        //   {},
        //   true,
        // );
        // if (res?.data?.result?.ustatus === '0') {
        //   handleModal({
        //     isOpen: true,
        //     contents:
        //       '계정 승인 대기중인 계정입니다.\n 승인 후 이용 가능합니다.',
        //     type: 'alert',
        //     depth: depth,
        //     closeAction: () => {
        //       goToNavigation('login', {}, false);
        //     },
        //   });
        //   return;
        // }
        // if (res?.data?.result?.ustatus === '2') {
        //   handleModal({
        //     isOpen: true,
        //     contents: '반려 처리된 계정입니다.\n 승인 후 이용 가능합니다.',
        //     type: 'alert',
        //     depth: depth,
        //     closeAction: () => {
        //       goToNavigation('login', {}, false);
        //     },
        //   });
        //   return;
        // }
        return;
      }
      if (String(res?.data?.code) === 'E900002') return;
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '카카오 로그인에 실패하였습니다.',
        type: 'alert',
        depth: depth,
        closeAction: () => {
          goToNavigation(
            device === 'desktop' ? 'landing' : 'm/landing',
            {},
            false,
          );
        },
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '카카오 로그인에 실패하였습니다.',
        type: 'alert',
        depth: depth,
        closeAction: () =>
          goToNavigation(
            device === 'desktop' ? 'landing' : 'm/landing',
            {},
            false,
          ),
      });
    },
  });
};
