import { useGetInsuranceAccessorySearch } from './hooks/useGetInsuranceAccessorySearch';
import EmptyTr from '../../../common/component/EmptyTr';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useGetInsuranceDeviceSearch } from './hooks/useGetInsuranceDeviceSearch';
import SortableTh from '../../../common/component/table/SortableTh';
import {
  applyListSortToSearchParams,
  cycleListSortDir,
  parseListSortFromSearchParams,
} from '../../../common/utils/listSort';

export const DeviceTable = () => {
  const { data } = useGetInsuranceDeviceSearch();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, Number(searchParams.get('page')) || 1);
  const size = Math.max(1, Number(searchParams.get('size')) || 10);
  const { sortBy, sortDir } = parseListSortFromSearchParams(searchParams);

  // Filter가 URL을 소유(onSubmit에서 navigate)하므로, 정렬은 기존 쿼리에 병합만 함
  const handleColumnSort = (sortKey: string) => {
    const next = cycleListSortDir(sortBy, sortDir, sortKey);
    setSearchParams(applyListSortToSearchParams(searchParams, next));
  };

  return (
    <div className="table_scroll mb-25px">
      <table className="table table-bordered my_table">
        <colgroup>
          <col style={{ width: '5%' }} />
          <col style={{ width: '120px' }} />
          <col style={{ width: '200px' }} />
          <col style={{ width: '100px' }} />
          <col style={{ width: '390px' }} />
          <col />
          <col style={{ width: '150px' }} />
        </colgroup>
        <thead>
          <tr>
            <th rowSpan={2}>No.</th>
            <SortableTh
              label="판매일"
              sortKey="saleDate"
              activeSortBy={sortBy}
              activeSortDir={sortDir}
              onSort={handleColumnSort}
              rowSpan={2}
            />
            <SortableTh
              label="센터명"
              sortKey="centerName"
              activeSortBy={sortBy}
              activeSortDir={sortDir}
              onSort={handleColumnSort}
              rowSpan={2}
            />
            <SortableTh
              label="고객명"
              sortKey="customerName"
              activeSortBy={sortBy}
              activeSortDir={sortDir}
              onSort={handleColumnSort}
              rowSpan={2}
            />
            <SortableTh
              label="상품명"
              sortKey="productName"
              activeSortBy={sortBy}
              activeSortDir={sortDir}
              onSort={handleColumnSort}
              rowSpan={2}
            />
            <th colSpan={4}>적합차수</th>
            <th rowSpan={2}>기능</th>
          </tr>
          <tr>
            <SortableTh
              label="1차"
              sortKey="txt1"
              activeSortBy={sortBy}
              activeSortDir={sortDir}
              onSort={handleColumnSort}
              className="w-140px"
            />
            <SortableTh
              label="2차"
              sortKey="txt2"
              activeSortBy={sortBy}
              activeSortDir={sortDir}
              onSort={handleColumnSort}
              className="w-140px"
            />
            <SortableTh
              label="3차"
              sortKey="txt3"
              activeSortBy={sortBy}
              activeSortDir={sortDir}
              onSort={handleColumnSort}
              className="w-140px"
            />
            <SortableTh
              label="4차"
              sortKey="txt4"
              activeSortBy={sortBy}
              activeSortDir={sortDir}
              onSort={handleColumnSort}
              className="w-140px"
            />
          </tr>
        </thead>
        <tbody>
          {(data?.list ?? []).length > 0 ? (
            data?.list.map((item, index) => {
              const hasWritable = [
                item.txt1,
                item.txt2,
                item.txt3,
                item.txt4,
              ].some((status) => status === '작성가능');
              return (
                <tr>
                  <td className="text-center">
                    {(page - 1) * size + index + 1}
                  </td>
                  <td className="text-center">{item.saleDate}</td>
                  <td>{item.franchiseName}</td>
                  <td className="text-center">
                    {item.customerAlias || item.customerName}
                  </td>
                  <td>{item.productName}</td>
                  <td className="text-center">{item.txt1}</td>
                  <td className="text-center">{item.txt2}</td>
                  <td className="text-center">{item.txt3}</td>
                  <td className="text-center">{item.txt4}</td>
                  <td className="text-center">
                    <button
                      className="btn btn_xs w-80px btn-light color-3 px-0 m-auto"
                      disabled={!hasWritable}
                      onClick={() =>
                        navigate(
                          process.env.PUBLIC_URL +
                            `/insurance/device/detail/${item.insuranceDocumentId}`,
                        )
                      }
                    >
                      작성하기
                    </button>
                  </td>
                </tr>
              );
            })
          ) : (
            <EmptyTr />
          )}
        </tbody>
      </table>
    </div>
  );
};
