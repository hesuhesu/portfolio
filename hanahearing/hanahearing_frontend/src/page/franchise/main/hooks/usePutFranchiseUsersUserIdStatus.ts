import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putFranchiseUsersUserIdStatusApi } from '../../../../api/franchise/main';
import { useModal } from '../../../../common/hooks/useModal';

export const usePutFranchiseUsersUserIdStatus = () => {
  const { handleModal } = useModal();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      userId,
      isDeleted,
    }: {
      userId: number;
      isDeleted: boolean;
    }) => putFranchiseUsersUserIdStatusApi(userId, isDeleted),
    onSuccess: (res, variables) => {
      if (res?.data?.code === '0000') {
        qc.invalidateQueries({
          queryKey: ['getFranchiseFranchiseIdUsers'],
        });
        handleModal({
          isOpen: true,
          title: '상태 변경 성공',
          contents: '직원 상태 변경에 성공했습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '상태 변경 실패',
        contents: res?.data?.message
          ? res?.data?.message
          : '직원 상태 변경에 실패했습니다.',
        type: 'error',
      });
    },
    onError: (error) => {
      handleModal({
        isOpen: true,
        title: '상태 변경 실패',
        contents: '직원 상태 변경에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
