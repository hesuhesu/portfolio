import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteCustomerMiddleConsultationApi } from '../../../../../api/customer/middleConsultation';
import { useModal } from '../../../../../common/hooks/useModal';

export default function useDeleteCustomerMiddleConsultation() {
  const { handleModal } = useModal();
  const qc = useQueryClient();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (param: number) => deleteCustomerMiddleConsultationApi(param),
    onSuccess: (res) => {
      const data = res.data;

      if (data.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: data.message,
          closeAction: () =>
            qc.invalidateQueries({ queryKey: ['getCustomerMiddleCard'] }),
        });
      } else {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: data.message,
        });
      }
    },
    onError: (error) => {
      console.error('Error:', error);

      handleModal({
        isOpen: true,
        type: 'alert',
        contents: (error as any).data.message,
      });
    },
  });

  return { mutate, mutateAsync };
}
