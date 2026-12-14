import {
  SaleListItemType,
  SaleListMapType,
  SaleListSearchParamType,
} from '../../interface';
import EmptyTr from '../../../../common/component/EmptyTr';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';
import dayjs from 'dayjs';
import { PaginationMain } from '../../../../common/component/pagination/PaginationMain';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import SalesStatusChip from '../../features/SalesStatusChip';
import ExcelButton from '../../../../common/component/button/ExcelButton';
import { useAuthority } from '../../../../common/hooks/useAuthority';
import SortableTh from '../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../common/utils/listSort';

interface Props {
  saleListMap: SaleListMapType;
  searchParams: SaleListSearchParamType;
  setSearchParams: (
    updater: (prev: SaleListSearchParamType) => SaleListSearchParamType,
  ) => void;
}

export default function List({
  saleListMap,
  searchParams,
  setSearchParams,
}: Props) {
  const { goToNavigation } = useGoToNavigation();

  const { watch } = useFormContext<SaleListSearchParamType>();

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

  const list = saleListMap.datas ?? [];
  const totalCount = saleListMap.total ?? 0;
  const totalPrice = saleListMap.totalPrice ?? 0;
  const pagePriceSum = list.reduce(
    (acc, cur) => acc + (Number(cur.price) || 0),
    0,
  );
  const pageNo = watch('pageNo');

  // 행 클릭 시 상세: 일반 판매는 판매 상세, 체험 행은 동일 화면에서 ?experienceId= 로 조회(GET /api/sale/0?experienceId=)
  const clickRow = (item: SaleListItemType) => {
    if (item.experienceId != null && item.experienceId > 0) {
      goToNavigation(
        `sales/management/0?experienceId=${item.experienceId}`,
        { returnSearch: window.location.search },
        false,
      );
      return;
    }
    if (item.saleId == null) return;
    goToNavigation(
      `sales/management/${item.saleId}${window.location.search}`,
      { returnSearch: window.location.search },
      false,
    );
  };

  return (
    <div className="card mycard">
      <div className="card-body">
        <h3 className="card_heading mb-20px">판매 목록</h3>
        <div className="table_stats">
          검색 결과 <span>{totalCount}</span>건
        </div>

        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '80px' }} />
              <col style={{ width: '160px' }} />
              <col style={{ width: '20%' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '100px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <SortableTh
                  label="판매번호"
                  sortKey="saleNumber"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="상품명"
                  sortKey="productName"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="고객명"
                  sortKey="customerName"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="수량"
                  sortKey="count"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="판매가(원)"
                  sortKey="price"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="판매일"
                  sortKey="saleDate"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="상태"
                  sortKey="saleStatus"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
              </tr>
            </thead>
            <tbody>
              {list.length === 0 ? (
                <EmptyTr />
              ) : (
                <>
                  {list.map((item, idx) => (
                    <tr className="pointer" onClick={() => clickRow(item)}>
                      {/* NOTE: reverse list index */}
                      <td className="text-center">
                        {totalCount - (pageNo - 1) * 10 - idx}
                      </td>
                      <td className="text-center">{item.saleNumber}</td>
                      <td>{item.productName}</td>
                      <td className="text-center">
                        {item.customerAlias || item.customerName}
                      </td>
                      <td className="text-end">
                        <DisplayNumber value={item.count} />
                      </td>
                      <td className="text-end">
                        <DisplayNumber value={item.price} />
                      </td>
                      <td className="text-center">
                        {dayjs(item.saleDate).format('YYYY.MM.DD')}
                      </td>
                      <td className="text-center">
                        <SalesStatusChip
                          delivered={item.delivered}
                          saleStatus={item.saleStatus}
                        />
                      </td>
                    </tr>
                  ))}
                  <tr className="sum">
                    <td colSpan={4}></td>
                    <td className="text-center f-semibold">합계</td>
                    <td className="text-end f-semibold">
                      <DisplayNumber value={pagePriceSum} />
                    </td>
                    <td className="text-center f-semibold">총 합계</td>
                    <td className="text-end f-semibold">
                      <DisplayNumber value={totalPrice} />
                    </td>
                  </tr>
                </>
              )}
            </tbody>
          </table>
        </div>

        <div className="row mt-25px">
          <div className="col-4">
            {useAuthority('EXCEL') && (
              <ExcelButton
                type="S"
                payload={searchParams}
                disable={list.length === 0}
              />
            )}
          </div>
          <div className="col-4">
            <PaginationMain totalCount={totalCount} />
          </div>
          <div className="col-4 d-flex align-items-center justify-content-end"></div>
        </div>
      </div>
    </div>
  );
}
