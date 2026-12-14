import { useState, useEffect, useCallback } from 'react';
import { useModal } from '../../../../../../common/hooks/useModal';

interface UseAudiogramModalProps {
  mode: 'view' | 'edit';
  entryMode: 'chart' | 'add';
}

interface UseAudiogramModalReturn {
  editMode: 'view' | 'edit';
  setEditMode: (mode: 'view' | 'edit') => void;
  handleModal: ReturnType<typeof useModal>['handleModal'];

  // 조회모달 푸터 수정버튼
  handleEditInViewFooter: () => void;

  // 수정모달 푸터 취소버튼
  handleCancelInEditFooter: () => void;
}

export function useAudiogramModal({
  mode,
  entryMode,
}: UseAudiogramModalProps): UseAudiogramModalReturn {
  const [editMode, setEditMode] = useState(mode);
  const { handleModal, resetModal } = useModal();

  useEffect(() => {
    setEditMode(mode);
  }, [mode]);

  const handleEditInViewFooter = useCallback(() => {
    setEditMode('edit');
  }, []);

  const handleCancelInEditFooter = useCallback(() => {
    if (entryMode === 'chart') {
      setEditMode('view');
    }
  }, [entryMode]);

  return {
    editMode,
    setEditMode,
    handleModal,
    handleEditInViewFooter,
    handleCancelInEditFooter,
  };
}

export default useAudiogramModal;
