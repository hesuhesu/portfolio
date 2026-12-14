import { useMemo, useState } from 'react';
import dayjs from 'dayjs';
import EmptyTr from '../../../../../common/component/EmptyTr';
import PaginationSub from '../../../../../common/component/pagination/PaginationSub';
import {
  getTargetStatusLabel,
  ProductBulkUpdateDetailTargetType,
} from '../../interface/detail';

const PAGE_SIZE = 10;

interface Props {
  targets: ProductBulkUpdateDetailTargetType[];
  editable: boolean;
  isPending?: boolean;
  onBack: () => void;
  onDelete: () => void;
  onEdit: () => void;
  onImmediate: () => void;
}

/** 상세용 대상 상품 테이블 + 하단 액션 (퍼블 버튼 배치) */
export default function DetailTargetTable({
  targets,
  editable,
  isPending,
  onBack,
  onDelete,
  onEdit,
  onImmediate,
}: Props) {
  const [pageNo, setPageNo] = useState(1);
  const totalCount = targets.length;
  const maxPage = useMemo(
    () => Math.max(1, Math.ceil(totalCount / PAGE_SIZE)),
    [totalCount],
  );
  const safePageNo = Math.min(pageNo, maxPage);
  const start = (safePageNo - 1) * PAGE_SIZE;
  const pageRows = targets.slice(start, start + PAGE_SIZE);

  const formatDateTime = (value?: string | null) =>
    value ? dayjs(value).format('YYYY.MM.DD HH:mm') : '-';

  return (
    <div className="card mycard">
      <div className="card-body">
        <h3 className="card_heading mb-5px">대상 상품 목록</h3>
        <div className="table_stats mb-15px">
          검색 결과 <span>{totalCount}</span>건
        </div>

        <div className="table_scroll mb-20px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '70px' }} />
              <col style={{ width: '160px' }} />
              <col />
              <col style={{ width: '100px' }} />
              <col style={{ width: '220px' }} />
              <col style={{ width: '150px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>상품코드</th>
                <th>상품명</th>
                <th>적용상태</th>
                <th>오류</th>
                <th>적용시각</th>
              </tr>
            </thead>
            <tbody>
              {pageRows.length === 0 ? (
                <EmptyTr colSpan={6} />
              ) : (
                pageRows.map((row, index) => (
                  <tr key={row.productId}>
                    <td className="text-center">{start + index + 1}</td>
                    <td className="text-center">{row.productCode || '-'}</td>
                    <td>{row.productName || '-'}</td>
                    <td className="text-center">
                      {getTargetStatusLabel(row.status)}
                    </td>
                    <td>{row.errorMessage || '-'}</td>
                    <td className="text-center">
                      {formatDateTime(row.appliedAt)}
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
            <PaginationSub
              totalCount={totalCount}
              currentPage={safePageNo}
              limit={PAGE_SIZE}
              onChangeCallback={setPageNo}
            />
          </div>
          <div className="col-4 d-flex align-items-center justify-content-end flex-wrap">
            <button
              type="button"
              className="btn line_back_btn btn_md ms-5px"
              onClick={onBack}
              disabled={isPending}
            >
              돌아가기
            </button>
            {editable && (
              <>
                <button
                  type="button"
                  className="btn btn-danger w-90px btn_md ms-5px"
                  onClick={onDelete}
                  disabled={isPending}
                >
                  삭제
                </button>
                <button
                  type="button"
                  className="btn btn-light color-2 w-90px btn_md ms-5px"
                  onClick={onEdit}
                  disabled={isPending}
                >
                  수정
                </button>
                <button
                  type="button"
                  className="btn btn-primary w-90px btn_md ms-5px"
                  onClick={onImmediate}
                  disabled={isPending}
                >
                  즉시 적용
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
