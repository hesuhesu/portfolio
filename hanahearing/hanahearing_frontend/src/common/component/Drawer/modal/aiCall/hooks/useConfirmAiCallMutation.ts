import {
  useMutation,
  useQueryClient,
  type QueryClient,
} from '@tanstack/react-query';
import { useCallback } from 'react';
import { getCustomerCustomerIdApi } from '../../../../../../api/customer';
import {
  postCustomerCallAiConfirmApi,
  type CallAiConfirmPayload,
  type CallAiConfirmResult,
  type CallAiPendingDetail,
} from '../../../../../../api/customer/callAi';
import type { ModalStateType } from '../../../../../component/modal/interface';
import type {
  AICallPageDraftState,
  AICallPageItem,
  ApiErrorShape,
} from '../interface';
import { validateCurrentPage } from '../utils/validation';

export type SaveAiCallInput = {
  page: AICallPageItem | null;
  state: AICallPageDraftState | null;
  detail: CallAiPendingDetail | undefined;
  franchiseId: number;
  franchiseName: string;
  managerId: number;
  managerName: string;
  /** 고객 상세 Reserve/Consultation 과 동일 — true 면 예약문자 발송 스킵 */
  isSkipSend?: boolean;
};

type Options = {
  modalDepth: number;
  handleModal: (props: ModalStateType) => void;
};

type CustomerPhoneCache =
  | { data?: { result?: { customerPhoneNumberList?: unknown[] } } }
  | { customerPhoneNumberList?: unknown[] };

/** 고객 상세와 동일: 등록 연락처 유무로 예약문자 발송 여부를 결정한다. */
const customerHasRegisteredPhone = async (
  customerId: number,
  queryClient: QueryClient,
): Promise<boolean> => {
  const cached = queryClient.getQueryData([
    'getCustomerCustomerId',
    customerId,
  ]) as CustomerPhoneCache | undefined;

  const cachedList =
    (cached as { data?: { result?: { customerPhoneNumberList?: unknown[] } } })
      ?.data?.result?.customerPhoneNumberList ??
    (cached as { customerPhoneNumberList?: unknown[] })
      ?.customerPhoneNumberList;

  if (Array.isArray(cachedList)) {
    return cachedList.length > 0;
  }

  const res = await getCustomerCustomerIdApi(customerId);
  const phoneList = res?.data?.result?.customerPhoneNumberList;
  return Array.isArray(phoneList) && phoneList.length > 0;
};

