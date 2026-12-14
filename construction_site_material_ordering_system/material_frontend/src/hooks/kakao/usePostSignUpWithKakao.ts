import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postSignUpWithKakaoApi } from '../../api/kakao';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';

export const usePostSignUpWithKakao = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: ({
      uname,
      uphone,
      token,
    }: {
      uname: string;
      uphone: string;
      token: string;
    }) =>
      postSignUpWithKakaoApi({
        uname: uname,
        uphone: uphone,
        accessToken: token,
      }),
    // meta: {
    //   showSpinner: false,
    // },
    onSuccess: (res) => {
      if (res?.status === 200) {
        // qc.invalidateQueries({
        //   queryKey: ['getExample'],
        // });
        handleModal({
          isOpen: true,
          contents: '회원가입이 완료되었습니다.\n 계정 승인을 기다려주세요.',
          type: 'alert',
          closeAction: () => {
            goToNavigation('login', {}, true);
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '카카오 회원가입에 실패하였습니다.',
        type: 'alert',
        depth: depth,
        closeAction: () => {
          goToNavigation('login', {}, false);
        },
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '카카오 회원가입에 실패하였습니다.',
        type: 'alert',
        depth: depth,
        closeAction: () => goToNavigation('login', {}, false),
      });
    },
  });
};
