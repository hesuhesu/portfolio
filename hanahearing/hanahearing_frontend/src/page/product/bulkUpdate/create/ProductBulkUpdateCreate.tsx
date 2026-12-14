import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import ProductManagementModalContent from '../../../incoming/register/features/ProductManagementModalContent';
import { useModal } from '../../../../common/hooks/useModal';
import { mergeTargetsForSubmit } from '../interface/bulkApplyRow';
import {
  buildBulkUpdateTargets,
  BulkUpdateFieldFormState,
  BulkUpdateTargetProductType,
  CatalogProductRow,
  getPromotionPeriodValidationError,
  mapCatalogToTarget,
  ProductBulkUpdateCreateReqType,
} from '../interface/create';
import {
  buildScheduledAt,
  getScheduleFormValidationError,
} from '../interface/schedule';
import ScheduleReserveModal, {
  ScheduleReserveForm,
} from './features/ScheduleReserveModal';
import TargetProductTable from './features/TargetProductTable';
import { useBulkApplyRow } from './hooks/useBulkApplyRow';
import { useBulkUpdateDraftManagement } from './hooks/useBulkUpdateDraftManagement';
import { useCreateProductBulkUpdate } from './hooks/useCreateProductBulkUpdate';

const HQ_FRANCHISE_ID = 9999;

const defaultScheduleForm = (): ScheduleReserveForm => ({
  scheduleDate: dayjs().add(1, 'day').format('YYYY-MM-DD'),
  scheduleHour: '09',
  scheduleMinute: '00',
});