/** AI 통화 pending 확인 저장 — 검증·invalidate·완료 모달은 훅에서 처리한다. */
export const useConfirmAiCallMutation = ({
  modalDepth,
  handleModal,
}: Options) => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (input: SaveAiCallInput) => {
      const {
        page,
        state,
        detail,
        franchiseId,
        franchiseName,
        managerId,
        managerName,
        isSkipSend = false,
      } = input;
      if (!page || !state || !detail) {
        throw new Error('저장할 페이지 데이터가 없습니다.');
      }
      const resolvedCustomerId =
        state.resolvedCustomerId ?? Number(detail.customerId ?? 0);
      if (!resolvedCustomerId) {
        throw new Error('고객을 선택해주세요.');
      }

      const reservationDraft = {
        ...state.reserveDraft,
        customerId: resolvedCustomerId,
        franchiseId,
        franchiseName,
        managerId,
        managerName,
        isSkipSend,
      };
      const consultationDraft = {
        ...state.consultationDraft,
        customerId: resolvedCustomerId,
        franchiseId,
        franchiseName,
        managerId,
        managerName,
        hearingAidInfoId:
          state.consultationDraft.hearingAidInfoId ||
          (state.reserveDraft.hearingAidIdList ?? []).join('|'),
        isSkipSend,
      };

      const payload: CallAiConfirmPayload = {
        // 현재 페이지 타입에 맞춰 예약/상담 저장 플래그를 분기한다.
        saveReservation: page.type === 'reservation',
        saveConsultation: page.type === 'consultation',
        reservationDraft: reservationDraft as Record<string, unknown>,
        consultationDraft: consultationDraft as Record<string, unknown>,
      };

      if (
        Number(detail.customerId ?? 0) !== resolvedCustomerId ||
        state.resolutionType === 'EXISTING'
      ) {
        // 기존 고객 재지정 케이스만 resolutionType/selectedCustomerId를 명시한다.
        payload.resolutionType = 'EXISTING';
        payload.selectedCustomerId = resolvedCustomerId;
      }

      return postCustomerCallAiConfirmApi(page.requestId, payload);
    },
    onSuccess: (res) => {
      if (res?.data?.code !== '0000') {
        throw new Error(res?.data?.message ?? '저장에 실패했습니다.');
      }
      // 성공 후 목록 재조회로 부분 확정 페이지는 제외되고, 연관 화면도 무효화한다.
      void Promise.all([
        queryClient.invalidateQueries({ queryKey: ['callAiPendingList'] }),
        queryClient.invalidateQueries({ queryKey: ['getCustomerMiddleCard'] }),
        queryClient.invalidateQueries({ queryKey: ['postMainpageCalendar'] }),
        queryClient.invalidateQueries({ queryKey: ['postScheduleCalendar'] }),
      ]);
      const result = res?.data?.result as CallAiConfirmResult | undefined;
      let contents = '현재 페이지 저장이 완료되었습니다.';
      if (
        result?.googleSheetUpdated === true &&
        result.googleSheetRowNumber != null
      ) {
        contents += `\n\n구글 시트 문의 기록이 업데이트되었습니다.\n${result.googleSheetRowNumber}번째 줄`;
      }
      handleModal({
        isOpen: true,
        type: 'confirm',
        depth: modalDepth + 1,
        contents,
      });
    },
    onError: (error: unknown) => {
      const typedError = error as ApiErrorShape;
      // 서버 메시지 우선, 없으면 공통 폴백 메시지를 사용한다.
      handleModal({
        isOpen: true,
        type: 'alert',
        depth: modalDepth + 1,
        contents:
          typedError?.response?.data?.message ??
          typedError?.data?.message ??
          typedError?.message ??
          '저장 중 오류가 발생했습니다.',
      });
    },
  });

  const save = useCallback(
    (input: SaveAiCallInput) => {
      // 전송 전에 페이지 타입별 필수값을 먼저 검증한다.
      const message = validateCurrentPage(input.page, input.state);
      if (message) {
        handleModal({
          isOpen: true,
          type: 'alert',
          depth: modalDepth + 1,
          contents: message,
        });
        return;
      }

      const resolvedCustomerId =
        input.state?.resolvedCustomerId ??
        Number(input.detail?.customerId ?? 0);

      // 고객 상세 Reserve/Consultation 과 동일: 연락처 없으면 문자 스킵 확인 후 저장
      const saveCore = (isSkipSend: boolean) => {
        mutation.mutate({ ...input, isSkipSend });
      };

      void (async () => {
        let hasPhone = false;
        if (resolvedCustomerId > 0) {
          try {
            hasPhone = await customerHasRegisteredPhone(
              resolvedCustomerId,
              queryClient,
            );
          } catch {
            hasPhone = Boolean(
              input.state?.selectedCustomer?.defaultNumber?.trim(),
            );
          }
        }

        if (!hasPhone) {
          handleModal({
            isOpen: true,
            type: 'warning',
            depth: modalDepth + 1,
            contents:
              '등록된 연락처가 없어 예약 문자가 발송되지 않습니다. 진행하시겠습니까?',
            callback: () => {
              saveCore(true);
            },
          });
          return;
        }

        saveCore(false);
      })();
    },
    [handleModal, modalDepth, mutation, queryClient],
  );

  return { save, isPending: mutation.isPending };
};
