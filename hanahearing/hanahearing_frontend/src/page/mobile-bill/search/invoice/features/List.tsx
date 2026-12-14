import EmptyTr from '../../../../../common/component/EmptyTr';
import { PaginationMain } from '../../../../../common/component/pagination/PaginationMain';
import { useModal } from '../../../../../common/hooks/useModal';
import {
  BillInvoiceListMapType,
  BillListSearchParamType,
  GetHqInvoiceStatementApiForm,
  GetHqInvoiceStatementForm,
  GetHqInvoiceStatementFormItem,
} from '../../../interface/search';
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
        {/* 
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
                <th>제목</th>
                <th>일자</th>
                <th>상세보기</th>
              </tr>
            </thead>
            <tbody>
              {data?.list?.length === 0 ? (
                <EmptyTr />
              ) : (
                data?.list?.map((item, idx) => (
                  <tr>
                    // NOTE: reverse list index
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
        </div> */}

        {/* 260102 모바일 테이블 레이아웃으로 변경 - 상단의 기존 테이블 혹시 몰라 일단 주석 처리 */}

        <div className="table_scroll mb-10px">
          <table className="table table-bordered my_table">
            <thead>
              <tr>
                <SortableTh
                  label="일자"
                  sortKey="statementMonth"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="제목"
                  sortKey="invoiceName"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
              </tr>
            </thead>
          </table>
        </div>

        <table className="table table-bordered my_table mw-unset my_mobile_table mb-25px">
          <colgroup>
            <col style={{ width: '33.3%' }} />
            <col />
          </colgroup>
          <tbody className="border-4n">
            {data?.list?.length === 0 ? (
              <EmptyTr />
            ) : (
              data?.list?.map((item, idx) => (
                <>
                  <tr>
                    <th>No.</th>
                    {/* NOTE: reverse list index */}
                    <td className="p-5px">
                      {data?.totalCount - (searchParams?.pageNo - 1) * 10 - idx}
                    </td>
                  </tr>
                  <tr>
                    <th>제목</th>
                    <td>{item.invoiceName}</td>
                  </tr>
                  <tr>
                    <th>일자</th>
                    <td>{item.statementMonth}</td>
                  </tr>
                  <tr className="under-line">
                    <th>상세보기</th>
                    <td>
                      <button
                        className="btn btn-light w-68px btn_xs px-0"
                        onClick={() => handleDetail(item)}
                      >
                        상세보기
                      </button>
                    </td>
                  </tr>
                </>
              ))
            )}
          </tbody>
        </table>

        <PaginationMain totalCount={data?.totalCount ?? 0} />
      </div>
    </div>
  );
};

export default List;