/** 상품 일괄적용 등록 (본부) */
export default function ProductBulkUpdateCreate() {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const navigate = useNavigate();
  const location = useLocation();
  const { handleModal, resetModal } = useModal();
  const { mutate: createBulkUpdate, isPending } = useCreateProductBulkUpdate();

  const [targets, setTargets] = useState<BulkUpdateTargetProductType[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [pageNo, setPageNo] = useState(1);
  const [description, setDescription] = useState('');
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [scheduleForm, setScheduleForm] =
    useState<ScheduleReserveForm>(defaultScheduleForm);

  // 임시저장 복원용 fallback — 매 렌더 새 객체면 effect 재실행되므로 고정
  const scheduleFallback = useMemo(() => defaultScheduleForm(), []);

  const bulkApply = useBulkApplyRow();

  const { handleTempSave } = useBulkUpdateDraftManagement({
    scheduleFallback,
    setDescription,
    setTargets,
    setSelectedIds,
    setPageNo,
    setScheduleForm,
    restoreBulkApplyRow: bulkApply.restoreRow,
  });

  // 목록 검색 쿼리 유지 (취소 시)
  const returnSearch = (
    ((location.state as { returnSearch?: string } | null)?.returnSearch ??
      '') as string
  ).trim();

  const goList = () => navigate(`${URL}/product/bulk-update${returnSearch}`);

  /** 상품검색 모달 (입고 등록과 동일 컴포넌트 재사용) */
  const openProductSearch = () => {
    handleModal({
      isOpen: true,
      type: '',
      modalSize: 'xxl',
      title: '상품조회',
      className: 'my_modal modal-xxl modal-product-lookup',
      contents: (
        <ProductManagementModalContent
          initialFranchiseId={HQ_FRANCHISE_ID}
          showModalPriceColumns
          onRegisterSelection={(products: CatalogProductRow[]) => {
            appendTargets(products);
            resetModal(1);
          }}
        />
      ),
    });
  };

  const appendTargets = (products: CatalogProductRow[]) => {
    const mapped = products
      .map(mapCatalogToTarget)
      .filter((p): p is BulkUpdateTargetProductType => p != null);

    setTargets((prev) => {
      const existIds = new Set(prev.map((p) => p.productId));
      const added = mapped.filter((p) => !existIds.has(p.productId));
      return [...prev, ...added];
    });
    // 검색결과 맨 위 「일괄적용 내용」 — 상품 추가 시 자동 표시
    bulkApply.showRow();
    setPageNo(1);
  };

  const updateFieldForm = (
    productId: number,
    fieldForm: BulkUpdateFieldFormState,
  ) => {
    setTargets((prev) =>
      prev.map((row) =>
        row.productId === productId ? { ...row, fieldForm } : row,
      ),
    );
  };

  /** 목록에 보이는 모든 상품이 예약/즉시적용 대상 (체크박스는 일괄 삭제용) */
  const validateBeforeSubmit = (): ProductBulkUpdateCreateReqType | null => {
    if (targets.length === 0) {
      handleModal({
        isOpen: true,
        type: 'error',
        contents: '적용 대상 상품을 추가해주세요.',
      });
      return null;
    }

    // 화면 행은 유지. 체크된 일괄적용 컬럼만 payload용 사본에 merge
    const submitRows = mergeTargetsForSubmit(
      targets,
      bulkApply.visible ? bulkApply.row : null,
    );
    const allTargets = buildBulkUpdateTargets(submitRows);
    const emptyFieldTarget = allTargets.find(
      (target) => (target.fields?.length ?? 0) === 0,
    );

    if (emptyFieldTarget) {
      handleModal({
        isOpen: true,
        type: 'error',
        contents: `각 상품마다 변경할 필드를 1개 이상 지정해주세요. (${emptyFieldTarget.productName})`,
      });
      return null;
    }

    const periodError = getPromotionPeriodValidationError(submitRows);
    if (periodError) {
      handleModal({
        isOpen: true,
        type: 'error',
        contents: periodError,
      });
      return null;
    }

    return {
      executionMode: 'IMMEDIATE',
      targets: allTargets,
    };
  };

  const submitImmediate = () => {
    const base = validateBeforeSubmit();
    if (!base) return;

    handleModal({
      isOpen: true,
      type: 'warning',
      contents: '목록의 상품에 즉시 적용하시겠습니까?',
      callback: () => {
        createBulkUpdate({
          ...base,
          executionMode: 'IMMEDIATE',
          scheduledAt: null,
          description: description || null,
        });
      },
    });
  };

  const openReserveModal = () => {
    const base = validateBeforeSubmit();
    if (!base) return;
    setShowScheduleModal(true);
  };

  const submitScheduled = () => {
    const base = validateBeforeSubmit();
    if (!base) return;

    const scheduleError = getScheduleFormValidationError(scheduleForm);
    if (scheduleError) {
      handleModal({
        isOpen: true,
        type: 'error',
        depth: 2,
        contents: scheduleError,
      });
      return;
    }

    const scheduledAt = buildScheduledAt(scheduleForm);
    setShowScheduleModal(false);
    createBulkUpdate({
      ...base,
      executionMode: 'SCHEDULED',
      scheduledAt,
      description: description || null,
    });
  };

  return (
    <>
      <ScheduleReserveModal
        show={showScheduleModal}
        form={scheduleForm}
        onChange={(patch) => setScheduleForm((prev) => ({ ...prev, ...patch }))}
        onClose={() => setShowScheduleModal(false)}
        onSave={submitScheduled}
        isPending={isPending}
      />

      <h3 className="page_title mb-20px">일괄적용 등록</h3>

      <TargetProductTable
        targets={targets}
        selectedIds={selectedIds}
        pageNo={pageNo}
        onPageChange={setPageNo}
        description={description}
        onDescriptionChange={setDescription}
        onFieldFormChange={updateFieldForm}
        onToggleSelect={(productId) => {
          setSelectedIds((prev) =>
            prev.includes(productId)
              ? prev.filter((id) => id !== productId)
              : [...prev, productId],
          );
        }}
        onToggleSelectAllPage={(checked, pageIds) => {
          setSelectedIds((prev) => {
            if (checked) {
              return Array.from(new Set([...prev, ...pageIds]));
            }
            return prev.filter((id) => !pageIds.includes(id));
          });
        }}
        onRemove={(productId) => {
          setTargets((prev) => prev.filter((p) => p.productId !== productId));
          setSelectedIds((prev) => prev.filter((id) => id !== productId));
        }}
        onRemoveSelected={() => {
          if (selectedIds.length === 0) return;

          handleModal({
            isOpen: true,
            type: 'warning',
            contents: '선택한 상품을 목록에서 삭제하시겠습니까?',
            callback: () => {
              setTargets((prev) =>
                prev.filter((p) => !selectedIds.includes(p.productId)),
              );
              setSelectedIds([]);
            },
          });
        }}
        onOpenSearch={openProductSearch}
        onCancel={goList}
        bulkApplyRow={bulkApply.visible ? bulkApply.row : null}
        onShowBulkApplyRow={bulkApply.showRow}
        onHideBulkApplyRow={bulkApply.hideRow}
        onBulkApplyFieldToggle={bulkApply.toggleField}
        onBulkApplyFieldFormChange={bulkApply.updateFieldForm}
        onTempSave={() =>
          handleTempSave(
            description,
            targets,
            scheduleForm,
            bulkApply.visible ? bulkApply.row : null,
          )
        }
        onReserve={openReserveModal}
        onImmediate={submitImmediate}
        isPending={isPending}
      />
    </>
  );
}
