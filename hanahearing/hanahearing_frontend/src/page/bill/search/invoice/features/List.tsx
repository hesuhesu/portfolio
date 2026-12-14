import {
  BillInvoiceListElementType,
  BillInvoiceListMapType,
  BillListSearchParamType,
  defaultBillInvoiceListElement,
  GetHqInvoiceStatementApiForm,
  GetHqInvoiceStatementForm,
  GetHqInvoiceStatementFormItem,
} from '../../../interface/search';
import EmptyTr from '../../../../../common/component/EmptyTr';
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PaginationMain } from '../../../../../common/component/pagination/PaginationMain';
import { useModal } from '../../../../../common/hooks/useModal';
import BillInvoiceDetailInner from '../modal/BillInvoiceDetailInner';
import SortableTh from '../../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../../common/utils/listSort';
import { Dispatch, SetStateAction } from 'react';

const List = ({
  data,
  searchParams,
  setSearchParams,
}: {
  data: GetHqInvoiceStatementForm;
  searchParams: GetHqInvoiceStatementApiForm;
  setSearchParams: Dispatch<SetStateAction<GetHqInvoiceStatementApiForm>>;
}) => {
  const { handleModal, resetModal } = useModal();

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

  // useEffect(() => {
  //   if (currentDetail.invoiceHeaderId !== 0) {
  //     handleModal({
  //       isOpen: true,
  //       type: '',
  //       className: 'my_modal modal_bill',
  //       modalSize: 'md',
  //       title: currentDetail.title,
  //       contents: (
  //         <BillInvoiceDetailInner
  //           data={currentDetail}
  //           closeModal={closeModal}
  //         />
  //       ),
  //       closeAction: closeModal,
  //     });
  //   }
  // }, [currentDetail]);

  const handleDetail = (item: GetHqInvoiceStatementFormItem) => {
    handleModal({
      isOpen: true,
      type: '',
      className: 'my_modal',
      modalSize: 'xl',
      title: item.invoiceName,
      contents: <BillInvoiceDetailInner data={item} />,
    });
  };

  return (
    <div className="card mycard">
      <div className="card-body">
        <div className="table_stats">
          검색 결과 <span>{data?.totalCount ?? 0}</span>건
        </div>

        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '60px' }} />
              <col />
              <col style={{ width: '250px' }} />
              <col style={{ width: '150px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <SortableTh
                  label="제목"
                  sortKey="invoiceName"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="일자"
                  sortKey="statementMonth"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <th>상세보기</th>
              </tr>
            </thead>
            <tbody>
              {data?.list?.length === 0 ? (
                <EmptyTr />
              ) : (
                data?.list?.map((item, idx) => (
                  <tr>
                    {/* NOTE: reverse list index */}
                    <td className="text-center">
                      {data?.totalCount - (searchParams?.pageNo - 1) * 10 - idx}
                    </td>
                    <td className="text-center">{item.invoiceName}</td>
                    <td className="text-center">{item.statementMonth}</td>
                    <td className="text-center">
                      <button
                        className="btn btn-light w-68px btn_xs px-0 m-auto"
                        onClick={() => handleDetail(item)}
                      >
                        상세보기
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <PaginationMain totalCount={data?.totalCount ?? 0} />
      </div>
    </div>
  );
};

export default List;
