import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import dayjs from 'dayjs';
import ProductManagementModalContent from '../../../incoming/register/features/ProductManagementModalContent';
import { useModal } from '../../../../common/hooks/useModal';
import TargetProductTable from '../create/features/TargetProductTable';
import { useBulkApplyRow } from '../create/hooks/useBulkApplyRow';
import {
  deriveBulkApplyRowFromDetailTargets,
  mergeTargetsForSubmit,
} from '../interface/bulkApplyRow';
import {
  buildBulkUpdateTargets,
  BulkUpdateFieldFormState,
  BulkUpdateTargetProductType,
  CatalogProductRow,
  getPromotionPeriodValidationError,
  mapCatalogToTarget,
} from '../interface/create';
import {
  isBulkUpdateDescriptionOnly,
  isBulkUpdateFullyEditable,
  mapDetailTargetToProduct,
} from '../interface/detail';
import {
  buildScheduledAt,
  getScheduleFormValidationError,
} from '../interface/schedule';
import { useGetProductBulkUpdateDetail } from '../detail/hooks/useGetProductBulkUpdateDetail';
import EditScheduleCard, {
  EditScheduleForm,
} from './features/EditScheduleCard';
import { useUpdateProductBulkUpdate } from './hooks/useUpdateProductBulkUpdate';

const HQ_FRANCHISE_ID = 9999;

const emptyScheduleForm = (): EditScheduleForm => ({
  description: '',
  scheduleDate: dayjs().add(1, 'day').format('YYYY-MM-DD'),
  scheduleHour: '09',
  scheduleMinute: '00',
});

/** scheduledAt 문자열 → 폼 분해 */
function parseScheduledAt(scheduledAt?: string | null): EditScheduleForm {
  if (!scheduledAt) return emptyScheduleForm();

  const d = dayjs(scheduledAt);
  if (!d.isValid()) return emptyScheduleForm();

  const snapped = Math.floor(d.minute() / 10) * 10;
  return {
    description: '',
    scheduleDate: d.format('YYYY-MM-DD'),
    scheduleHour: d.format('HH'),
    scheduleMinute: String(snapped).padStart(2, '0'),
  };
}

