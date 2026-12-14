import { useGetInsuranceAccessorySearch } from './hooks/useGetInsuranceAccessorySearch';
import EmptyTr from '../../../common/component/EmptyTr';
import { useNavigate, useSearchParams } from 'react-router-dom';
import dayjs from 'dayjs';
import SortableTh from '../../../common/component/table/SortableTh';
import {
  applyListSortToSearchParams,
  cycleListSortDir,
  parseListSortFromSearchParams,
} from '../../../common/utils/listSort';

// 내구연한 = 표준계약서 계약일(contract_dt) + 5년 1일
const getDurabilityDate = (standardContractDt?: string) => {
  if (!standardContractDt?.trim()) {
    return '미출력';
  }

  const durabilityDate = dayjs(standardContractDt).add(5, 'year').add(1, 'day');
  return durabilityDate.isValid()
    ? durabilityDate.format('YYYY-MM-DD')
    : '미출력';
};

export const Table = () => {
  const { data } = useGetInsuranceAccessorySearch();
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
          <col style={{ width: '220px' }} />
          <col style={{ width: '200px' }} />
          <col />
          <col style={{ width: '260px' }} />
          <col style={{ width: '260px' }} />
          <col style={{ width: '180px' }} />
          <col style={{ width: '150px' }} />
        </colgroup>
        <thead>
          <tr>
            <th>No.</th>
            <SortableTh
              label="판매일"
              sortKey="saleDate"
              activeSortBy={sortBy}
              activeSortDir={sortDir}
              onSort={handleColumnSort}
            />
            <SortableTh
              label="고객명"
              sortKey="customerName"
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
              label="보청기 구매 표준계약서"
              sortKey="buyContractDt"
              activeSortBy={sortBy}
              activeSortDir={sortDir}
              onSort={handleColumnSort}
            />
            <SortableTh
              label="보청기 구입 급여 청구서"
              sortKey="payContractDt"
              activeSortBy={sortBy}
              activeSortDir={sortDir}
              onSort={handleColumnSort}
            />
            <SortableTh
              label="내구연한"
              sortKey="standardContractDt"
              activeSortBy={sortBy}
              activeSortDir={sortDir}
              onSort={handleColumnSort}
            />
            <th>서류 작성</th>
          </tr>
        </thead>
        <tbody>
          {(data?.list ?? []).length > 0 ? (
            data?.list.map((item, index) => (
              <tr key={item.insuranceDocumentId}>
                <td className="text-center">{(page - 1) * size + index + 1}</td>
                <td className="text-center">{item.saleDate}</td>
                <td className="text-center">
                  {item.customerAlias || item.customerName}
                </td>
                <td>{item.productName}</td>
                <td className="text-center">
                  {item.buyContractDt
                    ? dayjs(item.buyContractDt).format('YYYY-MM-DD')
                    : '미출력'}
                </td>
                <td className="text-center">
                  {item.payContractDt
                    ? dayjs(item.payContractDt).format('YYYY-MM-DD')
                    : '미출력'}
                </td>
                <td className="text-center">
                  {getDurabilityDate(item.standardContractDt)}
                </td>
                <td className="text-center">
                  <button
                    className="btn btn_xs w-80px btn-light color-3 px-0 m-auto"
                    onClick={() =>
                      navigate(
                        process.env.PUBLIC_URL +
                          `/insurance/accessory/detail/${item.insuranceDocumentId}`,
                      )
                    }
                  >
                    작성하기
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <EmptyTr />
          )}
        </tbody>
      </table>
    </div>
  );
};
