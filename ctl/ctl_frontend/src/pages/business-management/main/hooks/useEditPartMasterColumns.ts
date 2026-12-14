/**
 * @file 품목 컬럼 수정 모달 로직
 * @description 컬럼 정의 조회·추가·라벨 수정·삭제(영향 건수 확인) 일괄 저장
 * @apis GET/POST/PUT/DELETE /api/company/{companyId}/part-master/columns
 * @see EditPartMasterColumnsModal.tsx
 */
import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { getCompanyCompanyIdPartMasterColumnsColumnDefIdNonNullCountApi } from '../../../../apis/파트마스터';
import { useModal } from '../../../../common/hooks/useModal';
import { useDeleteCompanyCompanyIdPartMasterColumnsColumnDefId } from '../../../../hooks/파트마스터/useDeleteCompanyCompanyIdPartMasterColumnsColumnDefId';
import { useGetCompanyCompanyIdPartMasterColumns } from '../../../../hooks/파트마스터/useGetCompanyCompanyIdPartMasterColumns';
import { usePostCompanyCompanyIdPartMasterColumns } from '../../../../hooks/파트마스터/usePostCompanyCompanyIdPartMasterColumns';
import { usePutCompanyCompanyIdPartMasterColumnsColumnDefId } from '../../../../hooks/파트마스터/usePutCompanyCompanyIdPartMasterColumnsColumnDefId';
import {
  createEmptyPartMasterColumnDraft,
  getActivePartMasterColumnDrafts,
  hasDuplicatePartMasterColumnLabels,
  isProtectedPartMasterColumnDraft,
  mapApiColumnsToDrafts,
  PartMasterColumnDraft,
} from './partMasterColumns';

type UseEditPartMasterColumnsParams = {
  companyId: number;
  depth: number;
  onSaved?: () => void;
};

