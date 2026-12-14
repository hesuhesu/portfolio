import { useEffect, useRef, useState } from 'react';
import { useModal } from '../../../../../common/hooks/useModal';
import { BulkApplyRowState } from '../../interface/bulkApplyRow';
import { BulkUpdateTargetProductType } from '../../interface/create';
import { BulkUpdateScheduleFields } from '../../interface/schedule';
import {
  clearProductBulkUpdateDraft,
  getProductBulkUpdateDraft,
  hasProductBulkUpdateDraft,
  saveProductBulkUpdateDraft,
} from '../../utils/bulkUpdateDraftStorage';

type Options = {
  scheduleFallback: BulkUpdateScheduleFields;
  setDescription: (value: string) => void;
  setTargets: React.Dispatch<
    React.SetStateAction<BulkUpdateTargetProductType[]>
  >;
  setSelectedIds: React.Dispatch<React.SetStateAction<number[]>>;
  setPageNo: (page: number) => void;
  setScheduleForm: React.Dispatch<
    React.SetStateAction<BulkUpdateScheduleFields>
  >;
  restoreBulkApplyRow?: (row: BulkApplyRowState | null | undefined) => void;
};

/** 일괄적용 등록 임시저장 — 진입 시 복원 모달 + 저장 핸들러 */
export function useBulkUpdateDraftManagement({
  scheduleFallback,
  setDescription,
  setTargets,
  setSelectedIds,
  setPageNo,
  setScheduleForm,
  restoreBulkApplyRow,
}: Options) {
  const { handleModal } = useModal();
  const [draftChecked, setDraftChecked] = useState(false);
  // handleModal 참조 변경으로 effect가 다시 돌아도 모달 중복 방지
  const promptShownRef = useRef(false);

  // 페이지 진입 시 임시저장 있으면 불러오기 여부 모달
  useEffect(() => {
    if (draftChecked || promptShownRef.current) return;

    try {
      if (!hasProductBulkUpdateDraft()) {
        setDraftChecked(true);
        return;
      }

      const draftData = getProductBulkUpdateDraft(scheduleFallback);
      if (!draftData || draftData.targets.length === 0) {
        clearProductBulkUpdateDraft();
        setDraftChecked(true);
        return;
      }

      promptShownRef.current = true;
      const savedDate = new Date(draftData.savedAt).toLocaleString('ko-KR');
      handleModal({
        isOpen: true,
        title: '임시저장된 일괄적용',
        contents: `${savedDate}에 저장된 일괄적용 내용이 있습니다. 불러오시겠습니까?`,
        type: 'warning',
        callback: () => {
          setDescription(draftData.description);
          setTargets(draftData.targets);
          setSelectedIds([]);
          setPageNo(1);
          setScheduleForm(draftData.scheduleForm);
          restoreBulkApplyRow?.(draftData.bulkApplyRow);
          setDraftChecked(true);
        },
        // 「아니오」/닫기 → draft 삭제 (주문등록과 동일)
        closeAction: () => {
          clearProductBulkUpdateDraft();
          setDraftChecked(true);
        },
      });
    } catch (err) {
      console.error('Failed to check/load product bulk update draft:', err);
      clearProductBulkUpdateDraft();
      setDraftChecked(true);
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '임시저장을 불러오지 못했습니다.',
        type: 'error',
      });
    }
  }, [
    draftChecked,
    handleModal,
    scheduleFallback,
    setDescription,
    setTargets,
    setSelectedIds,
    setPageNo,
    setScheduleForm,
    restoreBulkApplyRow,
  ]);

  const handleTempSave = (
    description: string,
    targets: BulkUpdateTargetProductType[],
    scheduleForm: BulkUpdateScheduleFields,
    bulkApplyRow?: BulkApplyRowState | null,
  ) => {
    if (targets.length === 0) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '저장할 대상 상품이 없습니다.',
        type: 'alert',
      });
      return;
    }

    try {
      saveProductBulkUpdateDraft(
        description,
        targets,
        scheduleForm,
        bulkApplyRow,
      );
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '일괄적용 내용이 임시 저장되었습니다.',
        type: 'confirm',
      });
    } catch (err) {
      console.error('Failed to save product bulk update draft:', err);
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '임시저장에 실패했습니다.',
        type: 'error',
      });
    }
  };

  return { draftChecked, handleTempSave };
}
