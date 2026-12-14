import { useState, useEffect, useCallback } from 'react';
import { useModal } from '../../../../../../common/hooks/useModal';

interface UseAudiogramModalProps {
  mode: 'view' | 'edit';
}

interface UseAudiogramModalReturn {
  editMode: 'view' | 'edit';
  setEditMode: (mode: 'view' | 'edit') => void;
  handleModal: ReturnType<typeof useModal>['handleModal'];
  handleEditInViewFooter: () => void;
}

const VIEW_MODAL_CLASS = 'my_modal modal_926';
const EDIT_MODAL_CLASS = 'my_modal modal_1160';

export function useAudiogramModal({
  mode,
}: UseAudiogramModalProps): UseAudiogramModalReturn {
  const [editMode, setEditModeState] = useState(mode);
  const { handleModal, patchModal } = useModal();

  useEffect(() => {
    setEditModeState(mode);
  }, [mode]);

  // 조회↔수정은 같은 Inner 인스턴스에서 state만 전환 (contents 교체 시 mode prop 미변경으로 재진입 실패 방지)
  const setEditMode = useCallback(
    (next: 'view' | 'edit') => {
      setEditModeState(next);
      patchModal(1, {
        className: next === 'edit' ? EDIT_MODAL_CLASS : VIEW_MODAL_CLASS,
        modalSize: 'xl',
      });
    },
    [patchModal],
  );

  const handleEditInViewFooter = useCallback(() => {
    setEditMode('edit');
  }, [setEditMode]);

  return {
    editMode,
    setEditMode,
    handleModal,
    handleEditInViewFooter,
  };
}

export default useAudiogramModal;
