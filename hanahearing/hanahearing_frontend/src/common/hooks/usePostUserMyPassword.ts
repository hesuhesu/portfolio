import { useMutation } from '@tanstack/react-query';
import { postUserMyPasswordApi } from '../../api/account/main';
import { useModal } from './useModal';
import { PostChangeMyPasswordApiForm } from '../types/user';

/** 내 정보(모달)에서 본인 비밀번호 변경 */
export const usePostUserMyPassword = ({ depth = 4 }: { depth: number }) => {
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PostChangeMyPasswordApiForm) =>
      postUserMyPasswordApi(data),
    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        resetModal(depth);
        handleModal({
          isOpen: true,
          title: '비밀번호 변경',
          contents: '비밀번호가 변경되었습니다.',
          type: 'confirm',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '변경 실패',
        contents: res?.data?.message ?? '비밀번호 변경에 실패했습니다.',
        type: 'error',
        depth: depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '변경 실패',
        contents: '비밀번호 변경에 실패했습니다.',
        type: 'error',
        depth: depth,
      });
    },
  });
};
