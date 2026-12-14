import { useMutation } from '@tanstack/react-query';
import { postAuthOriginCheckApi } from '../../api/auth';
import { useModal } from '../../common/hooks/useModal';
import { PostAuthOriginCheckApiForm } from '../../interface/auth';

export const usePostAuthOriginCheck = (depth: number = 3) => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostAuthOriginCheckApiForm) =>
      postAuthOriginCheckApi(data),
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
        contents: res?.data?.message ?? '선택할 수 없는 학교입니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '선택할 수 없는 학교입니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
