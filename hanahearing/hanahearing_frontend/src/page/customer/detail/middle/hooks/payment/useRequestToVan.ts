import { useMutation } from '@tanstack/react-query';
import { generateEncodedData } from '../../utils/generateEncodedData';
import { postSaleRequestToVanApi } from '../../../../../../api/sale';
import { useModal } from '../../../../../../common/hooks/useModal';
import {
  logVanPaymentFail,
  durationMsFrom,
  VanFailLogContext,
} from '../../../../../../common/utils/vanPaymentFailLog';

const FS = String.fromCharCode(0x1c);

export type RequestToVanMutationInput = {
  sendbuf: string;
  failLogContext?: VanFailLogContext;
};

export default function useRequestToVan() {
  const { handleModal } = useModal();

  // 단말기로 요청 전송
  const {
    mutate: mutateRequestToVan,
    mutateAsync: mutateAsyncRequestToVan,
    data: mutateData,
  } = useMutation({
    mutationFn: (data: RequestToVanMutationInput) => {
      const sanitized = data.sendbuf
        .replace(/null/g, '')
        .replace(/undefined/g, '');
      const encodedData = generateEncodedData(sanitized);
      return postSaleRequestToVanApi(encodedData);
    },
    retry: false,
    onSuccess: () => {},
    onError: (err: any, variables) => {
      console.error('error: ', err);

      const ctx = variables?.failLogContext;
      if (ctx) {
        const respondedAt = new Date().toISOString();
        const startedAtMs = ctx.vanRequestedAt
          ? Date.parse(ctx.vanRequestedAt)
          : undefined;
        logVanPaymentFail({
          correlationId: ctx.correlationId,
          phase: ctx.phase ?? 'VAN_REQUEST',
          domainType: ctx.domainType,
          saleId: ctx.saleId,
          experienceId: ctx.experienceId,
          repairId: ctx.repairId,
          franchiseId: ctx.franchiseId,
          customerId: ctx.customerId,
          paymentType: ctx.paymentType,
          paidAmount: ctx.paidAmount,
          paidAmountTax: ctx.paidAmountTax,
          paidAmountNoTax: ctx.paidAmountNoTax,
          installmentMonth: ctx.installmentMonth,
          clientSource: ctx.clientSource,
          vanRequestedAt: ctx.vanRequestedAt,
          vanRespondedAt: respondedAt,
          durationMs: durationMsFrom(
            Number.isFinite(startedAtMs) ? startedAtMs : undefined,
          ),
          requestPayload: ctx.requestPayload ?? variables.sendbuf,
          responsePayload:
            err?.data != null ? JSON.stringify(err.data) : undefined,
          errorMessage:
            err?.data?.message ||
            '단말기 연동 프로그램이 실행 중인지 확인해주세요.',
          logSource: 'FE',
        });
      }

      // 네트워크 에러 또는 응답이 없는 경우
      if (!err || !err.data) {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: '단말기 연동 프로그램이 실행 중인지 확인해주세요.',
        });
        return;
      }

      // 정상적인 에러 응답이 있는 경우
      const data = err.data;
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: data.message || '단말기 요청 중 오류가 발생했습니다.',
      });
    },
  });

  // 단말기에 보낼 결제 요청 파라미터 (D1: 카드 결제)
  const paymentRequestSendbuf = (
    paidAmountTax: number,
    paidAmountNoTax: number,
    installmentMonth: string,
  ) => {
    const noTax = paidAmountNoTax ?? 0;
    const tax = paidAmountTax ?? 0;
    const month = installmentMonth ?? '';
    return (
      'D1' +
      FS +
      FS +
      FS +
      month +
      FS +
      noTax +
      FS +
      tax +
      FS +
      (noTax + tax) +
      FS +
      FS +
      FS +
      FS +
      FS
    );
  };

  // 단말기에 보낼 현금영수증 요청 파라미터 (D3: 현금영수증 발급 요청)
  const taxReceiptRequestSendbuf = (
    paidAmountNoTax: number,
    paidAmountTax: number,
  ) => {
    const noTax = paidAmountNoTax ?? 0;
    const tax = paidAmountTax ?? 0;
    const totalAmount = noTax + tax;

    return (
      'D3' +
      FS +
      FS +
      '@' +
      FS +
      FS +
      String(noTax) +
      FS +
      String(tax) +
      FS +
      String(totalAmount).padStart(9, ' ') +
      FS +
      ' ' +
      FS +
      '      ' +
      FS +
      '            ' +
      FS +
      FS
    );
  };

  // 단말기에 보낼 현금영수증 취소 요청 파라미터 (D4: 현금영수증 취소 요청)
  const taxReceiptCancelRequestSendbuf = (
    approvalNumber: string,
    approvalDateTime: string,
    totalAmount: string,
    amountNoTax: number = 0,
    amountTax: number = 0,
  ) => {
    return (
      'D4' +
      FS +
      '' +
      FS +
      '@' +
      FS +
      '' +
      FS +
      String(amountNoTax ?? 0) +
      FS +
      String(amountTax ?? 0) +
      FS +
      (totalAmount ?? '') +
      FS +
      ' ' +
      FS +
      (approvalDateTime ?? '') +
      FS +
      (approvalNumber ?? '') +
      FS +
      FS
    );
  };

  // 단말기에 보낼 결제 취소 파라미터 (D2: 카드 취소)
  const cancelRequestSendbuf = (
    uniqueTransactionId: string,
    installmentMonth: string,
    amountNoTax: number,
    amountTax: number,
    approvalNumber: string,
    approvalDateTime: string,
  ) => {
    const uid = uniqueTransactionId ?? '';
    const month = installmentMonth ?? '';
    const noTax = amountNoTax ?? 0;
    const tax = amountTax ?? 0;
    const approvalNo = approvalNumber ?? '';
    const approvalDt = approvalDateTime ?? '';
    return (
      'D2' +
      FS +
      FS +
      uid +
      FS +
      month +
      FS +
      noTax +
      FS +
      tax +
      FS +
      (noTax + tax) +
      FS +
      approvalNo +
      FS +
      approvalDt +
      FS +
      FS +
      FS
    );
  };

  return {
    mutateRequestToVan,
    mutateAsyncRequestToVan,
    paymentRequestSendbuf,
    cancelRequestSendbuf,
    taxReceiptRequestSendbuf,
    taxReceiptCancelRequestSendbuf,
  };
}
