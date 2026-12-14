import { PaginationMain } from '../../../../common/component/pagination/PaginationMain';
import {
  GetCustomerUploadUnmappedListApiForm,
  GetCustomerUploadUnmappedListForm,
  GetCustomerUploadUnmappedListFormList,
} from '../interfaces';
import EmptyTr from '../../../../common/component/EmptyTr';
import { franchiseNameAtom } from '../../../../common/state';
import { useAtomValue } from 'jotai';
import SortableTh from '../../../../common/component/table/SortableTh';
import {
  applyListSortToSearchParams,
  cycleListSortDir,
} from '../../../../common/utils/listSort';
import { SetURLSearchParams } from 'react-router-dom';

const List = ({
  data,
  searchParams,
  setUrlSearchParams,
}: {
  data: GetCustomerUploadUnmappedListForm;
  searchParams: GetCustomerUploadUnmappedListApiForm;
  setUrlSearchParams: SetURLSearchParams;
}) => {
  const franchiseName = useAtomValue(franchiseNameAtom);

  const handleColumnSort = (sortKey: string) => {
    setUrlSearchParams((prev) =>
      applyListSortToSearchParams(
        prev,
        cycleListSortDir(searchParams.sortBy, searchParams.sortDir, sortKey),
      ),
    );
  };

  return (
    <>
      <div className="card mycard">
        <div className="card-body">
          <h3 className="card_heading mb-20px">보청기 미매핑 고객 리스트</h3>
          <div className="table_stats">
            검색 결과 <span>{data?.totalCount ?? 0}</span>건
          </div>

          <div className="table_scroll mb-25px">
            <table className="table table-bordered my_table">
              <colgroup>
                <col style={{ width: '140px' }} />
                <col style={{ width: '160px' }} />
                <col style={{ width: '160px' }} />
                <col style={{ width: '160px' }} />
                <col style={{ width: '80px' }} />
              </colgroup>
              <thead>
                <tr>
                  <SortableTh
                    label="센터명"
                    sortKey="centerName"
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
                  />
                  <SortableTh
                    label="업로드일"
                    sortKey="occurredAt"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="보청기 모델명"
                    sortKey="modelName"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="방향"
                    sortKey="earSide"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                </tr>
              </thead>
              <tbody>
                {/* {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                  <tr className={item == 0 ? 'grey' : ''}>
                    <td className="text-center">김태현</td>
                    <td className="text-center"></td>
                    <td className="text-center">2020.02.01</td>
                    <td className="text-center">남</td>
                    <td className="text-center">1990.04.28</td>
                  </tr>
                ))}
                 */}
                {data?.list?.length > 0 ? (
                  data?.list?.map(
                    (item: GetCustomerUploadUnmappedListFormList) => (
                      <tr>
                        <td className="text-center">{franchiseName}</td>
                        <td className="text-center">{item.customerName}</td>
                        <td className="text-center">{item.occurredAt}</td>
                        <td className="text-center">{item.modelName}</td>
                        <td className="text-center">{item.earSide}</td>
                      </tr>
                    ),
                  )
                ) : (
                  <EmptyTr />
                )}
              </tbody>
            </table>
          </div>

          <div className="row mt-25px">
            <div className="col-4"></div>
            <div className="col-4">
              <PaginationMain totalCount={data?.totalCount ?? 0} />
            </div>
            <div className="col-4 d-flex align-items-center justify-content-end">
              {/* <button className="btn btn-primary w-90px btn_md">업로드</button>
              <button className="btn btn-light color-4 w-90px btn_md ms-5px">
                취소
              </button> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default List;
