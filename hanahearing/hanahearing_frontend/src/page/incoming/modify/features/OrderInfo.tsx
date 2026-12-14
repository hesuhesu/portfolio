import { useState } from 'react';
import { useModal } from '../../../../common/hooks/useModal';
import OrderListBody from '../../mod/OrderListBody';
import { GetIncomingIncomingIdForm } from '../../interface/management';
import SingleDatepicker from '../../../../common/component/datepicker/SingleDatepicker';

interface List {
  userId: number;
  name: string;
}

const OrderInfo = ({
  data,
  setData,
  getFranchiseFranchiseIdAllUsers,
}: {
  data: GetIncomingIncomingIdForm;
  setData: React.Dispatch<React.SetStateAction<GetIncomingIncomingIdForm>>;
  getFranchiseFranchiseIdAllUsers?: List[];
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
                  <th className="border-blue-left">
                    입고 일자
                    <span className="text-with-circle" />
                  </th>
                  <td className="px-5px">
                    <SingleDatepicker
                      onChange={(date: string) =>
                        setData((prev) => ({ ...prev!, incomingDate: date }))
                      }
                      value={data?.incomingDate}
                      className=""
                    />
                  </td>
                </tr>
                <tr>
                  <th className="border-blue-left">
                    담당자
                    <span className="text-with-circle" />
                  </th>
                  <td className="px-5px">
                    <select
                      className="form-select"
                      value={data?.userId}
                      onChange={(e) => {
                        setData((prev) => ({
                          ...prev!,
                          userId: Number(e.target.value),
                        }));
                      }}
                    >
                      {getFranchiseFranchiseIdAllUsers?.map(
                        (user: { userId: number; name: string }) => (
                          <option key={user.userId} value={user.userId}>
                            {user.name}
                          </option>
                        ),
                      )}
                    </select>
                  </td>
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
                  <th className="border-blue-left">
                    비고
                    <span className="text-with-circle" />
                  </th>
                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      value={data?.remark}
                      onChange={(e) => {
                        setData({ ...data, remark: e.target.value });
                      }}
                    />
                  </td>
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
