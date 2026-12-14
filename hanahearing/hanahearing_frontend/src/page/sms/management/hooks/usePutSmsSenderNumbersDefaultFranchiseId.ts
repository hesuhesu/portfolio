import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  putSmsSenderNumbersDefaultFranchiseIdApi,
  putSmsSenderNumbersFranchiseIdSenderNumbersIdApi,
} from '../../../../api/sms/sms';
import { useModal } from '../../../../common/hooks/useModal';

export const usePutSmsSenderNumbersDefaultFranchiseId = () => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: ({
      franchiseId,
      senderNumbersId,
    }: {
      franchiseId: number | null;
      senderNumbersId: number | null;
    }) =>
      putSmsSenderNumbersDefaultFranchiseIdApi({
        franchiseId: franchiseId,
        senderNumbersId: senderNumbersId,
      }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({
          queryKey: ['postSmsSenderNumbersListFranchiseIdSmsType'],
        });
        handleModal({
          isOpen: true,
          title: '대표번호 수정',
          contents: '대표번호가 수정되었습니다.',
          type: 'confirm',
          depth: 5,
        });

        return;
      }
      handleModal({
        isOpen: true,
        title: '에러',
        contents: res?.data?.message ?? '대표번호 수정 실패',
        type: 'error',
        depth: 5,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '에러',
        contents: '대표번호 수정 실패',
        type: 'error',
        depth: 5,
      });
    },
  });
};
