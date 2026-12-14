import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postSaleDeliverApi } from '../../../../../api/sale';
import { useModal } from '../../../../../common/hooks/useModal';

export default function usePostSaleDeliver() {
  const { handleModal, resetModal } = useModal();
  const qc = useQueryClient();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (data: FormData) => postSaleDeliverApi(data),
    onSuccess: (res) => {
      const data = res.data;

      if (data.code === '0000') {
        qc.invalidateQueries({
          queryKey: ['serviceJourney'],
          refetchType: 'active',
        });
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: data.message,
          closeAction: () => {
            qc.invalidateQueries({ queryKey: ['getCustomerMiddleCard'] });
            qc.invalidateQueries({
              queryKey: ['getCustomerCustomerId'],
            });
            resetModal(1);
            resetModal(2);
            resetModal(3);
          },
        });
      } else {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: data.message,
        });
      }
    },
    onError: (err: any) => {
      const data = err.data;

      console.error('error: ', err);

      handleModal({
        isOpen: true,
        type: 'alert',
        contents: data.message,
      });
    },
  });

  return { mutate, mutateAsync };
}