/** 상품 일괄적용 수정 (PENDING 예약=전체, COMPLETED 등=설명만) */
export default function ProductBulkUpdateEdit() {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const navigate = useNavigate();
  const location = useLocation();
  const { handleModal, resetModal } = useModal();
  const { id } = useParams();
  const productBulkUpdateId = Number(id);

  // 목록 검색 쿼리 — 상세·목록 복귀 시 유지
  const returnSearch = (
    ((location.state as { returnSearch?: string } | null)?.returnSearch ??
      '') as string
  ).trim();

  const goDetail = () =>
    navigate(`${URL}/product/bulk-update/${productBulkUpdateId}`, {
      state: { returnSearch },
    });

  const { data: detail, isLoading } = useGetProductBulkUpdateDetail(
    productBulkUpdateId,
    () => navigate(`${URL}/product/bulk-update${returnSearch}`),
  );

  const { mutate: updateBulkUpdate, isPending } =
    useUpdateProductBulkUpdate(productBulkUpdateId);

  const [initialized, setInitialized] = useState(false);
  const [targets, setTargets] = useState<BulkUpdateTargetProductType[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [pageNo, setPageNo] = useState(1);
  const [scheduleForm, setScheduleForm] =
    useState<EditScheduleForm>(emptyScheduleForm);
  const bulkApply = useBulkApplyRow();

  const fullyEditable = isBulkUpdateFullyEditable(
    detail?.status,
    detail?.executionMode,
  );
  const descriptionOnly = isBulkUpdateDescriptionOnly(
    detail?.status,
    detail?.executionMode,
  );

  useEffect(() => {
    if (!detail || initialized) return;

    // 공통 after → 상단 일괄적용 행, 상품 행은 적용 전(+개별 after)
    const derivedBulk = deriveBulkApplyRowFromDetailTargets(
      detail.targets ?? [],
    );
    if (derivedBulk) {
      bulkApply.restoreRow(derivedBulk);
    }
    const mappedTargets = (detail.targets ?? []).map((row) =>
      mapDetailTargetToProduct(row, derivedBulk),
    );
    setTargets(mappedTargets);
    setSelectedIds([]); // 체크박스는 일괄 삭제용 — 초기엔 미선택

    const schedule = parseScheduledAt(detail.scheduledAt);
    setScheduleForm({
      ...schedule,
      description: detail.description ?? '',
    });
    setInitialized(true);
    // restoreRow는 마운트 시 1회만 — bulkApply 객체 deps 제외
  }, [detail, initialized]);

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
            const mapped = products
              .map(mapCatalogToTarget)
              .filter((p): p is BulkUpdateTargetProductType => p != null);

            setTargets((prev) => {
              const existIds = new Set(prev.map((p) => p.productId));
              const added = mapped.filter((p) => !existIds.has(p.productId));
              return [...prev, ...added];
            });
            bulkApply.showRow();
            setPageNo(1);
            resetModal(1);
          }}
        />
      ),
    });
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

  /** 완료 건: 설명만 저장 (targets·scheduledAt은 기존 값 유지 전송) */
  const handleSaveDescriptionOnly = () => {
    const allTargets = buildBulkUpdateTargets(targets);
    // Bean Validation 통과용 — 서버는 설명만 반영
    const scheduledAt =
      detail?.scheduledAt ??
      detail?.startedAt ??
      detail?.createdAt ??
      buildScheduledAt(scheduleForm);

    updateBulkUpdate({
      scheduledAt,
      description: scheduleForm.description || null,
      targets: allTargets,
    });
  };

  /** 목록의 모든 상품이 저장 대상 (체크박스는 일괄 삭제용) */
  const handleSave = () => {
    if (descriptionOnly) {
      handleSaveDescriptionOnly();
      return;
    }

    if (targets.length === 0) {
      handleModal({
        isOpen: true,
        type: 'error',
        contents: '적용 대상 상품을 추가해주세요.',
      });
      return;
    }

    // 화면 행은 유지. 체크된 일괄적용 컬럼만 payload용 사본에 merge
    const submitRows = mergeTargetsForSubmit(
      targets,
      fullyEditable && bulkApply.visible ? bulkApply.row : null,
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
      return;
    }

    const periodError = getPromotionPeriodValidationError(submitRows);
    if (periodError) {
      handleModal({
        isOpen: true,
        type: 'error',
        contents: periodError,
      });
      return;
    }

    const scheduleError = getScheduleFormValidationError(scheduleForm);
    if (scheduleError) {
      handleModal({
        isOpen: true,
        type: 'error',
        contents: scheduleError,
      });
      return;
    }

    const scheduledAt = buildScheduledAt(scheduleForm);
    updateBulkUpdate({
      scheduledAt,
      description: scheduleForm.description || null,
      targets: allTargets,
    });
  };

  if (isLoading || !detail || !initialized) {
    return (
      <>
        <h3 className="page_title mb-20px">일괄적용 수정</h3>
        <div className="card mycard">
          <div className="card-body">불러오는 중...</div>
        </div>
      </>
    );
  }

  return (
    <>
      <h3 className="page_title mb-20px">일괄적용 수정</h3>

      <EditScheduleCard
        form={scheduleForm}
        scheduleReadOnly={descriptionOnly}
        onChange={(patch) => setScheduleForm((prev) => ({ ...prev, ...patch }))}
      />

      <TargetProductTable
        targets={targets}
        selectedIds={selectedIds}
        pageNo={pageNo}
        onPageChange={setPageNo}
        onFieldFormChange={fullyEditable ? updateFieldForm : () => {}}
        onToggleSelect={
          fullyEditable
            ? (productId) => {
                setSelectedIds((prev) =>
                  prev.includes(productId)
                    ? prev.filter((id) => id !== productId)
                    : [...prev, productId],
                );
              }
            : () => {}
        }
        onToggleSelectAllPage={
          fullyEditable
            ? (checked, pageIds) => {
                setSelectedIds((prev) => {
                  if (checked) {
                    return Array.from(new Set([...prev, ...pageIds]));
                  }
                  return prev.filter((id) => !pageIds.includes(id));
                });
              }
            : () => {}
        }
        onRemove={
          fullyEditable
            ? (productId) => {
                setTargets((prev) =>
                  prev.filter((p) => p.productId !== productId),
                );
                setSelectedIds((prev) => prev.filter((id) => id !== productId));
              }
            : () => {}
        }
        onRemoveSelected={
          fullyEditable
            ? () => {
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
              }
            : () => {}
        }
        onOpenSearch={fullyEditable ? openProductSearch : () => {}}
        onCancel={goDetail}
        onSave={handleSave}
        isPending={isPending}
        readOnly={descriptionOnly}
        bulkApplyRow={bulkApply.visible ? bulkApply.row : null}
        bulkApplyReadOnly={descriptionOnly}
        onShowBulkApplyRow={fullyEditable ? bulkApply.showRow : undefined}
        onHideBulkApplyRow={fullyEditable ? bulkApply.hideRow : undefined}
        onBulkApplyFieldToggle={
          fullyEditable ? bulkApply.toggleField : undefined
        }
        onBulkApplyFieldFormChange={
          fullyEditable ? bulkApply.updateFieldForm : undefined
        }
      />
    </>
  );
}
