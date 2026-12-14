import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../../../../common/hooks/useModal';
import { RepairRequestPaymentType } from '../../../../../../repair/interface';
import { useParams } from 'react-router-dom';
import { useCustomerDetailCommonData } from '../../../../features/CustomerDetailCommonDataProvider';
import useRequestToVan from '../useRequestToVan';
import { postRepairRequestPaymentApi } from '../../../../../../../api/repair';
import { parseCardResponse } from '../../../utils/parseCardResponse';
import { parseCashReceiptResponse } from '../../../utils/parseCashReceiptResponse';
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

type RepairPaymentAttemptMeta = {
  correlationId: string;
  vanRequestedAt: string;
  startedAtMs: number;
  sendbuf?: string;
};

export default function useRepairPaymentRequest(successCallback: () => any) {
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
    cancelRequestSendbuf,
    taxReceiptRequestSendbuf,
  } = useRequestToVan();

  // ✓ 생명주기 관리
  const abortCalledRef = useRef(false); // VAN 취소 호출 여부
  const isMountedRef = useRef(true); // 컴포넌트 마운트 상태
  const attemptMetaRef = useRef<RepairPaymentAttemptMeta | null>(null);

  // ✓ Cleanup
  useEffect(() => {
    return () => {
      isMountedRef.current = false;
      abortCalledRef.current = false;
    };
  }, []);

  const buildFailLogContext = (
    param: RepairRequestPaymentType,
    phase: VanFailLogContext['phase'],
    sendbuf?: string,
  ): VanFailLogContext => {
    const attempt = attemptMetaRef.current ?? createVanPaymentAttempt();
    return {
      correlationId: attempt.correlationId,
      domainType: 'REPAIR',
      phase,
      repairId: param.repairId,
      franchiseId,
      customerId: customerId ? Number(customerId) : undefined,
      paymentType: param.paymentType,
      paidAmount: param.paidAmount,
      paidAmountTax: param.paidAmountTax,
      paidAmountNoTax: param.paidAmountNoTax,
      installmentMonth: param.installmentMonth,
      clientSource: 'DESKTOP',
      vanRequestedAt: attempt.vanRequestedAt,
      requestPayload: sendbuf,
    };
  };

  // 단말기 결제 성공 후 스프링 서버에서 에러 발생 시 단말기 결제 취소(결제 중단)
  const abortRequestPayment = (variables: RepairRequestPaymentType) => {
    // ✓ unmount되었거나 이미 호출된 경우 무시
    if (!isMountedRef.current || abortCalledRef.current) {
      console.log(
        '[Payment] Abort skipped - component unmounted or already aborted',
      );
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
      console.log(
        '[Payment] Executing VAN abort for transaction:',
        rData.uniqueTransactionId,
      );

      const sendbuf = cancelRequestSendbuf(
        rData.uniqueTransactionId as string,
        rData.installmentMonth as string,
        variables.paidAmountNoTax as number,
        variables.paidAmountTax as number,
        rData.approvalNumber as string,
        (rData.approvalDateTime || '').substring(0, 6),
      );

      mutateRequestToVan({
        sendbuf,
        failLogContext: buildFailLogContext(variables, 'ABORT', sendbuf),
      });
    }
  };

  // 스프링 서버에 결과 송신
  const {
    mutate: mutateCustomerMiddleRepairRequestPayment,
    mutateAsync: mutateAsyncCustomerMiddleRepairRequestPayment,
  } = useMutation({
    mutationFn: (param: RepairRequestPaymentType) =>
      postRepairRequestPaymentApi(param),
    onSuccess: (res, variables) => {
      // ✓ unmount 체크
      // if (!isMountedRef.current) {
      //   console.log('[Payment] Success callback skipped - component unmounted');
      //   return;
      // }

      const data = res.data;
      if (data.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: data.message,
          closeAction: () => {
            // if (!isMountedRef.current) return; // ✓ 추가 안전장치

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
            qc.invalidateQueries({
              queryKey: ['postScheduleCard'],
              refetchType: 'active',
            });

            commonDataNavigation(
              defaultNavigateUrl === 'customer/management'
                ? `${defaultNavigateUrl}/${customerId}`
                : `${defaultNavigateUrl}`,
              {
                ...commonData,
                rp: variables.repairId,
                date: variables.repairDate,
              },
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
        console.log('[Payment] Error callback skipped - component unmounted');
        return;
      }

      const data = err.data;

      console.error('[Payment] Error:', err);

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
  const requestPaymentCard = (param: RepairRequestPaymentType) => {
    if (!isMountedRef.current) return; // ✓ mount 체크
    abortCalledRef.current = false; // ✓ 새 결제 시작 시 초기화

    const attempt = createVanPaymentAttempt();
    attemptMetaRef.current = attempt;

    const sendbuf = paymentRequestSendbuf(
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

      mutateCustomerMiddleRepairRequestPayment({
        ...param,
        requestPaymentReceiveData: parsedData,
        correlationId: attempt.correlationId,
        clientSource: 'DESKTOP',
      } as RepairRequestPaymentType);
    });
  };

  // 현금 결제(단말기 생략)
  const requestPaymentCash = (param: RepairRequestPaymentType) => {
    abortCalledRef.current = false;
    const attempt = createVanPaymentAttempt();
    attemptMetaRef.current = attempt;

    mutateCustomerMiddleRepairRequestPayment({
      ...param,
      requestPaymentReceiveData: null,
      correlationId: attempt.correlationId,
      clientSource: 'DESKTOP',
    } as RepairRequestPaymentType);
  };

  // 현금 결제 + 현금영수증
  const requestPaymentCashTaxReceipt = (param: RepairRequestPaymentType) => {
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

      mutateCustomerMiddleRepairRequestPayment({
        ...param,
        requestPaymentReceiveData: parsedData,
        correlationId: attempt.correlationId,
        clientSource: 'DESKTOP',
      } as RepairRequestPaymentType);
    });
  };

  return {
    requestPaymentCard,
    requestPaymentCash,
    requestPaymentCashTaxReceipt,
  };
}
