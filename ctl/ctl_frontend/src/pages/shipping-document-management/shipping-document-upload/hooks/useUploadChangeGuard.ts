/**

 * @file 선적서류 업로드 — 업로드 목록 있을 때 변경 전 확인

 * @description 업체 변경 시 handleModal(select) — 확인 시에만 목록 초기화 후 state 갱신

 * @see CustomSelectPublish value(controlled) — 취소 시 셀렉트 표시값 유지

 */

import { useCallback } from 'react';

import { useModal } from '../../../../common/hooks/useModal';

const MODAL_DEPTH = 1;

const DEFAULT_CONFIRM_MESSAGE =
  '업로드한 파일이 있습니다. 업체를 변경하면 목록이 초기화됩니다. 계속하시겠습니까?';

/**

 * 업로드 파일이 있으면 확인 모달 — 확인 시 clear 후 action 실행

 */

export const useUploadChangeGuard = (
  hasUploadedFiles: boolean,

  onClearUploads: () => void,
) => {
  const { handleModal } = useModal();

  const confirmChange = useCallback(
    (action: () => void, message = DEFAULT_CONFIRM_MESSAGE) => {
      if (!hasUploadedFiles) {
        action();

        return;
      }

      handleModal({
        isOpen: true,

        type: 'select',

        title: '알림',

        contents: message,

        btnText: '확인',

        btnText2: '취소',

        callback: () => {
          onClearUploads();

          action();
        },

        depth: MODAL_DEPTH,
      });
    },

    [hasUploadedFiles, onClearUploads, handleModal],
  );

  return { confirmChange };
};
