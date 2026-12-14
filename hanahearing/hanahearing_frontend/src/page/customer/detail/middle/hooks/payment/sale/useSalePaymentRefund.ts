import { useModal } from '../../../../../../../common/hooks/useModal';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useCustomerDetailCommonData } from '../../../../features/CustomerDetailCommonDataProvider';
import { postSaleRefundPaymentApi } from '../../../../../../../api/sale';
import { SaleRefundType } from '../../../../../../sales/interface';

export default function useSalePaymentRefund({
  callback,
}: {
  callback: () => any;
}) {
  const { handleModal } = useModal();
  const qc = useQueryClient();

  const {
    commonData,
    setCommonData,
    commonDataNavigation,
    defaultNavigateUrl,
  } = useCustomerDetailCommonData();

  // 스프링 서버에 결과 송신
  const {
    mutate: mutateCustomerMiddleSaleRefundPayment,
    mutateAsync: mutateAsyncCustomerMiddleSaleRefundPayment,
  } = useMutation({
    mutationFn: (param: SaleRefundType) => postSaleRefundPaymentApi(param),
    onSuccess: (res, variables) => {
      const data = res.data;

      if (data.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: data.message,
          closeAction: () => {
            qc.invalidateQueries({ queryKey: ['getCustomerMiddleCard'] });
            qc.invalidateQueries({ queryKey: ['getCustomerCustomerId'] });

            commonDataNavigation(
              defaultNavigateUrl === 'customer/management'
                ? `${defaultNavigateUrl}/${variables.customerId}`
                : `${defaultNavigateUrl}`,
              {
                ...commonData,
                btn: commonData.btn === '3' ? '0' : commonData.btn,
              },
              false,
            );

            callback();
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

  return {
    mutateCustomerMiddleSaleRefundPayment,
    mutateAsyncCustomerMiddleSaleRefundPayment,
  };
}