/** 컬럼 수정 모달 — API 연동·저장 오케스트레이션 */
export const useEditPartMasterColumns = ({
  companyId,
  depth,
  onSaved,
}: UseEditPartMasterColumnsParams) => {
  const qc = useQueryClient();
  const { alertModal, errorModal, handleModal, closeModal } = useModal();

  const { data: apiColumns = [], isFetched: isColumnsFetched } =
    useGetCompanyCompanyIdPartMasterColumns({
      companyId: String(companyId),
    });

  const { mutateAsync: postColumns, isPending: isPosting } =
    usePostCompanyCompanyIdPartMasterColumns(depth, { silentSuccess: true });
  const { mutateAsync: putColumn, isPending: isPutting } =
    usePutCompanyCompanyIdPartMasterColumnsColumnDefId(depth, {
      silentSuccess: true,
    });
  const { mutateAsync: deleteColumn, isPending: isDeleting } =
    useDeleteCompanyCompanyIdPartMasterColumnsColumnDefId(depth, {
      silentSuccess: true,
    });

  const [columns, setColumns] = useState<PartMasterColumnDraft[]>([]);

  // API 컬럼 정의를 모달 초안으로 동기화
  useEffect(() => {
    if (!isColumnsFetched) return;
    setColumns(mapApiColumnsToDrafts(apiColumns));
  }, [apiColumns, isColumnsFetched]);

  const handleAddColumn = () => {
    setColumns((prev) => [...prev, createEmptyPartMasterColumnDraft()]);
  };

  const handleUpdateColumn = (
    draftId: string,
    patch: Partial<Pick<PartMasterColumnDraft, 'label' | 'dataType'>>,
  ) => {
    setColumns((prev) =>
      prev.map((column) =>
        column.draftId === draftId ? { ...column, ...patch } : column,
      ),
    );
  };

  /** 신규 컬럼은 목록에서 제거, 기존 컬럼은 삭제 표시(저장 시 DELETE) */
  const handleRemoveColumn = async (draftId: string) => {
    const target = columns.find((column) => column.draftId === draftId);
    if (!target) return;

    // Part number / HS CODE 는 시스템 필수 — 삭제 불가
    if (isProtectedPartMasterColumnDraft(target)) {
      errorModal('Part Number, HS CODE 컬럼은 삭제할 수 없습니다.', depth + 1);
      return;
    }

    if (!target.columnDefId) {
      setColumns((prev) => prev.filter((column) => column.draftId !== draftId));
      return;
    }

    // 확인 모달은 컬럼 수정 모달(depth) 위에 띄움 — 확인 시 부모 모달을 닫으면 안 됨
    const confirmDepth = depth + 1;

    try {
      const res =
        await getCompanyCompanyIdPartMasterColumnsColumnDefIdNonNullCountApi({
          companyId: String(companyId),
          columnDefId: String(target.columnDefId),
        });
      const nonNullCount = res?.data?.result?.nonNullCount ?? 0;
      const label = target.label || '컬럼';

      handleModal({
        isOpen: true,
        contents: `"${label}" 컬럼에 데이터 ${nonNullCount}건이 있습니다.\n삭제하시겠습니까?`,
        type: 'select',
        depth: confirmDepth,
        callback: () => {
          // CustomModal이 confirmDepth 확인창만 닫음. 삭제 API는 저장 시 호출
          setColumns((prev) =>
            prev.map((column) =>
              column.draftId === draftId
                ? { ...column, markedForDelete: true }
                : column,
            ),
          );
        },
      });
    } catch (err: any) {
      errorModal(
        err?.data?.message ?? '컬럼 영향 건수 조회에 실패했습니다.',
        confirmDepth,
      );
    }
  };

  const invalidatePartMasterColumnQueries = () => {
    qc.invalidateQueries({
      queryKey: ['getCompanyCompanyIdPartMasterColumns'],
    });
    qc.invalidateQueries({
      queryKey: ['getCompanyCompanyIdPartMasterRows'],
    });
  };

  const handleSave = async () => {
    const activeDrafts = getActivePartMasterColumnDrafts(columns);

    if (activeDrafts.some((draft) => !draft.label.trim())) {
      errorModal('컬럼 표시명을 입력해주세요.', depth);
      return;
    }

    if (hasDuplicatePartMasterColumnLabels(columns)) {
      errorModal('동일한 컬럼 표시명은 사용할 수 없습니다.', depth);
      return;
    }

    const initialById = new Map(
      mapApiColumnsToDrafts(apiColumns)
        .filter((column) => column.columnDefId != null)
        .map((column) => [column.columnDefId as number, column]),
    );

    const deleteTargets = columns.filter(
      (draft) =>
        draft.markedForDelete &&
        draft.columnDefId != null &&
        !isProtectedPartMasterColumnDraft(draft),
    );
    const newColumns = activeDrafts.filter((draft) => !draft.columnDefId);
    const updateTargets = activeDrafts.filter((draft) => {
      if (!draft.columnDefId) return false;
      const initial = initialById.get(draft.columnDefId);
      return initial != null && initial.label.trim() !== draft.label.trim();
    });

    try {
      for (const draft of deleteTargets) {
        await deleteColumn({
          companyId: String(companyId),
          columnDefId: String(draft.columnDefId),
        });
      }

      for (const draft of updateTargets) {
        await putColumn({
          companyId: String(companyId),
          columnDefId: String(draft.columnDefId),
          label: draft.label.trim(),
        });
      }

      if (newColumns.length > 0) {
        await postColumns({
          companyId: String(companyId),
          columns: newColumns.map((draft) => ({
            label: draft.label.trim(),
            dataType: draft.dataType || 'STRING',
          })),
        });
      }

      invalidatePartMasterColumnQueries();
      alertModal('컬럼이 저장되었습니다.', depth);
      onSaved?.();
      closeModal(depth);
    } catch (err: any) {
      errorModal(err?.data?.message ?? '컬럼 저장에 실패했습니다.', depth);
    }
  };

  return {
    columns: getActivePartMasterColumnDrafts(columns),
    isColumnsFetched,
    isSaving: isPosting || isPutting || isDeleting,
    handleAddColumn,
    handleUpdateColumn,
    handleRemoveColumn,
    handleSave,
  };
};
