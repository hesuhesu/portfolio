import dayjs from 'dayjs';
import { GetOrdersFranchiseIdOrdersIdForm } from '../../interface/management_detail';

const BasicInfo = ({
  getOrdersFranchiseIdOrdersId,
}: {
  getOrdersFranchiseIdOrdersId: GetOrdersFranchiseIdOrdersIdForm;
}) => {
  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <div className="d-flex align-items-start justify-content-between">
          <h3 className="card_heading mb-20px">기본정보</h3>
        </div>

        {/* <div className="table_scroll mt-20px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '200px' }} />
              <col style={{ width: '37.5%' }} />
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>주문번호</th>
                <td>{getOrdersFranchiseIdOrdersId?.ordersData?.orderCode}</td>
                <th>고객명</th>
                <td>
                  {getOrdersFranchiseIdOrdersId?.ordersData?.customerNames}
                </td>
              </tr>
              <tr>
                <th>주문 일시</th>
                <td>
                  {getOrdersFranchiseIdOrdersId?.ordersData?.createdAt
                    ? dayjs(
                        getOrdersFranchiseIdOrdersId?.ordersData?.createdAt,
                      ).format('YYYY-MM-DD HH:mm:ss')
                    : '-'}
                </td>
                <th>상태</th>
                <td>
                  {getOrdersFranchiseIdOrdersId?.ordersData?.status === '1' ? (
                    <span className="pill_status color-1 h-30px">주문완료</span>
                  ) : getOrdersFranchiseIdOrdersId?.ordersData?.status ===
                    '2' ? (
                    <span className="pill_status color-3 h-30px">입고완료</span>
                  ) : (
                    <span className="pill_status color-2 h-30px">주문취소</span>
                  )}
                </td>
              </tr>
              <tr>
                <th>지점명</th>
                <td>
                  {getOrdersFranchiseIdOrdersId?.ordersData?.franchiseName}
                </td>
                <th>담당자</th>
                <td>{getOrdersFranchiseIdOrdersId?.ordersData?.managerName}</td>
              </tr>
            </tbody>
          </table>
        </div> */}

        <table className="table table-bordered my_table mw-unset m-0 mobile-border-left my_mobile_table">
          <colgroup>
            <col style={{ width: '33.3%' }} />
            <col />
          </colgroup>
          <tbody className="border-6n">
            <tr>
              <th>주문번호</th>
              <td className="p-5px">
                {getOrdersFranchiseIdOrdersId?.ordersData?.orderCode}
              </td>
            </tr>
            <tr>
              <th>고객명</th>
              <td className="p-5px">
                {getOrdersFranchiseIdOrdersId?.ordersData?.customerNames}
              </td>
            </tr>
            <tr>
              <th>주문 일시</th>
              <td className="p-5px">
                {getOrdersFranchiseIdOrdersId?.ordersData?.createdAt
                  ? dayjs(
                      getOrdersFranchiseIdOrdersId?.ordersData?.createdAt,
                    ).format('YYYY-MM-DD HH:mm:ss')
                  : '-'}
              </td>
            </tr>
            <tr>
              <th>상태</th>
              <td className="p-5px">
                {getOrdersFranchiseIdOrdersId?.ordersData?.status === '1' ? (
                  <span className="pill_status color-1 h-30px">주문완료</span>
                ) : getOrdersFranchiseIdOrdersId?.ordersData?.status === '2' ? (
                  <span className="pill_status color-3 h-30px">입고완료</span>
                ) : (
                  <span className="pill_status color-2 h-30px">주문취소</span>
                )}
              </td>
            </tr>
            <tr>
              <th>지점명</th>
              <td className="p-5px">
                {getOrdersFranchiseIdOrdersId?.ordersData?.franchiseName}
              </td>
            </tr>
            <tr>
              <th>담당자</th>
              <td className="p-5px">
                {getOrdersFranchiseIdOrdersId?.ordersData?.managerName}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BasicInfo;
