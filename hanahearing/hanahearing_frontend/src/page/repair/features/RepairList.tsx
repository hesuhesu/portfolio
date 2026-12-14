import EmptyTr from '../../../common/component/EmptyTr';
import DisplayNumber from '../../../common/component/fields/number/DisplayNumber';
import { PaginationMain } from '../../../common/component/pagination/PaginationMain';
import useGoToNavigation from '../../../common/hooks/useGoNavigation';
import { formattedYMD } from '../../../common/utils/formatDay';
import {
  GetRepairFranchiseIdListApiForm,
  GetRepairFranchiseIdListForm,
} from '../interface/management';
import { PaymentStatusChip } from '../management_detail/features/PaymentStatusChip';
import { useAtomValue } from 'jotai/index';
import { franchiseIdAtom } from '../../../common/state';
import ExcelButton from '../../../common/component/button/ExcelButton';
import { useAuthority } from '../../../common/hooks/useAuthority';
import SortableTh from '../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../common/utils/listSort';

const RepairList = ({
  postRepairFranchiseIdList,
  searchParams,
  setSearchParams,
}: {
  searchParams: GetRepairFranchiseIdListApiForm;
  setSearchParams: (
    updater: (
      prev: GetRepairFranchiseIdListApiForm,
    ) => GetRepairFranchiseIdListApiForm,
  ) => void;
  postRepairFranchiseIdList: GetRepairFranchiseIdListForm;
}) => {
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { goToNavigation } = useGoToNavigation();

  const handleDetail = (repairId: number) => {
    goToNavigation(
      `repair/management/detail/${repairId}`,
      { repairId: repairId },
      false,
    );
  };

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

  return (
    <div className="card mycard">
      <div className="card-body">
        <div className="table_stats">
          검색 결과 <span>{postRepairFranchiseIdList?.total}</span>건
        </div>
        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '70px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '20%' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '250px' }} />
              <col style={{ width: '250px' }} />
              {franchiseId === 9999 && <col style={{ width: '160px' }} />}
              <col style={{ width: '120px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <SortableTh
                  label="수리접수일"
                  sortKey="repairDate"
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
                  className="text-center"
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
                  label="결제 금액(원)"
                  sortKey="repairPrice"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                {franchiseId === 9999 && (
                  <SortableTh
                    label="가맹점"
                    sortKey="franchiseName"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                )}
                <SortableTh
                  label="상태"
                  sortKey="repairStatus"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
              </tr>
            </thead>
            <tbody>
              {postRepairFranchiseIdList?.itemList?.length > 0 ? (
                postRepairFranchiseIdList?.itemList.map((item, index) => (
                  <tr
                    onClick={() => handleDetail(item.repairId)}
                    style={{ cursor: 'pointer' }}
                  >
                    <td className="text-center">
                      {(searchParams?.pageNo - 1) * 10 + index + 1}
                    </td>
                    <td className="text-center">
                      {formattedYMD(item.repairDate)}
                    </td>
                    <td className="text-center">{item.productName}</td>
                    <td className="text-center">
                      {item.customerAlias || item.customerName}
                    </td>
                    <td className="text-end">
                      <DisplayNumber value={Number(item.count)} />
                    </td>
                    <td className="text-end">
                      <DisplayNumber value={Number(item.repairPrice)} />
                    </td>
                    {franchiseId === 9999 && (
                      <td className="text-center">{item.franchiseName}</td>
                    )}
                    <td className="text-center">
                      <PaymentStatusChip status={item.repairStatus} />
                    </td>
                  </tr>
                ))
              ) : (
                <EmptyTr />
              )}
            </tbody>
          </table>
        </div>

        <div className="row mt-25px">
          <div className="col-4">
            {useAuthority('EXCEL') && (
              <ExcelButton
                type="R"
                payload={searchParams}
                disable={postRepairFranchiseIdList?.total === 0}
              />
            )}
          </div>
          <div className="col-4">
            <PaginationMain totalCount={postRepairFranchiseIdList?.total | 0} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RepairList;
