import { useState } from 'react';
import EmptyTr from '../../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../../common/component/fields/number/DisplayNumber';
import { GetDepositDepositId } from '../../../interface/deposit';
import SortableTh from '../../../../../common/component/table/SortableTh';
import {
  clientSortRows,
  cycleListSortDir,
  ListSortDir,
} from '../../../../../common/utils/listSort';

const ListDetail = ({
  getDepositDepositId,
}: {
  getDepositDepositId: GetDepositDepositId[];
}) => {
  const totalQuantity = getDepositDepositId?.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );
  const totalCalculatedAmount = getDepositDepositId?.reduce(
    (sum, item) => sum + item.paidAmount,
    0,
  );

  // 전량 조회된 상세 테이블 — 클라이언트 정렬만 사용
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<ListSortDir | null>(null);
  const handleColumnSort = (sortKey: string) => {
    const next = cycleListSortDir(sortBy, sortDir, sortKey);
    setSortBy(next.sortBy);
    setSortDir(next.sortDir);
  };
  const sortedItems = clientSortRows(
    getDepositDepositId ?? [],
    sortBy,
    sortDir,
  );

  return (
    <div className="card mycard">
      <div className="card-body">
        <h3 className="card_heading mb-20px">예치금 결제 내역 상세 정보</h3>

        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '266px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '201px' }} />
              <col style={{ width: '201px' }} />
              <col style={{ width: '267px' }} />
            </colgroup>
            <thead>
              <tr>
                <SortableTh
                  label="일자"
                  sortKey="date"
                  activeSortBy={sortBy}
                  activeSortDir={sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="구분"
                  sortKey="type"
                  activeSortBy={sortBy}
                  activeSortDir={sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="분류"
                  sortKey="productType"
                  activeSortBy={sortBy}
                  activeSortDir={sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="상품명"
                  sortKey="productName"
                  activeSortBy={sortBy}
                  activeSortDir={sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="단가(원)"
                  sortKey="unitPrice"
                  activeSortBy={sortBy}
                  activeSortDir={sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="수량"
                  sortKey="quantity"
                  activeSortBy={sortBy}
                  activeSortDir={sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="결제 금액(원)"
                  sortKey="paidAmount"
                  activeSortBy={sortBy}
                  activeSortDir={sortDir}
                  onSort={handleColumnSort}
                />
              </tr>
            </thead>
            <tbody>
              {sortedItems?.length > 0 ? (
                sortedItems?.map((item, index) => (
                  <tr key={index}>
                    <td className="text-center">{item.date}</td>
                    <td className="text-center">{item.type}</td>
                    <td className="text-center">{item.productType}</td>
                    <td className="text-center">{item.productName}</td>
                    <td className="text-center">
                      {item.unitPrice ? (
                        <DisplayNumber value={item.unitPrice} />
                      ) : (
                        '-'
                      )}
                    </td>
                    <td className="text-center">
                      <DisplayNumber value={item.quantity} />
                    </td>
                    <td className="text-end">
                      {item.paidAmount ? (
                        <DisplayNumber value={item.paidAmount} />
                      ) : (
                        '-'
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <EmptyTr />
              )}
              <tr className="sum">
                <td colSpan={5} className="text-center f-semibold">
                  합계
                </td>
                <td className="text-center f-medium">
                  <DisplayNumber value={totalQuantity} />
                </td>
                <td className="text-end f-medium">
                  <DisplayNumber value={totalCalculatedAmount} />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ListDetail;
