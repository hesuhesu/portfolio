import Modal from 'react-bootstrap/Modal';
import { useState } from 'react';
import EmptyTr from '../../../../../common/component/EmptyTr';
import { useModal } from '../../../../../common/hooks/useModal';
import {
  GetHqInvoiceStatementFormItem,
  GetHqInvoiceStatementHqInvoiceStatementIdFormItem,
} from '../../../interface/search';
import { useGetHqInvoiceStatementHqInvoiceStatementId } from '../../hooks/useGetHqInvoiceStatementHqInvoiceStatementId';
import dayjs from 'dayjs';
import DisplayNumber from '../../../../../common/component/fields/number/DisplayNumber';
import SortableTh from '../../../../../common/component/table/SortableTh';
import {
  clientSortRows,
  cycleListSortDir,
  ListSortDir,
} from '../../../../../common/utils/listSort';

export default function BillInvoiceDetailInner({
  data,
}: {
  data: GetHqInvoiceStatementFormItem;
}) {
  const { resetModal } = useModal();
  // 청구서 목록
  const { data: getHqInvoiceStatementHqInvoiceStatementId } =
    useGetHqInvoiceStatementHqInvoiceStatementId(data?.hqInvoiceStatementId);

  // 전량 조회된 모달 테이블 — 클라이언트 정렬(clientSortRows)만 사용
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<ListSortDir | null>(null);
  const handleColumnSort = (sortKey: string) => {
    const next = cycleListSortDir(sortBy, sortDir, sortKey);
    setSortBy(next.sortBy);
    setSortDir(next.sortDir);
  };
  const sortedItems = clientSortRows(
    getHqInvoiceStatementHqInvoiceStatementId?.items ?? [],
    sortBy,
    sortDir,
  );

  const handleClose = () => resetModal(1);

  return (
    <>
      <Modal.Body>
        <div className="card card_bill" style={{ minHeight: 'auto' }}>
          {/* <div className="card-header">
            <div className="card-title">
              {getHqInvoiceStatementHqInvoiceStatementId?.header?.remark}
            </div>
          </div>
          <div className="card-body custom-scrollY">
            <table className="table w-100 table_bill">
              <colgroup>
                <col style={{ width: '45%' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <td className="text-center">제조사</td>
                  <td className="text-end pe-5">금액</td>
                </tr>
                {getHqInvoiceStatementHqInvoiceStatementId?.items?.length >
                0 ? (
                  getHqInvoiceStatementHqInvoiceStatementId?.items?.map(
                    (
                      item: GetHqInvoiceStatementHqInvoiceStatementIdFormItem,
                    ) => (
                      <tr>
                        <td className="text-center">
                          {item.brand ? item.brand : '-'}
                        </td>
                        <td className="text-end">
                          {typeof item.amount === 'number' ? (
                            <DisplayNumber value={item.amount} suffix={'원'} />
                          ) : (
                            '-'
                          )}
                        </td>
                      </tr>
                    ),
                  )
                ) : (
                  <EmptyTr />
                )}
              </tbody>
              <tfoot>
                <tr>
                  <td>총 미수액</td>
                  <td className="text-end">
                    <DisplayNumber
                      value={getHqInvoiceStatementHqInvoiceStatementId?.items?.reduce(
                        (
                          acc: number,
                          cur: GetHqInvoiceStatementHqInvoiceStatementIdFormItem,
                        ) => acc + cur.amount,
                        0,
                      )}
                      suffix={'원'}
                    />
                  </td>
                </tr>
              </tfoot>
            </table>
          </div> */}
          <div className="">
            <div className="table_scroll mb-25px">
              <table className="table table-bordered my_table">
                <colgroup>
                  <col style={{ width: '60px' }} />
                  <col style={{ width: '60px' }} />
                  <col className="t-auto" />
                  <col className="t-auto" />
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '120px' }} />
                </colgroup>
                <thead>
                  <tr>
                    <SortableTh
                      label="타입"
                      sortKey="type"
                      activeSortBy={sortBy}
                      activeSortDir={sortDir}
                      onSort={handleColumnSort}
                    />
                    <SortableTh
                      label="일자"
                      sortKey="invoiceDate"
                      activeSortBy={sortBy}
                      activeSortDir={sortDir}
                      onSort={handleColumnSort}
                    />
                    <SortableTh
                      label="브랜드"
                      sortKey="brand"
                      activeSortBy={sortBy}
                      activeSortDir={sortDir}
                      onSort={handleColumnSort}
                    />
                    <SortableTh
                      label="내용"
                      sortKey="content"
                      activeSortBy={sortBy}
                      activeSortDir={sortDir}
                      onSort={handleColumnSort}
                    />
                    <SortableTh
                      label="개수"
                      sortKey="quantity"
                      activeSortBy={sortBy}
                      activeSortDir={sortDir}
                      onSort={handleColumnSort}
                    />
                    <SortableTh
                      label="가격"
                      sortKey="amount"
                      activeSortBy={sortBy}
                      activeSortDir={sortDir}
                      onSort={handleColumnSort}
                    />
                  </tr>
                </thead>
                <tbody>
                  {sortedItems?.length > 0 ? (
                    sortedItems.map(
                      (
                        item: GetHqInvoiceStatementHqInvoiceStatementIdFormItem,
                      ) => (
                        <tr style={{ whiteSpace: 'nowrap' }}>
                          {/* NOTE: reverse list index */}
                          <td className="text-center">
                            {item.type === '1'
                              ? '주문'
                              : item.type === '2'
                                ? '수리'
                                : '기타'}
                          </td>
                          <td className="text-center">
                            {item.invoiceDate
                              ? dayjs(item.invoiceDate).format('YYYY.MM.DD')
                              : '-'}
                          </td>
                          <td className="text-center">
                            {item.brand ? item.brand : '-'}
                          </td>
                          <td className="text-center">{item.content}</td>
                          <td className="text-end">
                            {typeof item.quantity === 'number' ? (
                              <DisplayNumber
                                value={item.quantity}
                                suffix={'개'}
                              />
                            ) : (
                              '-'
                            )}
                          </td>
                          <td className="text-end">
                            {typeof item.amount === 'number' ? (
                              <DisplayNumber
                                value={item.amount}
                                suffix={'원'}
                              />
                            ) : (
                              '-'
                            )}
                          </td>
                        </tr>
                      ),
                    )
                  ) : (
                    <EmptyTr />
                  )}
                  <tr className="sum" style={{ whiteSpace: 'nowrap' }}>
                    <td colSpan={4} className="text-end f-semibold"></td>
                    <td className="text-center f-semibold">총 금액</td>
                    <td className="text-end f-medium">
                      {typeof getHqInvoiceStatementHqInvoiceStatementId?.header
                        ?.totalAmount === 'number' ? (
                        <DisplayNumber
                          value={
                            getHqInvoiceStatementHqInvoiceStatementId?.header
                              ?.totalAmount || 0
                          }
                          suffix={'원'}
                        />
                      ) : (
                        '-'
                      )}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        {/* <button
          className="btn btn-success color-4 btn_sm w-60px"
          onClick={handleClose}
        >
          출력
        </button> */}
        <button
          className="btn btn-primary btn_sm w-60px ms-5px"
          onClick={handleClose}
        >
          확인
        </button>
      </Modal.Footer>
    </>
  );
}
