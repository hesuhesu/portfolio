import { useModal } from '../../../../../../../common/hooks/useModal';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useCustomerDetailCommonData } from '../../../../features/CustomerDetailCommonDataProvider';
import useRequestToVan from '../useRequestToVan';
import { postSaleCancelPaymentApi } from '../../../../../../../api/sale';
import { SaleCancelPaymentType } from '../../../../../../sales/interface';
import dayjs from 'dayjs';
import { parseRawResponse } from '../../../utils/parseRawResponse';
import { getVanErrorMessage, isVanError } from '../../../utils/vanErrorHandler';

export default function useSalePaymentCancel() {
  const { handleModal } = useModal();
  const qc = useQueryClient();

  const {
    commonData,
    setCommonData,
    commonDataNavigation,
    defaultNavigateUrl,
  } = useCustomerDetailCommonData();

  const {
    mutateAsyncRequestToVan,
    cancelRequestSendbuf,
    taxReceiptCancelRequestSendbuf,
  } = useRequestToVan();

  // 스프링 서버에 결과 송신
  const {
    mutate: mutateCustomerMiddleSaleCancelPayment,
    mutateAsync: mutateAsyncCustomerMiddleSaleCancelPayment,
  } = useMutation({
    mutationFn: (param: SaleCancelPaymentType) =>
      postSaleCancelPaymentApi(param),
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
              commonData,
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

  // 신용카드 결제 취소
  const cancelPaymentCard = (param: SaleCancelPaymentType) => {
    const amountNoTax = param.paidAmountNoTax as number;
    const amountTax = param.paidAmountTax as number;
    const approvalDate = dayjs(
      param.requestPaymentReceiveData?.approvalDateTime as string,
    ).format('YYMMDD');
    const sendbuf = cancelRequestSendbuf(
      param.requestPaymentReceiveData?.uniqueTransactionId as string,
      param.requestPaymentReceiveData?.installmentMonth as string,
      amountNoTax,
      amountTax,
      param.requestPaymentReceiveData?.approvalNumber as string,
      approvalDate,
    );
    mutateAsyncRequestToVan({ sendbuf }).then((res) => {
      const parsedData = parseRawResponse(res.data as unknown as string);

      // VAN 에러 체크
      if (isVanError(parsedData)) {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: getVanErrorMessage(parsedData),
        });
        return; // 서버 요청 하지 않음
      }

      mutateCustomerMiddleSaleCancelPayment({
        ...param,
        requestPaymentReceiveData: parsedData,
      });
    });
  };

  /** VAN(단말) 취소 없이 서버 cancelPayment API만 호출 — 카드사 승인은 별도 처리 필요할 수 있음 */
  const cancelPaymentCardApiOnly = (param: SaleCancelPaymentType) => {
    mutateCustomerMiddleSaleCancelPayment(param);
  };

  // 현금 결제 취소
  const cancelPaymentCash = (param: SaleCancelPaymentType) => {
    const hasReceipt = param.requestPaymentReceiveData?.approvalNumber;

    if (hasReceipt) {
      // 현금영수증 발급된 경우 → D4로 취소 요청
      // ⚠️ 중요: approvalDateTime은 DB에 저장되지 않음
      // VAN 응답에서 YYMMDDhhmmss 형식으로 오지만, DB에 저장될 때는 현재시간(YYYY-MM-DD HH:mm:ss)으로 변환됨
      // 따라서 item.payDate는 DB 기록시각이므로 D4 취소 요청에 사용 불가
      // D4 취소는 승인번호와 금액만으로 처리 가능 (일시는 선택사항)

      mutateAsyncRequestToVan({
        sendbuf: taxReceiptCancelRequestSendbuf(
          param.requestPaymentReceiveData?.approvalNumber as string,
          param.requestPaymentReceiveData?.approvalDateTime
            ? dayjs(
                param.requestPaymentReceiveData.approvalDateTime as string,
              ).format('YYMMDD')
            : '',
          param.requestPaymentReceiveData?.totalAmount as string,
          (param.paidAmountNoTax as number) ?? 0,
          (param.paidAmountTax as number) ?? 0,
        ),
      }).then((res) => {
        const parsedData = parseRawResponse(res.data as unknown as string);

        // VAN 에러 체크
        if (isVanError(parsedData)) {
          handleModal({
            isOpen: true,
            type: 'alert',
            contents: getVanErrorMessage(parsedData),
          });
          return; // 서버 요청 하지 않음
        }

        mutateCustomerMiddleSaleCancelPayment({
          ...param,
          requestPaymentReceiveData: parsedData,
        });
      });
    } else {
      // 현금영수증 미발급 → 기존 로직 유지
      mutateCustomerMiddleSaleCancelPayment({
        ...param,
        requestPaymentReceiveData: null,
      });
    }
  };

  return {
    cancelPaymentCard,
    cancelPaymentCardApiOnly,
    cancelPaymentCash,
  };
}
