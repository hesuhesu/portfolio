import { Tab, Tabs } from 'react-bootstrap';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import { PaginationMain } from '../../../../../common/component/pagination/PaginationMain';
import {
  GetStatMarginManufacturerApiForm,
  GetStatMarginManufacturerForm,
} from '../../../interface/sales_revenue';
import DisplayNumber from '../../../../../common/component/fields/number/DisplayNumber';
import EmptyTr from '../../../../../common/component/EmptyTr';
import { BarLineChart } from '../../chart/BarLineChart';
import { Dispatch, SetStateAction } from 'react';
import SortableTh from '../../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../../common/utils/listSort';

const List = ({
  data,
  pageNo,
  searchParams,
  setSearchParams,
}: {
  data: GetStatMarginManufacturerForm;
  pageNo: number;
  searchParams: GetStatMarginManufacturerApiForm;
  setSearchParams: Dispatch<SetStateAction<GetStatMarginManufacturerApiForm>>;
}) => {
  const { goToNavigation } = useGoToNavigation();

  const handleColumnSort = (key: string) => {
    const next = cycleListSortDir(
      searchParams.sortBy,
      searchParams.sortDir,
      key,
    );
    setSearchParams((prev) => ({
      ...prev,
      sortBy: next.sortBy,
      sortDir: next.sortDir,
      pageNo: 1,
    }));
  };

  const handleGoToSecond = (key: string | null) => {
    if (!key || key === '1') return;

    goToNavigation(`statistics/sales_revenue/tab2_2`, {}, false);
  };

  return (
    <>
      <div className="tab-content">
        <div className="card mycard">
          <div className="card-body">
            <Tabs
              defaultActiveKey="1"
              className="my_subtabs mb-20px"
              onSelect={(e) => handleGoToSecond(e)}
            >
              <Tab eventKey="1" title="제조사별 마진율 ">
                <div className="tab-content">
                  <h3 className="card_heading mb-20px">상품 마진율</h3>
                  {data?.dataList?.length > 0 && (
                    <div className="sales_chart_wrap">
                      <BarLineChart data={data?.dataList} />
                    </div>
                  )}
                  <div className="table_stats">
                    검색 결과 <span>{data?.total ?? 0}</span>건
                  </div>
                  <div className="table_scroll mb-25px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '70px' }} />
                        <col style={{ width: '259px' }} />
                        <col style={{ width: '15.89%' }} />
                        <col style={{ width: '15.89%' }} />
                        <col style={{ width: '15.89%' }} />
                        <col style={{ width: '15.89%' }} />
                        <col style={{ width: '15.89%' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>NO.</th>
                          <SortableTh
                            label="상품명"
                            sortKey="productName"
                            activeSortBy={searchParams.sortBy}
                            activeSortDir={searchParams.sortDir}
                            onSort={handleColumnSort}
                          />
                          <SortableTh
                            label="원가(원)"
                            sortKey="originalPrice"
                            activeSortBy={searchParams.sortBy}
                            activeSortDir={searchParams.sortDir}
                            onSort={handleColumnSort}
                            className="text-end"
                          />
                          <SortableTh
                            label="판매건수(건)"
                            sortKey="saleCount"
                            activeSortBy={searchParams.sortBy}
                            activeSortDir={searchParams.sortDir}
                            onSort={handleColumnSort}
                            className="text-end"
                          />
                          <SortableTh
                            label="판매액(원)"
                            sortKey="saleAmount"
                            activeSortBy={searchParams.sortBy}
                            activeSortDir={searchParams.sortDir}
                            onSort={handleColumnSort}
                            className="text-end"
                          />
                          <SortableTh
                            label="마진(원)"
                            sortKey="marginAmount"
                            activeSortBy={searchParams.sortBy}
                            activeSortDir={searchParams.sortDir}
                            onSort={handleColumnSort}
                            className="text-end"
                          />
                          <SortableTh
                            label="마진율(%)"
                            sortKey="marginRate"
                            activeSortBy={searchParams.sortBy}
                            activeSortDir={searchParams.sortDir}
                            onSort={handleColumnSort}
                            className="text-end"
                          />
                        </tr>
                      </thead>
                      <tbody>
                        {data?.dataList?.length > 0 ? (
                          <>
                            {data?.dataList?.map((item, index) => (
                              <tr key={item.productId}>
                                <td className="text-center">
                                  {index + 1 + (pageNo - 1) * 10}
                                </td>
                                <td>{item.productName}</td>
                                <td className="text-end">
                                  {item.originalPrice ? (
                                    <DisplayNumber value={item.originalPrice} />
                                  ) : (
                                    '-'
                                  )}
                                </td>
                                <td className="text-end">
                                  {item.saleCount ? (
                                    <DisplayNumber value={item.saleCount} />
                                  ) : (
                                    '-'
                                  )}
                                </td>
                                <td className="text-end">
                                  {item.saleAmount ? (
                                    <DisplayNumber value={item.saleAmount} />
                                  ) : (
                                    '-'
                                  )}
                                </td>
                                <td
                                  className={`text-end ${item.marginAmount < 0 ? 'text-danger' : ''}`}
                                >
                                  {item.marginAmount ? (
                                    <DisplayNumber value={item.marginAmount} />
                                  ) : (
                                    '-'
                                  )}
                                </td>
                                <td
                                  className={`text-end ${item.marginRate < 0 ? 'text-danger' : ''}`}
                                >
                                  {item.marginRate ? (
                                    <DisplayNumber
                                      value={
                                        Math.round(item.marginRate * 10) / 10
                                      }
                                    />
                                  ) : (
                                    '-'
                                  )}
                                </td>
                              </tr>
                            ))}
                            <tr className="sum">
                              <td></td>
                              <td></td>
                              <td></td>
                              <td className="text-end">
                                <DisplayNumber value={data?.totalSaleCount} />
                              </td>
                              <td className="text-end">
                                <DisplayNumber value={data?.totalSaleAmount} />
                              </td>
                              <td
                                className={`text-end ${data?.totalMarginAmount < 0 ? 'text-danger' : ''}`}
                              >
                                <DisplayNumber
                                  value={data?.totalMarginAmount}
                                />
                              </td>
                              <td></td>
                            </tr>
                          </>
                        ) : (
                          <EmptyTr />
                        )}
                      </tbody>
                    </table>
                  </div>
                  <div className="row mt-25px">
                    <div className="col-12">
                      <PaginationMain totalCount={data?.total ?? 0} />
                    </div>
                  </div>
                </div>
              </Tab>
              <Tab eventKey="2" title="가맹점별 마진율 " />
            </Tabs>
          </div>
        </div>
      </div>
    </>
  );
};

export default List;
