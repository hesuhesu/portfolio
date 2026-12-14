import { MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import { useFormContext } from 'react-hook-form';
import EmptyTr from '../../../../../common/component/EmptyTr';
import InputSelectUc from '../../../../../common/component/fields/select/InputSelectUc';
import { PaginationMain } from '../../../../../common/component/pagination/PaginationMain';
import { useModal } from '../../../../../common/hooks/useModal';
import {
  formatBulkUpdatePeriodLabel,
  getProductBulkUpdateStatusLabel,
  getProductBulkUpdateStatusPillClass,
  ProductBulkUpdateListMapType,
  ProductBulkUpdateListSearchParamType,
} from '../../interface/list';
import { useCancelProductBulkUpdate } from '../hooks/useCancelProductBulkUpdate';
import SortableTh from '../../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../../common/utils/listSort';
import { Dispatch, SetStateAction } from 'react';

interface Props {
  listMap: ProductBulkUpdateListMapType;
  searchParams: ProductBulkUpdateListSearchParamType;
  setSearchParams: Dispatch<
    SetStateAction<ProductBulkUpdateListSearchParamType>
  >;
}

/** 일괄적용 목록 테이블·페이지네이션 */
export default function List({
  listMap,
  searchParams,
  setSearchParams,
}: Props) {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const navigate = useNavigate();
  const { handleModal } = useModal();
  const { control } = useFormContext<ProductBulkUpdateListSearchParamType>();
  const { mutate: cancelBulkUpdate } = useCancelProductBulkUpdate();

  const list = listMap.list ?? [];
  const totalCount = listMap.totalCount ?? 0;
  const pageNo = searchParams.pageNo || 1;
  const limit = searchParams.limit || 10;

  // 상세·등록에서 목록 복귀 시 검색 쿼리 유지를 위해 returnSearch 전달
  const goCreate = () =>
    navigate(`${URL}/product/bulk-update/create`, {
      state: { returnSearch: window.location.search },
    });
  const goDetail = (id: number) =>
    navigate(`${URL}/product/bulk-update/${id}`, {
      state: { returnSearch: window.location.search },
    });

  const handleColumnSort = (sortKey: string) => {
    const next = cycleListSortDir(
      searchParams.sortBy,
      searchParams.sortDir,
      sortKey,
    );
    setSearchParams((prev) => ({
      ...prev,
      sortBy: next.sortBy,
      sortDir: next.sortDir,
      pageNo: 1,
    }));
  };

  const handleDelete = (e: MouseEvent, id: number) => {
    e.stopPropagation();
    handleModal({
      isOpen: true,
      type: 'warning',
      contents: '삭제하시겠습니까?',
      callback: () => cancelBulkUpdate(id),
    });
  };

  const formatDate = (value?: string | null) =>
    value ? dayjs(value).format('YYYY.MM.DD') : '-';

  return (
    <div className="card mycard">
      <div className="card-body">
        <div className="d-flex align-items-start justify-content-between">
          <h3 className="card_heading mb-20px">일괄 적용 목록</h3>
        </div>
        <div className="flex-center-between my-15px">
          <div className="table_stats m-0">
            검색 결과 <span>{totalCount}</span>건
          </div>
          {/* 페이지당 행 수 — 상품관리와 동일 옵션 */}
          <InputSelectUc className="w-100px" control={control} name={'limit'}>
            <option value="10">10줄</option>
            <option value="30">30줄</option>
            <option value="50">50줄</option>
            <option value="100">100줄</option>
          </InputSelectUc>
        </div>
        <div className="table_scroll mb-20px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '80px' }} />
              <col />
              <col style={{ width: '120px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '140px' }} />
              <col style={{ width: '140px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '100px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <SortableTh
                  label="설명"
                  sortKey="description"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="대상상품"
                  sortKey="totalCount"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="상태"
                  sortKey="status"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="생성일"
                  sortKey="createdAt"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="수행일"
                  sortKey="executionAt"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                {/* 제조사기간/프로모션기간: BE가 target/필드 단위 다단 COALESCE 서브쿼리로 계산해
                    BULK_UPDATE_LIST_SORT에 넣기엔 과도하게 복잡 — 정렬 미지원으로 둠(스킵) */}
                <th>제조사기간</th>
                <th>프로모션기간</th>
                <th>삭제</th>
              </tr>
            </thead>
            <tbody>
              {list.length === 0 ? (
                <EmptyTr colSpan={9} />
              ) : (
                list.map((row, index) => (
                  <tr
                    key={row.productBulkUpdateId}
                    role="button"
                    style={{ cursor: 'pointer' }}
                    onClick={() => goDetail(row.productBulkUpdateId)}
                  >
                    <td className="text-center">
                      {totalCount - (pageNo - 1) * limit - index}
                    </td>
                    <td>{row.description ?? '-'}</td>
                    <td className="text-center">{row.totalCount ?? 0}</td>
                    <td className="text-center">
                      <span
                        className={`pill_status h-30px m-auto ${getProductBulkUpdateStatusPillClass(
                          row.status,
                        )}`}
                      >
                        {getProductBulkUpdateStatusLabel(row.status)}
                      </span>
                    </td>
                    <td className="text-center">{formatDate(row.createdAt)}</td>
                    <td className="text-center">
                      {formatDate(row.executionAt)}
                    </td>
                    <td className="text-center">
                      {formatBulkUpdatePeriodLabel(
                        row.manufacturerPromotionStartDate,
                        row.manufacturerPromotionEndDate,
                      )}
                    </td>
                    <td className="text-center">
                      {formatBulkUpdatePeriodLabel(
                        row.promotionStartDate,
                        row.promotionEndDate,
                      )}
                    </td>
                    <td className="text-center">
                      {row.status === 'PENDING' ? (
                        <button
                          type="button"
                          className="btn btn-danger w-54px btn_xs m-auto"
                          onClick={(e) =>
                            handleDelete(e, row.productBulkUpdateId)
                          }
                        >
                          삭제
                        </button>
                      ) : (
                        '-'
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="row mt-25px">
          <div className="col-4"></div>
          <div className="col-4">
            <PaginationMain totalCount={totalCount} limit={limit} />
          </div>
          <div className="col-4 d-flex align-items-center justify-content-end">
            <button
              type="button"
              className="btn btn-primary color-2 w-90px btn_md"
              onClick={goCreate}
            >
              등록
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
