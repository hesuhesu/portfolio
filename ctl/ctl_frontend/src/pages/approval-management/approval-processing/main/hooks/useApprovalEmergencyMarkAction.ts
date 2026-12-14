/**
 * @file 승인 요청(REQUEST) 상태 긴급건 요청 — confirm + mutation 조립
 * @description 메인·검증 건 목록·상세 공용
 * @apis POST /api/approval/documents/{id}/emergency
 */
import { createElement, useCallback } from 'react';
import { useModal } from '../../../../../common/hooks/useModal';
import { usePostApprovalDocumentsIdEmergency } from '../../../../../hooks/승인처리/usePostApprovalDocumentsIdEmergency';

const MODAL_DEPTH = 1;

/** 승인 요청(REQUEST) 건 긴급건 요청 confirm → API */
export const useApprovalEmergencyMarkAction = () => {
  const { handleModal } = useModal();
  const { mutate: postEmergency, isPending } =
    usePostApprovalDocumentsIdEmergency(MODAL_DEPTH);

  const confirmMarkEmergency = useCallback(
    (documentId?: number | null) => {
      if (documentId == null) return;

      handleModal({
        isOpen: true,
        type: 'select',
        title: '긴급 처리',
        contents: createElement(
          'p',
          { className: 'modal_text' },
          '긴급 건으로 지정합니다. 결재 담당자에게 메일 알람이 발송됩니다.',
          createElement('br'),
          '계속하시겠습니까?',
        ),
        btnText: '긴급 처리',
        btnText2: '취소',
        callback: () => postEmergency({ id: documentId }),
        depth: MODAL_DEPTH,
      });
    },
    [handleModal, postEmergency],
  );

  return {
    confirmMarkEmergency,
    isEmergencyPending: isPending,
  };
};
