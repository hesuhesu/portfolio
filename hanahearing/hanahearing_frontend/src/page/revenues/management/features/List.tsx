import React from 'react';
import {
  RevenuesManagementDetailMapType,
  RevenuesManagementDetailType,
} from '../../interface/management';
import { PaginationMain } from '../../../../common/component/pagination/PaginationMain';
import EmptyTr from '../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';
import SortableTh from '../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../common/utils/listSort';
import { RevenuesManagementListSearchParamType } from '../../interface/management';
import { Dispatch, SetStateAction } from 'react';

interface Props {
  revenuesManagementMap: RevenuesManagementDetailMapType;
  pageNo: number;
  revenuesManagementDetail: RevenuesManagementDetailType;
  clickRow: (data: number) => any;
  isCreate: boolean;
  toggleCreate: () => any;
  searchParams: RevenuesManagementListSearchParamType;
  setSearchParams: Dispatch<
    SetStateAction<RevenuesManagementListSearchParamType>
  >;
}

export default function List({
  revenuesManagementMap,
  pageNo,
  revenuesManagementDetail,
  clickRow,
  isCreate,
  toggleCreate,
  searchParams,
  setSearchParams,
}: Props) {
  const list = revenuesManagementMap.datas;
  const totalCount = revenuesManagementMap.total;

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
      page: 1,
    }));
  };

  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <h3 className="card_heading mb-20px">매입 목록</h3>
        <div className="table_stats">
          검색 결과 <span>{totalCount}</span>건
        </div>

        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '80px' }} />
              <col style={{ width: '381px' }} />
              <col style={{ width: '380px' }} />
              <col style={{ width: '379px' }} />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <SortableTh
                  label="매입명"
                  sortKey="purchaseName"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="매입종류"
                  sortKey="purchaseType"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="금액(원)"
                  sortKey="totalAmount"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="일자"
                  sortKey="occurredAt"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
              </tr>
            </thead>
            <tbody>
              {list.length === 0 ? (
                <EmptyTr />
              ) : (
                list.map((item, idx) => (
                  <tr
                    className={`pointer ${revenuesManagementDetail.purchaseId === item.purchaseId ? 'grey' : ''}`}
                    onClick={() => clickRow(item.purchaseId)}
                  >
                    {/* NOTE: reverse list index */}
                    <td className="text-center">
                      {totalCount - (pageNo - 1) * 10 - idx}
                    </td>
                    <td>{item.purchaseName}</td>
                    <td>{item.purchaseTypeName}</td>
                    <td className="text-end">
                      <DisplayNumber value={item.totalAmount} />
                    </td>
                    <td className="text-center">{item.occurredAt}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="row mt-25px">
          <div className="col-2"></div>
          <div className="col-8">
            <PaginationMain totalCount={totalCount} />
          </div>
          <div className="col-2 d-flex align-items-center justify-content-end">
            <button
              className="btn btn-primary color-2 w-90px btn_md"
              onClick={toggleCreate}
              disabled={isCreate}
            >
              매입 등록
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
