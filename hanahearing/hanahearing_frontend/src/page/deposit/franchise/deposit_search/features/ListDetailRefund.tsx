import EmptyTr from '../../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../../common/component/fields/number/DisplayNumber';
import { ReturnsDetailMapType } from '../../../../returns/interface';
import React, { useState } from 'react';
import { useAtomValue } from 'jotai/index';
import { jwtInfo } from '../../../../../common/state';
import SortableTh from '../../../../../common/component/table/SortableTh';
import {
  clientSortRows,
  cycleListSortDir,
  ListSortDir,
} from '../../../../../common/utils/listSort';

const ListDetailRefund = ({
  getReturnsDetailApiData,
}: {
  getReturnsDetailApiData: ReturnsDetailMapType;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const itemList = getReturnsDetailApiData.returnsDetailItemList;

  // 전량 조회된 상세 테이블 — 클라이언트 정렬만 사용
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<ListSortDir | null>(null);
  const handleColumnSort = (sortKey: string) => {
    const next = cycleListSortDir(sortBy, sortDir, sortKey);
    setSortBy(next.sortBy);
    setSortDir(next.sortDir);
  };
  const sortedItemList = clientSortRows(itemList ?? [], sortBy, sortDir, {
    getValue: (row, key) =>
      key === 'productCode' ||
      key === 'productName' ||
      key === 'hearingAidTypeKor'
        ? (row as (typeof itemList)[number])?.productData?.[key]
        : key === 'paidAmount'
          ? (row as (typeof itemList)[number]).ordersItemPurchaseUnitPrice +
            (row as (typeof itemList)[number]).hearingAidRoyalty
          : key === 'ordersAt'
            ? (row as (typeof itemList)[number])?.ordersData?.ordersAt
            : (row as Record<string, unknown>)?.[key],
  });

  return (
    <div className="card mycard">
      <div className="card-body">
        <h3 className="card_heading mb-20px">환불 내역 상세 정보</h3>

        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '180px' }} />
              <col style={{ width: '25%' }} />
              <col style={{ width: '270px' }} />
              <col style={{ width: '120px' }} />
              {jwt?.role !== '3' && <col style={{ width: '160px' }} />}
              <col style={{ width: '150px' }} />
              <col style={{ width: '400px' }} />
            </colgroup>
            <thead>
              <tr>
                <SortableTh
                  label="상품코드"
                  sortKey="productCode"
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
                {/* 시리얼 번호는 productData 밖에 있어 getValue 없이 직접 정렬 가능 */}
                <SortableTh
                  label="시리얼 번호"
                  sortKey="serialNumber"
                  activeSortBy={sortBy}
                  activeSortDir={sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="종류"
                  sortKey="hearingAidTypeKor"
                  activeSortBy={sortBy}
                  activeSortDir={sortDir}
                  onSort={handleColumnSort}
                />
                {jwt?.role !== '3' && (
                  <SortableTh
                    label="결제 금액(원)"
                    sortKey="paidAmount"
                    activeSortBy={sortBy}
                    activeSortDir={sortDir}
                    onSort={handleColumnSort}
                  />
                )}
                <SortableTh
                  label="주문일자"
                  sortKey="ordersAt"
                  activeSortBy={sortBy}
                  activeSortDir={sortDir}
                  onSort={handleColumnSort}
                />
                <th>비고</th>
              </tr>
            </thead>
            <tbody>
              {sortedItemList.length === 0 ? (
                <EmptyTr />
              ) : (
                <>
                  {sortedItemList.map((item, idx) => (
                    <tr>
                      <td className="text-center">
                        {item.productData.productCode}
                      </td>
                      <td>{item.productData.productName}</td>
                      <td className="text-center">{item.serialNumber}</td>
                      <td className="text-center">
                        {item.productData.hearingAidTypeKor === 'B'
                          ? '귓속형'
                          : '귀걸이형'}
                      </td>
                      {jwt?.role !== '3' && (
                        <td className="text-end">
                          <DisplayNumber
                            value={
                              item.ordersItemPurchaseUnitPrice +
                              item.hearingAidRoyalty
                            }
                          />
                        </td>
                      )}
                      <td className="text-center">
                        {item.ordersData.ordersAt}
                      </td>
                      <td>{item.remark}</td>
                    </tr>
                  ))}
                  {jwt?.role !== '3' && (
                    <tr className="sum">
                      <td
                        className="text-center"
                        colSpan={4}
                        style={{ fontWeight: '600' }}
                      >
                        {jwt?.role === '1' ? '매출취소 금액' : '매입취소 금액'}
                      </td>
                      <td className="text-end">
                        <DisplayNumber
                          value={itemList.reduce(
                            (acc, cur) =>
                              acc +
                              cur.ordersItemPurchaseUnitPrice +
                              cur.hearingAidRoyalty,
                            0,
                          )}
                        />
                      </td>
                      <td colSpan={2}></td>
                    </tr>
                  )}
                </>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ListDetailRefund;
