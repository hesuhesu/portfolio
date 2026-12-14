import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postSignInForTestApi } from '../../api/kakao';
import { prepareExperienceDemoSession } from '../../common/experience/prepareExperienceDemoSession';
import { useDeviceType } from '../../common/hooks/useDeviceType';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';

export const usePostSignInForTest = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const device = useDeviceType();
  return useMutation({
    mutationFn: () => postSignInForTestApi(),
    // meta: {
    //   showSpinner: false,
    // },
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // qc.invalidateQueries({
        //   queryKey: ['getExample'],
        // });
        localStorage.setItem(
          'material_accessToken',
          res?.data?.result?.accessToken,
        );
        prepareExperienceDemoSession({ preserveAccessToken: true });

        goToNavigation(
          device === 'desktop'
            ? 'experience-dashboard'
            : 'm/experience-dashboard',
          {},
          true,
        );
        // if (hasCompany) {
        //   goToNavigation(
        //     device === 'desktop'
        //       ? 'experience-dashboard'
        //       : 'm/experience-dashboard',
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
        contents: '체험하기 토큰 발급에 실패하였습니다.',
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
