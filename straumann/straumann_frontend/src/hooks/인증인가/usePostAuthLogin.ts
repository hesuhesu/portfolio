import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postAuthLoginApi } from '../../apis/인증인가';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';
import { isManager } from '../../common/utils/role';
import { PostAuthLoginApiForm } from '../../interfaces/인증인가';

export const usePostAuthLogin = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  // 모바일 판별
  // const isMobile = () => {
  //   return /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
  // };
  const isMobile = () => window.innerWidth <= 768;

  return useMutation({
    mutationFn: (data: PostAuthLoginApiForm) => postAuthLoginApi(data),
    onSuccess: (res, variable) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.clear();
        localStorage.setItem(
          'straumann_accessToken',
          res?.data?.result?.accessToken,
        );
        if (!res?.data?.result?.isPasswordInitialized) {
          handleModal({
            isOpen: true,
            contents:
              '비밀번호 초기화가 필요합니다.\n 초기화 페이지로 이동합니다.',
            type: 'alert',
            depth: depth,
            closeAction: () => {
              goToNavigation(
                'login/register/password',
                {
                  result: {
                    ...res?.data?.result,
                    password: variable?.password,
                  },
                },
                false,
              );
            },
          });
          return;
        }

        if (isMobile()) {
          if (isManager(res?.data?.result?.role)) {
            handleModal({
              isOpen: true,
              contents:
                '통합관리자 계정은 모바일에서 확인할 수 없습니다.\n PC를 통해 확인해주세요.',
              type: 'alert',
              depth: depth,
            });
            return;
          }
          goToNavigation('balance', {}, false); // ✅ 모바일
        } else {
          goToNavigation('dashboard', {}, false); // ✅ PC
        }
        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ?? '아이디 또는 비밀번호가 올바르지 않습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      console.log('err : ', err);
      handleModal({
        isOpen: true,
        contents: '아이디 또는 비밀번호가 올바르지 않습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
