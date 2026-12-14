import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postCustomerMiddleConsultationOwnedHearingAidApi } from '../../../../../api/customer/middleConsultation';
import { useModal } from '../../../../../common/hooks/useModal';
import { CustomerMiddleCardOwnedHearingAidInfoType } from '../interface';

export default function usePostCustomerMiddleConsultationOwnedHearingAid() {
  const { handleModal, resetModal } = useModal();
  const qc = useQueryClient();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (param: CustomerMiddleCardOwnedHearingAidInfoType) =>
      postCustomerMiddleConsultationOwnedHearingAidApi(param),
    onSuccess: (res) => {
      const data = res.data;

      if (data.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: data.message,
          closeAction: () => {
            qc.invalidateQueries({
              queryKey: ['getCustomerMiddleConsultationOwnedHearingAid'],
            });
            qc.invalidateQueries({
              queryKey: ['getCustomerCustomerId'],
            });

            resetModal(2);
          },
          depth: 4,
        });
      } else {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: data.message,
          depth: 4,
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
        depth: 4,
      });
    },
  });

  return { mutate, mutateAsync };
}
