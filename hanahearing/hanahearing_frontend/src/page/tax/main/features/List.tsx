import {
  defaultTaxSearchElement,
  TaxSearchElementType,
  TaxSearchMapType,
  TaxSearchSearchParamType,
} from '../../interface';
import { PaginationMain } from '../../../../common/component/pagination/PaginationMain';
import EmptyTr from '../../../../common/component/EmptyTr';
import React, { useState } from 'react';
import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';
import { useModal } from '../../../../common/hooks/useModal';
import TaxDetailInner from './modal/TaxDetailInner';
import dayjs from 'dayjs';
import { useFormContext } from 'react-hook-form';
import SortableTh from '../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../common/utils/listSort';
import { Dispatch, SetStateAction } from 'react';

interface Props {
  taxInvoiceSales: TaxSearchMapType;
  searchParams: TaxSearchSearchParamType;
  setSearchParams: Dispatch<SetStateAction<TaxSearchSearchParamType>>;
}

export default function List({
  taxInvoiceSales,
  searchParams,
  setSearchParams,
}: Props) {
  const list = taxInvoiceSales.simpleTaxInvoiceExList.simpleTaxInvoiceEx;
  const totalCount = taxInvoiceSales.maxIndex;
  const pageNo = taxInvoiceSales.currentPage;

  const { handleModal } = useModal();
  const { getValues } = useFormContext<TaxSearchSearchParamType>();
  const [currentTaxElement, setCurrentTaxElement] =
    useState<TaxSearchElementType>(defaultTaxSearchElement);

  // 캐시 목록 전체 서버 정렬 (사업자번호·대표자 포함)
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
      pageNo: '1',
    }));
  };

  const btnDetail = (item: TaxSearchElementType) => {
    setCurrentTaxElement(item);

    handleModal({
      isOpen: true,
      type: '',
      modalSize: 'lg',
      title: '세금계산서 상세',
      contents: (
        <TaxDetailInner
          item={item}
          franchiseId={
            item.franchiseId != null
              ? String(item.franchiseId)
              : taxInvoiceSales.listFranchiseId != null
                ? String(taxInvoiceSales.listFranchiseId)
                : getValues('franchiseId')
          }
        />
      ),
      className: 'my_modal',
      closeAction: () => setCurrentTaxElement(defaultTaxSearchElement),
    });
  };

  return (
    <>
      <div className="card mycard">
        <div className="card-body">
          <h3 className="card_heading mb-20px">세금계산서 발급 목록</h3>
          <div className="table_stats">
            검색 결과 <span>{totalCount}</span>건
          </div>

          <div className="table_scroll mb-25px">
            <table className="table table-bordered my_table">
              <colgroup>
                <col style={{ width: '80px' }} />
                <col style={{ width: '200px' }} />
                <col style={{ width: '140px' }} />
                <col />
                <col style={{ width: '200px' }} />
                <col style={{ width: '125px' }} />
                <col style={{ width: '125px' }} />
                <col style={{ width: '125px' }} />
                <col style={{ width: '125px' }} />
                <col style={{ width: '150px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <SortableTh
                    label="발행일자"
                    sortKey="issueDT"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="과세"
                    sortKey="taxType"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="공급받는자 상호"
                    sortKey="invoiceeCorpName"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="사업자번호"
                    sortKey="invoiceeCorpNum"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="대표자"
                    sortKey="invoiceeCEOName"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="공급가액(원)"
                    sortKey="amountTotal"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="세액(원)"
                    sortKey="taxTotal"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="합계"
                    sortKey="totalAmount"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                  <th>상세보기</th>
                </tr>
              </thead>
              <tbody>
                {list.length === 0 ? (
                  <EmptyTr />
                ) : (
                  <>
                    {list.map((item, idx) => (
                      <tr
                        className={
                          currentTaxElement.ntssendKey === item.ntssendKey
                            ? 'grey'
                            : ''
                        }
                      >
                        {/* NOTE: reverse list index */}
                        <td className="text-center">
                          {totalCount - (pageNo - 1) * 10 - idx}
                        </td>
                        <td className="text-center">
                          {dayjs(item.issueDT).isValid() &&
                            dayjs(item.issueDT).format('YYYY-MM-DD HH:mm:ss')}
                        </td>
                        <td className="text-center">
                          {item.taxType === 1
                            ? '과세'
                            : item.taxType === 2
                              ? '영세'
                              : item.taxType === 3
                                ? '면세'
                                : ''}
                        </td>
                        <td>{item.invoiceeCorpName}</td>
                        <td className="text-center">{item.invoiceeCorpNum}</td>
                        <td className="text-center">{item.invoiceeCEOName}</td>
                        <td className="text-end">
                          <DisplayNumber value={item.amountTotal} />
                        </td>
                        <td className="text-end">
                          <DisplayNumber value={item.taxTotal} />
                        </td>
                        <td className="text-end">
                          <DisplayNumber value={item.totalAmount} />
                        </td>
                        <td className="text-center">
                          <span
                            className="pill_status color-5 pointer"
                            onClick={() => btnDetail(item)}
                          >
                            상세보기
                          </span>
                        </td>
                      </tr>
                    ))}
                    {/* NOTE: 바로빌 api가 누계 행을 표현하기 힘듬 */}
                    {/*<tr className="sum">
                      <td className="text-center f-semibold f-15" colSpan={6}>
                        합계
                      </td>
                      <td className="text-end">
                        <DisplayNumber value={2180000} />
                      </td>
                      <td className="text-end">
                        <DisplayNumber value={218000} />
                      </td>
                      <td className="text-end">
                        <DisplayNumber value={2398000} />
                      </td>
                      <td></td>
                    </tr>*/}
                  </>
                )}
              </tbody>
            </table>
          </div>

          <PaginationMain totalCount={totalCount} />
        </div>
      </div>
    </>
  );
}
