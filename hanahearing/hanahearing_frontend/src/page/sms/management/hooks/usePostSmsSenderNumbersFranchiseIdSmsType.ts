import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postSmsSenderNumbersFranchiseIdSmsTypeApi } from '../../../../api/sms/sms';
import { useModal } from '../../../../common/hooks/useModal';

export const usePostSmsSenderNumbersFranchiseIdSmsType = (
  { depth = 4 }: { depth?: number } = {}, // ← 기본값 {} 추가
) => {
  const { handleModal, resetModal } = useModal();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      franchiseId,
      smsType,
      phoneNumber,
      numberName,
    }: {
      franchiseId: number;
      smsType: string;
      phoneNumber: string;
      numberName: string;
    }) =>
      postSmsSenderNumbersFranchiseIdSmsTypeApi(
        franchiseId,
        smsType,
        phoneNumber,
        numberName,
      ),
    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        qc.invalidateQueries({
          queryKey: ['postSmsSenderNumbersListFranchiseIdSmsType'],
        });
        handleModal({
          isOpen: true,
          title: '발신번호 추가',
          contents: '발신번호가 추가되었습니다.',
          type: 'confirm',
          depth: depth,
        });
        resetModal(depth - 1);
        return;
      }
      handleModal({
        isOpen: true,
        title: '에러',
        contents: res?.data?.message ?? '발신번호 추가 실패',
        type: 'error',
        depth: depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '에러',
        contents: '발신번호 추가 실패',
        type: 'error',
        depth: depth,
      });
    },
  });
};
