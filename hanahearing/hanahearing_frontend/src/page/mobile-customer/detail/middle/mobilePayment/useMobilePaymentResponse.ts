import {
  SaleCancelPaymentType,
  SaleRequestPaymentType,
} from '../../../../sales/interface';
import { useMutation } from '@tanstack/react-query';
import {
  postSaleCancelPaymentApi,
  postSaleRequestPaymentApi,
  postSaleRequestPaymentCheckApi,
} from '../../../../../api/sale';

export default function useMobilePaymentResponse() {
  // apppos 결제 요청 성공 페이지에서 서버 DB에 중복 등록 방지용 조회
  const {
    mutate: mutateMobileSaleRequestPaymentCheck,
    mutateAsync: mutateAsyncMobileSaleRequestPaymentCheck,
  } = useMutation({
    mutationFn: (param: {
      approvalNumber: string;
      uniqueTransactionId: string;
    }) => postSaleRequestPaymentCheckApi(param),
  });

  // apppos 결제 요청 성공 후 서버 DB에 저장
  const {
    mutate: mutateCustomerMiddleSaleRequestPayment,
    mutateAsync: mutateAsyncCustomerMiddleSaleRequestPayment,
  } = useMutation({
    mutationFn: (param: SaleRequestPaymentType) =>
      postSaleRequestPaymentApi(param),
  });

  // apppos 결제 취소 요청 성공 후 서버 DB에서 데이터 삭제
  const {
    mutate: mutateCustomerMiddleSaleCancelPayment,
    mutateAsync: mutateAsyncCustomerMiddleSaleCancelPayment,
  } = useMutation({
    mutationFn: (param: SaleCancelPaymentType) =>
      postSaleCancelPaymentApi(param),
  });

  return {
    mutateAsyncMobileSaleRequestPaymentCheck,
    mutateAsyncCustomerMiddleSaleRequestPayment,
    mutateAsyncCustomerMiddleSaleCancelPayment,
  };
}
