import { Dispatch, SetStateAction } from 'react';
import { useAtomValue } from 'jotai';
import DisplayNumber from '../../../../../common/component/fields/number/DisplayNumber';
import PaginationSub from '../../../../../common/component/pagination/PaginationSub';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import SortableTh from '../../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../../common/utils/listSort';
import { jwtInfo } from '../../../../../common/state';
import {
  GetStatTurnoverDualApiForm,
  GetStatTurnoverDualForm,
} from '../../../../statistics/interface/sales_revenue';

const detailSortHeaders = (
  searchParams: GetStatTurnoverDualApiForm,
  onSort: (sortKey: string) => void,
) => (
  <>
    <SortableTh
      label="일자"
      sortKey="occurredAt"
      activeSortBy={searchParams.sortBy}
      activeSortDir={searchParams.sortDir}
      onSort={onSort}
    />
    <SortableTh
      label="구분"
      sortKey="type"
      activeSortBy={searchParams.sortBy}
      activeSortDir={searchParams.sortDir}
      onSort={onSort}
    />
    <SortableTh
      label="상세"
      sortKey="details"
      activeSortBy={searchParams.sortBy}
      activeSortDir={searchParams.sortDir}
      onSort={onSort}
    />
    <SortableTh
      label="결제구분"
      sortKey="paymentType"
      activeSortBy={searchParams.sortBy}
      activeSortDir={searchParams.sortDir}
      onSort={onSort}
    />
    <th>내용</th>
    <SortableTh
      label="금액"
      sortKey="totalAmount"
      activeSortBy={searchParams.sortBy}
      activeSortDir={searchParams.sortDir}
      onSort={onSort}
    />
  </>
);

const List = ({
  searchParams,
  setSearchParams,
  data,
  firstPage,
  setFirstPage,
  secondPage,
  setSecondPage,
}: {
  searchParams: GetStatTurnoverDualApiForm;
  setSearchParams: Dispatch<SetStateAction<GetStatTurnoverDualApiForm>>;
  data: GetStatTurnoverDualForm;
  firstPage: number;
  setFirstPage: (i: number) => void;
  secondPage: number;
  setSecondPage: (i: number) => void;
}) => {
  const { goToNavigation } = useGoToNavigation();
  const jwt = useAtomValue(jwtInfo);

  const handleGoToList = () =>
    goToNavigation('revenues/sales_revenue/tab1', {}, false);

  const handleGoToCol = () =>
    goToNavigation(
      `revenues/sales_revenue/tab1/detail/col?startAt=${searchParams?.startAt}&endAt=${searchParams?.endAt}`,
      {},
      false,
    );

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
      pageNoSale: 1,
      pageNoPurchase: 1,
    }));
    setFirstPage(1);
    setSecondPage(1);
  };

  return (
    <>
      <div className="tab-content">
        <div className="card mycard">
          <div className="card-body">
            <div className="d-flex align-items-start justify-content-between">
              <h3 className="card_heading mb-20px">가맹점 매출입 현황</h3>
              <div
                className="btn-group my_align_btns"
                role="group"
                aria-label="Basic outlined"
              >
                <button type="button" className={`btn`} onClick={handleGoToCol}>
                  <span className="align_btn_col"></span>
                </button>
                {jwt?.role !== '3' && (
                  <button
                    type="button"
                    className={`btn active`}
                    // onClick={() => setActiveTab('2')}
                  >
                    <span className="align_btn_row"></span>
                  </button>
                )}
              </div>
            </div>

            {/** 매출 */}
            <div className="tab-content">
              <div className="row">
                <div className="col-6">
                  <div className="table_stats">
                    검색 결과 <span>{data?.totalSale}</span>건
                  </div>
                  <div className="table_scroll mb-25px">
                    <table className="table table-bordered my_table align-row-table">
                      <colgroup>
                        <col style={{ width: '90px' }} />
                        <col style={{ width: '50px' }} />
                        <col style={{ width: '65px' }} />
                        <col style={{ width: '65px' }} />
                        <col style={{ width: '200px' }} />
                        <col style={{ width: '90px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          {detailSortHeaders(searchParams, handleColumnSort)}
                        </tr>
                      </thead>
                      <tbody>
                        {data?.dataSaleList?.map((item) => (
                          <tr>
                            <td className="text-center">{item.occurredAt}</td>
                            <td className="text-center">
                              <span className="pill_status h-30px color-4">
                                {item?.typeName}
                              </span>
                            </td>
                            <td className="text-center">{item.details}</td>
                            <td className="text-center">
                              {item.paymentStatus}
                            </td>
                            <td>{item.content}</td>
                            <td className="text-end">
                              <DisplayNumber value={item.totalAmount} />
                            </td>
                          </tr>
                        ))}
                        <tr className="sum">
                          <td colSpan={5} className="text-center f-bold">
                            매출 합계
                          </td>
                          <td className="text-end f-bold">
                            <DisplayNumber value={data?.totalSaleAmount} />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="row mt-25px align-items-center">
                    <div className="col-auto">
                      <div className="d-flex align-items-center flex-wrap">
                        <button
                          type="button"
                          className="btn btn-light w-90px btn_md"
                          onClick={handleGoToList}
                        >
                          목록
                        </button>
                      </div>
                    </div>
                    <div className="col">
                      <PaginationSub
                        totalCount={data?.totalSale}
                        currentPage={firstPage}
                        onChangeCallback={(e) => setFirstPage(e)}
                      />
                    </div>
                  </div>
                </div>

                {/** 매입 */}
                <div className="col-6">
                  <div className="table_stats">
                    검색 결과 <span>{data?.totalPurchase}</span>건
                  </div>
                  <div className="table_scroll mb-25px">
                    <table className="table table-bordered my_table align-row-table">
                      <colgroup>
                        <col style={{ width: '90px' }} />
                        <col style={{ width: '50px' }} />
                        <col style={{ width: '65px' }} />
                        <col style={{ width: '65px' }} />
                        <col style={{ width: '200px' }} />
                        <col style={{ width: '90px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          {detailSortHeaders(searchParams, handleColumnSort)}
                        </tr>
                      </thead>
                      <tbody>
                        {data?.dataPurchaseList?.map((item) => (
                          <tr>
                            <td className="text-center">{item.occurredAt}</td>
                            <td className="text-center">
                              <span className="pill_status h-30px color-1">
                                {item?.typeName}
                              </span>
                            </td>
                            <td className="text-center">{item.details}</td>
                            <td className="text-center">
                              {item.paymentStatus}
                            </td>
                            <td>{item.content}</td>
                            <td className="text-end">
                              <DisplayNumber value={item.totalAmount} />
                            </td>
                          </tr>
                        ))}
                        <tr className="sum sum_mint">
                          <td colSpan={5} className="text-center f-bold">
                            매입 합계
                          </td>
                          <td className="text-end f-bold">
                            <DisplayNumber value={data?.totalPurchaseAmount} />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="row mt-25px">
                    <div className="col-12">
                      <PaginationSub
                        totalCount={data?.totalPurchase}
                        currentPage={secondPage}
                        onChangeCallback={(e) => setSecondPage(e)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default List;
