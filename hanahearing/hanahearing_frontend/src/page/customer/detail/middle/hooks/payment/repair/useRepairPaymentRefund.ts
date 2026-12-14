import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../../../../common/hooks/useModal';
import { useParams } from 'react-router-dom';
import { useCustomerDetailCommonData } from '../../../../features/CustomerDetailCommonDataProvider';
import { RepairRefundType } from '../../../../../../repair/interface';
import { postRepairRefundPaymentApi } from '../../../../../../../api/repair';

export default function useRepairPaymentRefund() {
  const { handleModal } = useModal();
  const qc = useQueryClient();
  const { id: customerId } = useParams();

  const { commonData, commonDataNavigation, defaultNavigateUrl } =
    useCustomerDetailCommonData();

  // 스프링 서버에 결과 송신
  const {
    mutate: mutateCustomerMiddleRepairRefundPayment,
    mutateAsync: mutateAsyncCustomerMiddleRepairRefundPayment,
  } = useMutation({
    mutationFn: (param: RepairRefundType) => postRepairRefundPaymentApi(param),
    onSuccess: (res) => {
      const data = res.data;

      if (data.code === '0000') {
        // 수리취소 직후 카드 목록 갱신(취소 상태 반영) - 모달 닫기 전에 즉시 반영
        qc.invalidateQueries({ queryKey: ['getCustomerMiddleCard'] });

        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: data.message,
          closeAction: () => {
            commonDataNavigation(
              defaultNavigateUrl === 'customer/management'
                ? `${defaultNavigateUrl}/${customerId}`
                : `${defaultNavigateUrl}`,
              {
                ...commonData,
                btn: commonData.btn === '4' ? '0' : commonData.btn,
              },
              false,
            );
          },
          depth: 2,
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

  return {
    mutateCustomerMiddleRepairRefundPayment,
    mutateAsyncCustomerMiddleRepairRefundPayment,
  };
}
