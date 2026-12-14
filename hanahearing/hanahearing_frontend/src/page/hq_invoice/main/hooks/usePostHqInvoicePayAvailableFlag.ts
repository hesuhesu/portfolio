import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postHqInvoicePayAvailableFlag } from '../../../../api/hq_invoice';
import { useModal } from '../../../../common/hooks/useModal';

export const usePostHqInvoicePayAvailableFlag = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: (data: { hqInvoiceIdList: number[] }) =>
      postHqInvoicePayAvailableFlag(data),
    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        qc.invalidateQueries({ queryKey: ['getHqInvoice'] });

        handleModal({
          isOpen: true,
          contents: '납부 허용 처리 되었습니다.',
          type: 'confirm',
          depth: 2,
        });

        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message || '납부 허용 처리 중 오류가 발생했습니다.',
        type: 'error',
        depth: 2,
      });
    },
    onError: (error) => {
      handleModal({
        isOpen: true,
        contents: '납부 허용 처리 중 오류가 발생했습니다.',
        type: 'error',
        depth: 2,
      });
    },
  });
};
