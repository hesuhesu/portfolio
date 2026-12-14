import useRequestToVan from '../useRequestToVan';
import { useModal } from '../../../../../../../common/hooks/useModal';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { postSaleRequestPaymentApi } from '../../../../../../../api/sale';
import { useCustomerDetailCommonData } from '../../../../features/CustomerDetailCommonDataProvider';
import { parseCardResponse } from '../../../utils/parseCardResponse';
import { parseCashReceiptResponse } from '../../../utils/parseCashReceiptResponse';
import { SaleRequestPaymentType } from '../../../../../../sales/interface';
import { useEffect, useRef } from 'react';
import { getVanErrorMessage, isVanError } from '../../../utils/vanErrorHandler';
import {
  createVanPaymentAttempt,
  durationMsFrom,
  logVanPaymentFail,
  VanFailLogContext,
} from '../../../../../../../common/utils/vanPaymentFailLog';
import { useAtomValue } from 'jotai';
import { franchiseIdAtom } from '../../../../../../../common/state';

type SalePaymentAttemptMeta = {
  correlationId: string;
  vanRequestedAt: string;
  startedAtMs: number;
  sendbuf?: string;
};

export default function useSalePaymentRequest(successCallback: () => any) {
  const { handleModal } = useModal();
  const qc = useQueryClient();
  const { id: customerId } = useParams();
  const franchiseId = useAtomValue(franchiseIdAtom) ?? undefined;

  const {
    commonData,
    setCommonData,
    commonDataNavigation,
    defaultNavigateUrl,
  } = useCustomerDetailCommonData();

  const {
    mutateRequestToVan,
    mutateAsyncRequestToVan,
    paymentRequestSendbuf,
    paymentRequestSendbuf2,
    cancelRequestSendbuf,
    cancelRequestSendbuf2,
    taxReceiptRequestSendbuf,
  } = useRequestToVan();

  // ✓ 생명주기 관리
  const abortCalledRef = useRef(false); // VAN 취소 호출 여부
  const isMountedRef = useRef(true); // 컴포넌트 마운트 상태
  const attemptMetaRef = useRef<SalePaymentAttemptMeta | null>(null);

  // ✓ Cleanup
  useEffect(() => {
    return () => {
      isMountedRef.current = false;
      abortCalledRef.current = false;
    };
  }, []);

  const buildFailLogContext = (
    param: SaleRequestPaymentType,
    phase: VanFailLogContext['phase'],
    sendbuf?: string,
  ): VanFailLogContext => {
    const attempt = attemptMetaRef.current ?? createVanPaymentAttempt();
    return {
      correlationId: attempt.correlationId,
      domainType: 'SALE',
      phase,
      saleId: param.saleId,
      franchiseId,
      customerId: customerId ? Number(customerId) : undefined,
      paymentType: param.paymentType,
      paidAmount: param.paidAmount,
      paidAmountTax: param.paidAmountTax,
      paidAmountNoTax: param.paidAmountNoTax,
      installmentMonth: param.installmentMonth,
      clientSource: 'MOBILE',
      vanRequestedAt: attempt.vanRequestedAt,
      requestPayload: sendbuf,
    };
  };

  // 단말기 결제 성공 후 스프링 서버에서 에러 발생 시 단말기 결제 취소(결제 중단)
  const abortRequestPayment = (variables: SaleRequestPaymentType) => {
    // ✓ unmount되었거나 이미 호출된 경우 무시
    if (!isMountedRef.current || abortCalledRef.current) {
      return;
    }

    const rData = variables.requestPaymentReceiveData;
    if (
      rData &&
      (rData.statusCode === '' ||
        rData.statusCode === '1' ||
        rData.statusCode === 'A')
    ) {
      abortCalledRef.current = true; // ✓ 플래그 설정

      const sendbuf = cancelRequestSendbuf2(
        rData.uniqueTransactionId as string,
        rData.installmentMonth as string,
        // rData.totalAmount as string,
        variables.paidAmountNoTax as number,
        variables.paidAmountTax as number,
        rData.approvalNumber as string,
        rData.approvalDateTime as string,
      );

      mutateRequestToVan({
        sendbuf,
        failLogContext: buildFailLogContext(variables, 'ABORT', sendbuf),
      });
    }
  };

  // 스프링 서버에 결과 송신
  const {
    mutate: mutateCustomerMiddleSaleRequestPayment,
    mutateAsync: mutateAsyncCustomerMiddleSaleRequestPayment,
  } = useMutation({
    mutationFn: (param: SaleRequestPaymentType) =>
      postSaleRequestPaymentApi(param),
    onSuccess: (res, variables) => {
      // ✓ unmount 체크
      if (!isMountedRef.current) {
        return;
      }

      const data = res.data;

      if (data.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: data.message,
          closeAction: () => {
            if (!isMountedRef.current) return; // ✓ 추가 안전장치

            successCallback();

            // ✓ 활성 쿼리만 refetch
            qc.invalidateQueries({
              queryKey: ['getCustomerCustomerId'],
              refetchType: 'active',
            });
            qc.invalidateQueries({
              queryKey: ['getCustomerMiddleCard'],
              refetchType: 'active',
            });

            commonDataNavigation(
              defaultNavigateUrl === 'customer/management'
                ? `${defaultNavigateUrl}/${customerId}`
                : `${defaultNavigateUrl}`,
              commonData,
              false,
            );
          },
        });
      } else {
        // BE가 BE_PERSIST를 남기므로 FE echo는 correlation만 참고용으로 생략
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: data.message,
          // abort(결제 된거 취소)
          closeAction: () => abortRequestPayment(variables),
        });
      }
    },
    onError: (err: any, variables) => {
      // ✓ unmount 체크
      if (!isMountedRef.current) {
        return;
      }

      const data = err.data;

      handleModal({
        isOpen: true,
        type: 'alert',
        contents: data.message,
        // abort(결제 된거 취소)
        closeAction: () => abortRequestPayment(variables),
      });
    },
  });

  // 신용카드 결제
  const requestPaymentCard = (param: SaleRequestPaymentType) => {
    if (!isMountedRef.current) return; // ✓ mount 체크
    abortCalledRef.current = false; // ✓ 새 결제 시작 시 초기화

    const attempt = createVanPaymentAttempt();
    attemptMetaRef.current = attempt;

    const sendbuf = paymentRequestSendbuf2(
      param.paidAmountTax as number,
      param.paidAmountNoTax as number,
      param.installmentMonth,
    );
    attemptMetaRef.current.sendbuf = sendbuf;

    mutateAsyncRequestToVan({
      sendbuf,
      failLogContext: buildFailLogContext(param, 'VAN_REQUEST', sendbuf),
    }).then((res) => {
      if (!isMountedRef.current) return; // ✓ mount 체크

      const respondedAt = new Date().toISOString();
      const parsedData = parseCardResponse(res.data as unknown as string);

      // VAN 에러 체크
      if (isVanError(parsedData)) {
        logVanPaymentFail({
          ...buildFailLogContext(param, 'VAN_RESPONSE', sendbuf),
          phase: 'VAN_RESPONSE',
          vanRespondedAt: respondedAt,
          durationMs: durationMsFrom(attempt.startedAtMs),
          vanStatusCode: parsedData?.statusCode,
          vanRejectCode: parsedData?.rejectCode,
          approvalNumber: parsedData?.approvalNumber,
          uniqueTransactionId: parsedData?.uniqueTransactionId,
          responsePayload: JSON.stringify(parsedData),
          errorMessage: getVanErrorMessage(parsedData),
          logSource: 'FE',
        });
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: getVanErrorMessage(parsedData),
        });
        return; // 서버 요청 하지 않음
      }

      mutateCustomerMiddleSaleRequestPayment({
        ...param,
        requestPaymentReceiveData: parsedData,
        correlationId: attempt.correlationId,
        clientSource: 'MOBILE',
      } as SaleRequestPaymentType);
    });
  };

  // 현금 결제(단말기 생략)
  const requestPaymentCash = (param: SaleRequestPaymentType) => {
    if (!isMountedRef.current) {
      return; // ✓ mount 체크
    }
    abortCalledRef.current = false; // ✓ 새 결제 시작 시 초기화
    const attempt = createVanPaymentAttempt();
    attemptMetaRef.current = attempt;

    mutateCustomerMiddleSaleRequestPayment({
      ...param,
      requestPaymentReceiveData: null,
      correlationId: attempt.correlationId,
      clientSource: 'MOBILE',
    } as SaleRequestPaymentType);
  };

  // 현금 결제(단말기 생략) + 현금영수증
  const requestPaymentCashTaxReceipt = (param: SaleRequestPaymentType) => {
    if (!isMountedRef.current) return; // ✓ mount 체크
    abortCalledRef.current = false; // ✓ 새 결제 시작 시 초기화

    const attempt = createVanPaymentAttempt();
    attemptMetaRef.current = attempt;

    const sendbuf = taxReceiptRequestSendbuf(
      param.paidAmountNoTax as number, // 면세 금액
      param.paidAmountTax as number, // 과세 금액
    );
    attemptMetaRef.current.sendbuf = sendbuf;

    mutateAsyncRequestToVan({
      sendbuf,
      failLogContext: buildFailLogContext(param, 'VAN_REQUEST', sendbuf),
    }).then((res) => {
      if (!isMountedRef.current) return; // ✓ mount 체크

      const respondedAt = new Date().toISOString();
      const parsedData = parseCashReceiptResponse(
        res.data as unknown as string,
      );

      // VAN 에러 체크
      if (isVanError(parsedData)) {
        logVanPaymentFail({
          ...buildFailLogContext(param, 'VAN_RESPONSE', sendbuf),
          phase: 'VAN_RESPONSE',
          vanRespondedAt: respondedAt,
          durationMs: durationMsFrom(attempt.startedAtMs),
          vanStatusCode: parsedData?.statusCode,
          vanRejectCode: parsedData?.rejectCode,
          approvalNumber: parsedData?.approvalNumber,
          uniqueTransactionId: parsedData?.uniqueTransactionId,
          responsePayload: JSON.stringify(parsedData),
          errorMessage: getVanErrorMessage(parsedData),
          logSource: 'FE',
        });
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: getVanErrorMessage(parsedData),
        });
        return; // 서버 요청 하지 않음
      }

      mutateCustomerMiddleSaleRequestPayment({
        ...param,
        requestPaymentReceiveData: parsedData,
        correlationId: attempt.correlationId,
        clientSource: 'MOBILE',
      } as SaleRequestPaymentType);
    });
  };

  return {
    requestPaymentCard,
    requestPaymentCash,
    requestPaymentCashTaxReceipt,
  };
}
