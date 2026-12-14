import EmptyTr from '../../../../common/component/EmptyTr';
import { PaginationMain } from '../../../../common/component/pagination/PaginationMain';
import { useModal } from '../../../../common/hooks/useModal';
import {
  GetHqInvoiceApiForm,
  GetHqInvoiceForm,
  GetHqInvoiceFormItem,
} from '../interface';
import InvoiceRegisterModal from '../mod/InvoiceRegisterModal';
import dayjs from 'dayjs';
import InvoiceDetailModal from '../mod/InvoiceDetailModal';
import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';
import useCheckboxHandler from '../../../../common/hooks/useCheckboxHandler';
import { usePostHqInvoicePayAvailableFlag } from '../hooks/usePostHqInvoicePayAvailableFlag';
import SortableTh from '../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../common/utils/listSort';
import { Dispatch, SetStateAction } from 'react';

interface ValuesForm {
  franchiseId: number;
  centerName: string;
}

const List = ({
  data,
  searchParams,
  setSearchParams,
  getFranchise,
}: {
  data: GetHqInvoiceForm;
  searchParams: GetHqInvoiceApiForm;
  setSearchParams: Dispatch<SetStateAction<GetHqInvoiceApiForm>>;
  getFranchise: ValuesForm[];
}) => {
  const { handleModal } = useModal();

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

  const handleInvoiceRegister = () => {
    handleModal({
      isOpen: true,
      className: 'my_modal',
      noHeader: true,
      modalSize: 'md',
      contents: (
        <InvoiceRegisterModal data={searchParams} getFranchise={getFranchise} />
      ),
      type: '',
    });
  };

  const handleInvoiceDetail = (item: GetHqInvoiceFormItem) => {
    handleModal({
      isOpen: true,
      className: 'my_modal',
      noHeader: true,
      modalSize: 'md',
      contents: <InvoiceDetailModal hqInvoiceId={item?.hqInvoiceId} />,
      type: '',
    });
  };

  const { mutate: postHqInvoicePayAvailableFlag } =
    usePostHqInvoicePayAvailableFlag();
  const { isCheck, isAllCheck, clickCheck, clickAllCheck, checkedItems } =
    useCheckboxHandler(
      data?.list ?? [],
      'hqInvoiceId',
      true,
      (item) => !item.payAvailableFlag,
    );
  const btnPayAvailableFlag = () => {
    const list = checkedItems.map((el) => el.hqInvoiceId);

    if (list.length === 0) {
      handleModal({
        isOpen: true,
        type: 'error',
        contents: '납부 허용 할 청구 건을 선택해주세요.',
      });

      return;
    }

    handleModal({
      isOpen: true,
      type: 'warning',
      contents: '납부 허용 처리 하시겠습니까?',
      callback: () =>
        postHqInvoicePayAvailableFlag({
          hqInvoiceIdList: list,
        }),
    });
  };

  return (
    <>
      <div className="card mycard">
        <div className="card-body">
          <div className="d-flex align-items-start justify-content-between">
            <h3 className="card_heading mb-20px">청구서 목록</h3>
          </div>
          <div className="table_stats">
            검색 결과 <span>{data?.totalCount}</span>건
          </div>

          <div className="table_scroll mb-25px">
            <table className="table table-bordered my_table">
              <colgroup>
                <col style={{ width: '40px' }} />
                <col style={{ width: '80px' }} />
                <col style={{ width: '190px' }} />
                <col style={{ width: '110px' }} />
                <col style={{ width: '130px' }} />
                <col style={{ width: '300px' }} />
                <col style={{ width: '110px' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '110px' }} />
                <col style={{ width: '110px' }} />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th className="text-center" onClick={clickAllCheck}>
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={isAllCheck}
                    />
                  </th>
                  <th>No.</th>
                  <SortableTh
                    label="센터명"
                    sortKey="centerName"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <SortableTh
                    label="구분"
                    sortKey="typeName"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <SortableTh
                    label="브랜드"
                    sortKey="brand"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <SortableTh
                    label="내용"
                    sortKey="content"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <SortableTh
                    label="수량"
                    sortKey="quantity"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <SortableTh
                    label="금액"
                    sortKey="amount"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <SortableTh
                    label="일자"
                    sortKey="invoiceDate"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <SortableTh
                    label="발행"
                    sortKey="issuedFlag"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <SortableTh
                    label="납부상태"
                    sortKey="paidFlag"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <SortableTh
                    label="납부허용"
                    sortKey="payAvailableFlag"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <SortableTh
                    label="비고"
                    sortKey="remark"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                </tr>
              </thead>
              <tbody>
                {data?.list?.length > 0 ? (
                  data?.list?.map((item, index) => (
                    <tr
                      style={{ cursor: 'pointer' }}
                      onClick={() => handleInvoiceDetail(item)}
                    >
                      <td
                        className="text-center"
                        onClick={(e) => {
                          e.stopPropagation();
                          clickCheck(item);
                        }}
                      >
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={isCheck(item)}
                          disabled={item.payAvailableFlag}
                        />
                      </td>
                      <td className="text-center">
                        {index + 1 + (Number(searchParams?.pageNo) - 1) * 10}
                      </td>
                      <td className="text-center">{item.centerName}</td>
                      <td className="text-center">{item.typeName}</td>
                      <td className="text-center">{item.brand}</td>
                      <td>{item.content}</td>
                      <td className="text-center">
                        <DisplayNumber value={item.quantity} />
                      </td>
                      <td className="text-end">
                        <DisplayNumber value={item.amount} />
                      </td>
                      <td className="text-center">
                        {dayjs(item.invoiceDate).format('YYYY.MM.DD')}
                      </td>
                      <td className="text-center">
                        {item.issuedFlag ? (
                          <span className="pill_status color-1">완료</span>
                        ) : (
                          <span className="pill_status color-4">대기</span>
                        )}
                      </td>
                      <td className="text-center">
                        {item.paidFlag ? (
                          <span className="pill_status color-1">완료</span>
                        ) : (
                          <span className="pill_status color-3">미완료</span>
                        )}
                      </td>
                      <td className="text-center">
                        {item.payAvailableFlag ? (
                          <span className="pill_status color-1">완료</span>
                        ) : (
                          <span className="pill_status color-3">미완료</span>
                        )}
                      </td>
                      <td>{item.remark}</td>
                    </tr>
                  ))
                ) : (
                  <EmptyTr />
                )}
              </tbody>
            </table>
          </div>

          <div className="row mt-25px">
            <div className="col-4"></div>
            <div className="col-4">
              <PaginationMain totalCount={data?.totalCount} />
            </div>
            <div className="col-4 d-flex align-items-center justify-content-end">
              <button
                className="btn btn-primary color-1 w-90px btn_md ms-5px"
                onClick={btnPayAvailableFlag}
                disabled={checkedItems.length === 0}
              >
                납부 허용
              </button>
              <button
                className="btn btn-primary color-3 w-90px btn_md ms-5px"
                onClick={handleInvoiceRegister}
              >
                신규 청구
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default List;
