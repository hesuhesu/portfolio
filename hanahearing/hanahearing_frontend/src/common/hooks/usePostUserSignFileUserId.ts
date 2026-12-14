import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postUserSignFileUserIdApi } from '../../api/account/main';
import { useModal } from './useModal';

export const usePostUserSignFileUserId = () => {
  const { handleModal } = useModal();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      userId,
      file,
    }: {
      userId: number | null;
      file: Blob | File;
    }) => postUserSignFileUserIdApi(userId, file),
    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        qc.invalidateQueries({ queryKey: ['getUserSignFileUserId'] });
        handleModal({
          isOpen: true,
          title: '유저 서명 등록',
          contents: '유저 서명이 등록되었습니다!',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '등록 실패',
        contents: res?.data?.message ?? '유저 서명 등록에 실패했습니다..',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '등록 실패',
        contents: '유저 서명 등록에 실패했습니다..',
        type: 'error',
      });
    },
  });
};
