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

  // 단말기에 보낼 결제 요청 파라미터
  const paymentRequestSendbuf = (
    paidAmount: number,
    installmentMonth: string,
  ) => {
    const amount = paidAmount ?? 0;
    const month = installmentMonth ?? '';
    return (
      'D1' +
      FS +
      FS +
      FS +
      month +
      FS +
      FS +
      FS +
      amount +
      FS +
      FS +
      FS +
      FS +
      FS
    );
  };

  // 단말기에 보낼 결제 요청 파라미터
  const paymentRequestSendbuf2 = (
    // paidAmount: number,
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
    paidAmountNoTax: number, // 면세 금액
    paidAmountTax: number, // 과세 금액
  ) => {
    const noTax = paidAmountNoTax ?? 0;
    const tax = paidAmountTax ?? 0;
    const totalAmount = noTax + tax;

    console.log('D3 현금영수증 요청:');
    console.log('  면세금액:', noTax);
    console.log('  과세금액:', tax);
    console.log('  총금액:', totalAmount);

    return (
      'D3' +
      FS +
      FS + // No 4: Taxpoint type (공백 = 단말기 입력)
      '@' + // No 6: WCC (고정값 @)
      FS +
      FS + // No 8: 현금고객 식별번호 (공백)
      String(noTax) +
      FS + // No 10: 면세금액
      String(tax) +
      FS + // No 12: 과세금액
      String(totalAmount).padStart(9, ' ') +
      FS + // No 14: 총판매금액 (9자리 고정)
      ' ' +
      FS + // No 16: 취소사유 (공백)
      '      ' +
      FS + // No 18: 원거래일자 (공백 6자리)
      '            ' +
      FS + // No 20: 승인번호 (공백 12자리)
      FS // No 22: CATID Information (공백)
    );
  };

  // 단말기에 보낼 현금영수증 취소 요청 파라미터 (D4: 현금영수증 취소 요청)
  const taxReceiptCancelRequestSendbuf = (
    approvalNumber: string, // 영수증승인번호
    approvalDateTime: string, // 일자 (YYMMDD format)
    totalAmount: string, // 결제금액
    amountNoTax: number = 0, // 면세금액 (면세판매처)
    amountTax: number = 0, // 과세금액
  ) => {
    return (
      'D4' + // Position 2: Command code (D4 = 현금영수증 취소 요청)
      FS +
      '' + // Position 4: Service Code (공백 = 단말기 입력)
      FS +
      '@' + // Position 6: WCC (고정값 "@")
      FS +
      '' + // Position 8: 현금고객 식별번호 (공백 = 단말기 입력)
      FS +
      String(amountNoTax ?? 0) + // Position 10: 면세금액 (면세판매처에서만 사용)
      FS +
      String(amountTax ?? 0) + // Position 12: 과세금액 (부가세 포함)
      FS +
      (totalAmount ?? '') + // Position 14: 총판매금액 (부가세 포함)
      FS +
      ' ' + // Position 16: 취소사유 (승인시 공백)
      FS +
      (approvalDateTime ?? '') + // Position 18: 원거래일자 (승인시 공백, 취소시 YYMMDD)
      FS +
      (approvalNumber ?? '') + // Position 20: 승인번호 (승인시 공백, 취소시 승인번호)
      FS +
      FS
    );
  };

  // 단말기에 보낼 결제 취소 파라미터
  const cancelRequestSendbuf = (
    uniqueTransactionId: string,
    installmentMonth: string,
    totalAmount: string,
    approvalNumber: string,
    approvalDateTime: string,
  ) => {
    const uid = uniqueTransactionId ?? '';
    const month = installmentMonth ?? '';
    const total = totalAmount ?? '';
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
      FS +
      FS +
      total +
      FS +
      approvalNo +
      FS +
      approvalDt +
      FS +
      FS +
      FS
    );
  };

  const cancelRequestSendbuf2 = (
    uniqueTransactionId: string,
    installmentMonth: string,
    // totalAmount: string,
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
    paymentRequestSendbuf2,
    cancelRequestSendbuf,
    cancelRequestSendbuf2,
    taxReceiptRequestSendbuf,
    taxReceiptCancelRequestSendbuf,
  };
}
