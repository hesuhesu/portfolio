import { useMutation } from '@tanstack/react-query';
import { putAuthPwApi } from '../../api/auth';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';
import { PutAuthPwApiForm } from '../../interface/auth';

export const usePutAuthPw = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (data: PutAuthPwApiForm) => putAuthPwApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        handleModal({
          isOpen: true,
          title: '확인',
          contents:
            '비밀번호 재설정이 완료되었습니다.\n 해당 아이디로 로그인해주세요.',
          type: 'alert',
          closeAction: () => goToNavigation('login', {}, true),
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ??
          '인증번호가 올바르지 않습니다.\n 다시 인증하시기 바랍니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '인증번호가 올바르지 않습니다.\n 다시 인증하시기 바랍니다.',
        type: 'alert',
      });
    },
  });
};
