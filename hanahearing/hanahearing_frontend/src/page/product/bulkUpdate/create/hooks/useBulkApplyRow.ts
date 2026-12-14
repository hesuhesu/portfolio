import { useRef, useState } from 'react';
import {
  BulkApplyFieldKey,
  BulkApplyRowState,
  createEmptyBulkApplyRowState,
  toggleBulkApplyEnabledField,
} from '../../interface/bulkApplyRow';
import { BulkUpdateFieldFormState } from '../../interface/create';

/**
 * 등록/수정 화면의 일괄적용 템플릿 행.
 * 입력 중에는 아래 상품 행을 바꾸지 않는다. 체크된 컬럼 반영은 즉시적용/예약 제출 시 merge 한다.
 */
export function useBulkApplyRow() {
  const [visible, setVisible] = useState(false);
  const [row, setRow] = useState<BulkApplyRowState>(
    createEmptyBulkApplyRowState,
  );
  const rowRef = useRef(row);
  rowRef.current = row;

  /** 이미 있으면 중복 추가하지 않음 */
  const showRow = () => {
    setVisible(true);
  };

  /** 비교용 템플릿 행만 제거. 상품 행 값은 그대로 둔다 */
  const hideRow = () => {
    setVisible(false);
    const empty = createEmptyBulkApplyRowState();
    setRow(empty);
    rowRef.current = empty;
  };

  const toggleField = (key: BulkApplyFieldKey, checked: boolean) => {
    const prev = rowRef.current;
    const next: BulkApplyRowState = {
      ...prev,
      enabledFields: toggleBulkApplyEnabledField(
        prev.enabledFields,
        key,
        checked,
      ),
    };
    setRow(next);
    rowRef.current = next;
  };

  const updateFieldForm = (
    fieldForm: BulkUpdateFieldFormState,
    _changedKeys: BulkApplyFieldKey[],
  ) => {
    const prev = rowRef.current;
    const next: BulkApplyRowState = { ...prev, fieldForm };
    setRow(next);
    rowRef.current = next;
  };

  /** 임시저장 복원 */
  const restoreRow = (next: BulkApplyRowState | null | undefined) => {
    if (!next) {
      setVisible(false);
      const empty = createEmptyBulkApplyRowState();
      setRow(empty);
      rowRef.current = empty;
      return;
    }
    setVisible(true);
    setRow(next);
    rowRef.current = next;
  };

  return {
    visible,
    row,
    showRow,
    hideRow,
    toggleField,
    updateFieldForm,
    restoreRow,
  };
}
