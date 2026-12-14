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
                <th>주문번호</th>
                <td>{getOrdersFranchiseIdOrdersId?.ordersData?.orderCode}</td>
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
                <th>주문 일시</th>
                <td>
                  {getOrdersFranchiseIdOrdersId?.ordersData?.createdAt
                    ? dayjs(
                        getOrdersFranchiseIdOrdersId?.ordersData?.createdAt,
                      ).format('YYYY-MM-DD HH:mm:ss')
                    : '-'}
                </td>
                <th>담당자</th>
                <td>{getOrdersFranchiseIdOrdersId?.ordersData?.managerName}</td>
              </tr>
              <tr>
                <th>지점명</th>
                <td>
                  {getOrdersFranchiseIdOrdersId?.ordersData?.franchiseName}
                </td>
                <th>전화번호</th>
                <td>
                  {getOrdersFranchiseIdOrdersId?.ordersData?.franchiseTel ||
                    '-'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BasicInfo;
