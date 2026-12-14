import { useState } from 'react';
import { useModal } from '../../../../common/hooks/useModal';
import OrderListBody from '../../mod/OrderListBody';
import { GetIncomingIncomingIdForm } from '../../interface/management';

const OrderInfo = ({
  data,
  franchiseId,
}: {
  data: GetIncomingIncomingIdForm;
  franchiseId: number;
}) => {
  return (
    <>
      <div className="card mycard mb-20px">
        <div className="card-body">
          <div className="d-flex align-items-start justify-content-between">
            <h3 className="card_heading">기본정보</h3>
          </div>

          <div className="table_scroll mt-20px">
            <table className="table table-bordered my_table">
              <colgroup>
                <col style={{ width: '200px' }} />
                <col style={{ width: '37.5%' }} />
                <col style={{ width: '200px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>입고 번호</th>
                  <td>{data?.incomingCode}​</td>
                  <th>입고 일자</th>
                  <td>{data?.incomingDate}</td>
                </tr>
                <tr>
                  <th>담당자</th>
                  <td>{data?.charge}</td>
                  <th>주문서</th>
                  <td>
                    <span
                      className="pill_status color-5 not-allow-effect h-30px"
                      // onClick={handleOrderListSearch}
                    >
                      주문목록 불러오기
                    </span>
                  </td>
                </tr>
                <tr>
                  <th>주문번호</th>
                  <td>{data?.orderCode}</td>
                  <th>주문일시</th>
                  <td>{data?.orderDate}</td>
                </tr>
                <tr>
                  <th>센터명</th>
                  <td>{data?.centerName}</td>
                  <th>비고</th>
                  <td>{data?.remark}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default OrderInfo;
