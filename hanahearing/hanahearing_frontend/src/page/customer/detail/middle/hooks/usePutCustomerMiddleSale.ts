import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../../common/hooks/useModal';
import { useCustomerDetailCommonData } from '../../features/CustomerDetailCommonDataProvider';
import { useParams } from 'react-router-dom';
import { putSaleApi } from '../../../../../api/sale';
import { SaleType } from '../../../../sales/interface';

type SalePutParam = SaleType & { __productListChanged?: boolean };

type Options = {
  /** 저장 성공 확인 모달 닫힌 뒤 — 제품 목록 변경 여부 전달 */
  onAfterSuccessNavigate?: (productListChanged: boolean) => void;
};

export default function usePutCustomerMiddleSale(options?: Options) {
  const { handleModal } = useModal();
  const qc = useQueryClient();
  const { id: customerId } = useParams();

  const { commonData, commonDataNavigation, defaultNavigateUrl } =
    useCustomerDetailCommonData();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (param: SalePutParam) => {
      const { __productListChanged: _ignored, ...body } = param;
      return putSaleApi(body);
    },
    onSuccess: (res, variables) => {
      const data = res.data;
      const productListChanged = !!variables.__productListChanged;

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
            qc.invalidateQueries({ queryKey: ['getCustomerCustomerId'] });

            commonDataNavigation(
              `${defaultNavigateUrl}/${customerId}`,
              { ...commonData, btn: '0' },
              false,
            );
            options?.onAfterSuccessNavigate?.(productListChanged);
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
