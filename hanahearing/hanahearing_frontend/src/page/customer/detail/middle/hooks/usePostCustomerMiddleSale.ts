import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../../common/hooks/useModal';
import { useCustomerDetailCommonData } from '../../features/CustomerDetailCommonDataProvider';
import { useParams } from 'react-router-dom';
import { postSaleApi } from '../../../../../api/sale';
import { SaleType } from '../../../../sales/interface';

type Options = {
  /** 저장 성공 확인 모달 닫힌 뒤(네비게이션 후) 추가 처리 — 여정 재시작 확인 등 */
  onAfterSuccessNavigate?: () => void;
};

export default function usePostCustomerMiddleSale(options?: Options) {
  const { handleModal } = useModal();
  const qc = useQueryClient();
  const { id: customerId } = useParams();

  const { commonData, commonDataNavigation, defaultNavigateUrl } =
    useCustomerDetailCommonData();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (param: SaleType) => postSaleApi(param),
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

            commonDataNavigation(
              `${defaultNavigateUrl}/${customerId}`,
              { ...commonData, btn: '0' },
              false,
            );
            options?.onAfterSuccessNavigate?.();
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
