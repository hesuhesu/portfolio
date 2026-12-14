import { useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useModal } from '../../../../common/hooks/useModal';
import TargetProductTable from '../create/features/TargetProductTable';
import { deriveBulkApplyRowFromDetailTargets } from '../interface/bulkApplyRow';
import {
  isBulkUpdateFullyEditable,
  mapDetailTargetToProduct,
} from '../interface/detail';
import { useCancelProductBulkUpdate } from '../list/hooks/useCancelProductBulkUpdate';
import DetailMetaCard from './features/DetailMetaCard';
import { useExecuteProductBulkUpdate } from './hooks/useExecuteProductBulkUpdate';
import { useGetProductBulkUpdateDetail } from './hooks/useGetProductBulkUpdateDetail';

/** 상품 일괄적용 상세 (본부) */
export default function ProductBulkUpdateDetail() {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const navigate = useNavigate();
  const location = useLocation();
  const { handleModal } = useModal();
  const { id } = useParams();
  const productBulkUpdateId = Number(id);
  const [pageNo, setPageNo] = useState(1);

  // 목록 검색 쿼리 — location.state로 전달 (상품관리·판매 상세와 동일)
  const returnSearch = (
    ((location.state as { returnSearch?: string } | null)?.returnSearch ??
      '') as string
  ).trim();

  const goList = () => navigate(`${URL}/product/bulk-update${returnSearch}`);
  const goEdit = () =>
    navigate(`${URL}/product/bulk-update/${productBulkUpdateId}/edit`, {
      state: { returnSearch },
    });

  const { data: detail, isLoading } = useGetProductBulkUpdateDetail(
    productBulkUpdateId,
    goList,
  );

  const { mutate: cancelBulkUpdate } = useCancelProductBulkUpdate({
    onSuccessNavigate: goList,
  });
  const { mutate: executeNow, isPending: isExecuting } =
    useExecuteProductBulkUpdate();

  const canCancelOrExecute = isBulkUpdateFullyEditable(
    detail?.status,
    detail?.executionMode,
  );
  // 상단 일괄적용 내용(공통 after) + 상품 행은 적용 전 가격
  const bulkApplyRow = useMemo(
    () => deriveBulkApplyRowFromDetailTargets(detail?.targets ?? []),
    [detail?.targets],
  );
  const targets = useMemo(
    () =>
      (detail?.targets ?? []).map((row) =>
        mapDetailTargetToProduct(row, bulkApplyRow),
      ),
    [detail?.targets, bulkApplyRow],
  );

  const handleDelete = () => {
    handleModal({
      isOpen: true,
      type: 'warning',
      contents: '삭제하시겠습니까?',
      callback: () => cancelBulkUpdate(productBulkUpdateId),
    });
  };

  const handleImmediate = () => {
    handleModal({
      isOpen: true,
      type: 'warning',
      contents: '즉시 적용하시겠습니까?',
      callback: () => executeNow(productBulkUpdateId),
    });
  };

  if (isLoading || !detail) {
    return (
      <>
        <h3 className="page_title mb-20px">일괄적용 상세</h3>
        <div className="card mycard">
          <div className="card-body">불러오는 중...</div>
        </div>
      </>
    );
  }

  return (
    <>
      <h3 className="page_title mb-20px">일괄적용 상세</h3>

      <DetailMetaCard detail={detail} />

      <TargetProductTable
        targets={targets}
        selectedIds={[]}
        pageNo={pageNo}
        onPageChange={setPageNo}
        onFieldFormChange={() => {}}
        onToggleSelect={() => {}}
        onToggleSelectAllPage={() => {}}
        onRemove={() => {}}
        onRemoveSelected={() => {}}
        onOpenSearch={() => {}}
        onCancel={goList}
        readOnly
        bulkApplyRow={bulkApplyRow}
        bulkApplyReadOnly
      />

      <div className="d-flex justify-content-end flex-wrap gap-5px mt-20px">
        {canCancelOrExecute && (
          <button
            type="button"
            className="btn btn-danger w-90px btn_md"
            onClick={handleDelete}
            disabled={isExecuting}
          >
            삭제
          </button>
        )}
        <button
          type="button"
          className="btn btn-light color-2 w-90px btn_md"
          onClick={goEdit}
          disabled={isExecuting}
        >
          수정
        </button>
        {canCancelOrExecute && (
          <button
            type="button"
            className="btn btn-primary w-90px btn_md"
            onClick={handleImmediate}
            disabled={isExecuting}
          >
            즉시 적용
          </button>
        )}
      </div>
    </>
  );
}
