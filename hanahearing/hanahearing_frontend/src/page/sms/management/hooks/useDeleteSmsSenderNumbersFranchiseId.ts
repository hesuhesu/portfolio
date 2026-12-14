import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteSmsSenderNumbersFranchiseIdApi } from '../../../../api/sms/sms';
import { useModal } from '../../../../common/hooks/useModal';

export const useDeleteSmsSenderNumbersFranchiseId = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: ({
      franchiseId,
      senderNumbersIdList,
    }: {
      franchiseId: number;
      senderNumbersIdList: number[];
    }) =>
      deleteSmsSenderNumbersFranchiseIdApi(franchiseId, senderNumbersIdList),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({
          queryKey: ['postSmsSenderNumbersListFranchiseIdSmsType'],
        });
        handleModal({
          isOpen: true,
          title: '발신번호 삭제',
          contents: '발신번호 삭제가 완료되었습니다.',
          type: 'confirm',
          depth: 4,
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '에러',
        contents: res?.data?.message ?? '발신번호 삭제 실패',
        type: 'error',
        depth: 4,
      });
    },
  });
};
