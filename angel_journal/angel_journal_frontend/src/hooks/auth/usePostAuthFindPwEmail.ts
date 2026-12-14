import { useMutation } from '@tanstack/react-query';
import { postAuthFindPwEmailApi } from '../../api/auth';
import { useModal } from '../../common/hooks/useModal';
import { PostAuthFindPwEmailApiForm } from '../../interface/auth';

export const usePostAuthFindPwEmail = () => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostAuthFindPwEmailApiForm) =>
      postAuthFindPwEmailApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        // handleModal({
        //   isOpen: true,
        //   contents: '이메일로 인증번호를 보냈습니다.',
        //   type: 'alert',
        // });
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
