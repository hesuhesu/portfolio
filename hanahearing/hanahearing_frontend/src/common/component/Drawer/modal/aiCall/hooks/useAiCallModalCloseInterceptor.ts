import { useCallback } from 'react';
import type { ModalStateType } from '../../../../../component/modal/interface';
import type { PageType } from '../interface';
import { useRejectAiCallMutation } from './useRejectAiCallMutation';

type Args = {
  modalDepth: number;
  pageItemsLength: number;
  requestId: number | undefined;
  pageType: PageType | undefined;
  handleModal: (p: ModalStateType) => void;
  resetModal: (depth: number) => void;
  /** 거절 성공 후 다음(없으면 이전) 항목 인덱스로 이동 */
  navigateAfterReject: () => void;
};

/** 푸터 취소: 경고 확인 후 거절 mutation — 남은 항목이 있으면 다음·없으면 이전으로 이동, 없으면 닫기 */
export function useAiCallModalCloseInterceptor({
  modalDepth,
  pageItemsLength,
  requestId,
  pageType,
  handleModal,
  resetModal,
  navigateAfterReject,
}: Args) {
  const { rejectAsync } = useRejectAiCallMutation({
    handleModal,
    resetModal,
    navigateAfterReject,
  });

  const onRequestClose = useCallback(() => {
    if (pageItemsLength === 0 || requestId == null || pageType == null) {
      resetModal(modalDepth);
      return;
    }
    const typeLabel = pageType === 'reservation' ? '예약' : '상담';
    handleModal({
      isOpen: true,
      type: 'warning',
      depth: modalDepth + 1,
      title: '확인',
      contents: `현재 ${typeLabel} 검토를 거절 처리하시겠습니까? 저장하지 않은 내용은 반영되지 않습니다.`,
      // mutateAsync Promise를 반환해 CustomModal이 완료까지 대기 + 전역 스피너 연동
      callback: () =>
        rejectAsync({
          requestId,
          pageType,
          pageItemsLength,
          modalDepth,
        }),
    });
  }, [
    modalDepth,
    pageItemsLength,
    requestId,
    pageType,
    handleModal,
    resetModal,
    rejectAsync,
  ]);

  return { onRequestClose };
}
