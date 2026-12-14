import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putBulkMemberExposureApi } from '../../api/member';
import { useModal } from '../../common/hooks/useModal';
import { PutBulkMemberExposureApiForm } from '../../interface/member';

export const usePutBulkMemberExposure = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();

  return useMutation({
    mutationFn: (data: PutBulkMemberExposureApiForm) =>
      putBulkMemberExposureApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getMember'] });
        const count = res?.data?.result?.updatedCount ?? 0;
        handleModal({
          isOpen: true,
          contents: `${count}명의 노출 권한이 변경되었습니다.`,
          type: 'alert',
          depth,
        });
        resetModal(1);
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '일괄 수정에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        contents: '일괄 수정에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
