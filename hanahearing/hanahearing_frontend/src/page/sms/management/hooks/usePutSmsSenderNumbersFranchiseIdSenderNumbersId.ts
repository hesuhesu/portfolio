import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putSmsSenderNumbersFranchiseIdSenderNumbersIdApi } from '../../../../api/sms/sms';
import { useModal } from '../../../../common/hooks/useModal';

export const usePutSmsSenderNumbersFranchiseIdSenderNumbersId = (
  num: number,
) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: ({
      franchiseId,
      senderNumbersId,
      phoneNumber,
    }: {
      franchiseId: number;
      senderNumbersId: number;
      phoneNumber: string;
    }) =>
      putSmsSenderNumbersFranchiseIdSenderNumbersIdApi(
        franchiseId,
        senderNumbersId,
        phoneNumber,
      ),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({
          queryKey: ['postSmsSenderNumbersListFranchiseIdSmsType'],
        });

        handleModal({
          isOpen: true,
          title: '발신번호 수정',
          contents: '발신번호가 수정되었습니다.',
          type: 'confirm',
          depth: 5,
        });

        resetModal(num);
        return;
      }
      handleModal({
        isOpen: true,
        title: '에러',
        contents: res?.data?.message ?? '발신번호 추가 실패',
        type: 'error',
        depth: 5,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '에러',
        contents: '발신번호 추가 실패',
        type: 'error',
        depth: 5,
      });
    },
  });
};
