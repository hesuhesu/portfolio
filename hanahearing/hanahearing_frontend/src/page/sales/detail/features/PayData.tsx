import { SaleBasicType, SalePayItemMapType } from '../../interface';
import EmptyTr from '../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';
import React from 'react';
import usePrintSaleDeliver from '../hooks/usePrintSaleDeliver';
import usePrintSaleContract from '../hooks/usePrintSaleContract';
import dayjs from 'dayjs';
import SalePaymentStatusChip from '../../features/SalePaymentStatusChip';

interface Props {
  payData: SalePayItemMapType;
  basicData: SaleBasicType;
  goToList: () => void;
  /** EXPERIENCE이면 판매 전용 출력 API 미호출 */
  detailSource?: 'SALE' | 'EXPERIENCE';
}

export default function PayData({
  payData,
  basicData,
  goToList,
  detailSource = 'SALE',
}: Props) {
  const payDataItemList =
    payData.payItemDataList?.filter((item) => !!item) ?? [];
  const payDataItemListPaid = payDataItemList.filter((p) => !p.payStatus);

  // 판매계약서 버튼
  const { mutate: mutatePrintContract } = usePrintSaleContract();
  const btnPrintSale = () => {
    basicData && mutatePrintContract(basicData);
  };

  // 인도완료증 버튼
  const { mutate: mutatePrintDeliver } = usePrintSaleDeliver();
  const btnPrintDeliver = () => {
    basicData && mutatePrintDeliver(basicData);
  };

  /** 체험: 1번째 완료 결제=선수금, 그다음부터 분할결제(1차)… / 일반 판매: 기존 전액·분할 규칙 */
  const payWayLabelForRow = (
    item: (typeof payDataItemList)[number],
    completedIndex: number,
  ): string => {
    if (item.payStatus) return '결제 취소';
    if (detailSource === 'EXPERIENCE') {
      if (completedIndex === 1) return '선수금';
      return `분할결제(${completedIndex - 1}차)`;
    }
    if (payData?.totalAmount === item.payAmount) return '전액결제';
    return `분할결제(${completedIndex}차)`;
  };

  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <div className="d-flex align-items-center justify-content-between">
          <h3 className="card_heading">결제 정보</h3>
        </div>
        <div className="table_scroll mt-20px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '20%' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '300px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '90px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>결제방식</th>
                <th>결제수단</th>
                <th>결제금액</th>
                <th>결제일시</th>
                <th>결제상태</th>
              </tr>
            </thead>
            <tbody>
              {payDataItemList.length === 0 ? (
                <EmptyTr />
              ) : (
                <>
                  {(() => {
                    let index = 0;

                    return payDataItemList.map((item, idx) => {
                      if (!item.payStatus) index += 1;

                      return (
                        <tr key={item.salesPurchaseHistoryId ?? idx}>
                          <td className="text-center">
                            {payWayLabelForRow(item, index)}
                          </td>
                          <td className="text-center">
                            {item.paymentTypeName}
                          </td>
                          <td className="text-end">
                            <DisplayNumber
                              value={item.payAmount ?? 0}
                              suffix={'원'}
                            />
                          </td>
                          <td className="text-center">
                            {dayjs(item.payDate).isValid() &&
                              dayjs(item.payDate).format('YYYY-MM-DD HH:mm')}
                          </td>
                          <td className="text-center">
                            <SalePaymentStatusChip
                              salePaymentStatus={item.payStatus}
                            />
                          </td>
                        </tr>
                      );
                    });
                  })()}
                  {payDataItemListPaid.length !== 0 &&
                    payData?.totalAmount !== payData?.paidAmount && (
                      <tr>
                        <td className="text-center">
                          {detailSource === 'EXPERIENCE'
                            ? `분할결제(${payDataItemListPaid.length}차)`
                            : `분할결제(${payDataItemListPaid.length + 1}차)`}
                        </td>
                        <td className="text-center">-</td>
                        <td className="text-end">
                          <DisplayNumber
                            value={Number(payData?.unpaidAmount ?? 0)}
                            suffix={'원'}
                          />
                        </td>
                        <td className="text-center">-</td>
                        <td className="text-center">
                          <SalePaymentStatusChip salePaymentStatus={''} />
                        </td>
                      </tr>
                    )}
                </>
              )}
            </tbody>
          </table>
        </div>
        <div className="payments_box_wrapper">
          <div className="payment_box color-1">
            <div className="title">총 결제 금액</div>
            <div className="amount">
              <DisplayNumber value={payData?.totalAmount ?? 0} suffix={'원'} />
            </div>
          </div>
          <div className="payment_box color-2">
            <div className="title">결제 완료 금액</div>
            <div className="amount">
              <DisplayNumber value={payData?.paidAmount ?? 0} suffix={'원'} />
            </div>
          </div>
          <div className="payment_box color-3">
            <div className="title">미수금</div>
            <div className="amount">
              <DisplayNumber value={payData?.unpaidAmount ?? 0} suffix={'원'} />
            </div>
          </div>
        </div>
        <div className="d-flex align-items-start justify-content-between mt-20px">
          <button className="btn btn-light w-90px btn_md" onClick={goToList}>
            목록
          </button>
          <div className="w-100 d-flex align-items-center justify-content-end">
            {basicData?.delivered && detailSource === 'SALE' && (
              <>
                <button
                  className="btn btn-success w-125px btn_md"
                  onClick={btnPrintSale}
                >
                  판매계약서 출력
                </button>
                <button
                  className="btn btn-primary w-125px btn_md ms-5px"
                  onClick={btnPrintDeliver}
                >
                  인도완료증 출력
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
