import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putFranchiseFranchiseIdStatusApi } from '../../../../api/franchise/main';
import { useModal } from '../../../../common/hooks/useModal';

interface DeleteParams {
  franchiseId: number;
  isDeleted: boolean;
}

export const usePutFranchiseFranchiseIdStatus = () => {
  const { handleModal } = useModal();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ franchiseId, isDeleted }: DeleteParams) =>
      putFranchiseFranchiseIdStatusApi(franchiseId, isDeleted),
    onSuccess: (res, data) => {
      if (res?.data?.code === '0000') {
        qc.invalidateQueries({
          queryKey: ['getFranchiseFranchiseId', data?.franchiseId],
        });
        handleModal({
          isOpen: true,
          title: '수정 완료',
          contents: `${!data?.isDeleted ? '활성화' : '비활성화'}가 완료되었습니다.`,
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '상태 변경 실패',
        contents: res?.data?.message
          ? res?.data?.message
          : '가맹점 상태 변경 실패..',
        type: 'error',
      });
    },
    onError: (error) => {
      handleModal({
        isOpen: true,
        title: '상태 변경 실패',
        contents: '가맹점 상태 변경 실패..',
        type: 'error',
      });
    },
  });
};
