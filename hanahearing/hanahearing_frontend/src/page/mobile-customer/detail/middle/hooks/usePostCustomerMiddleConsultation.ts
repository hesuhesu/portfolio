import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postCustomerMiddleConsultationApi } from '../../../../../api/customer/middleConsultation';
import { useModal } from '../../../../../common/hooks/useModal';
import { CustomerMiddleConsultationType } from '../interface';
import { useCustomerDetailCommonData } from '../../features/CustomerDetailCommonDataProvider';
import { useParams } from 'react-router-dom';

export default function usePostCustomerMiddleConsultation() {
  const { handleModal } = useModal();
  const qc = useQueryClient();
  const { id: customerId } = useParams();

  const {
    commonData,
    setCommonData,
    commonDataNavigation,
    defaultNavigateUrl,
  } = useCustomerDetailCommonData();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (param: CustomerMiddleConsultationType) =>
      postCustomerMiddleConsultationApi(param),
    onSuccess: (res) => {
      const data = res.data;

      if (data.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: data.message,
          closeAction: () => {
            qc.invalidateQueries({ queryKey: ['getCustomerMiddleCard'] });
            // 상담(CARP 필드 포함) 저장 후 여정 재조회로 reconcile 반영
            qc.invalidateQueries({
              queryKey: ['serviceJourney'],
              refetchType: 'active',
            });

            commonDataNavigation(
              `${defaultNavigateUrl}/${customerId}`,
              { ...commonData, btn: '0' },
              false,
            );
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
