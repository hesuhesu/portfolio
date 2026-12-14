import { useState } from 'react';
import PaginationSub from '../../../../common/component/pagination/PaginationSub';
import { GetIncomingOrdersIdOrderItemsForm } from '../../interface/register';
import EmptyTr from '../../../../common/component/EmptyTr';

const OrderInfo = ({
  getIncomingOrdersIdOrderItems,
}: {
  getIncomingOrdersIdOrderItems: GetIncomingOrdersIdOrderItemsForm;
}) => {
  const [pageNo, setPageNo] = useState<number>(1);
  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <h3 className="card_heading mb-20px">주문 정보</h3>

        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '160px' }} />
              <col style={{ width: '160px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: 'auto' }} />
              {/*<col style={{ width: '120px' }} />*/}
              <col style={{ width: '120px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '300px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>상품코드</th>
                <th>제조사</th>
                <th>분류</th>
                <th>상품명</th>
                {/*<th>방향</th>*/}
                <th>수량</th>
                <th>입고 대기 수량</th>
                <th>센터명</th>
              </tr>
            </thead>
            <tbody>
              {getIncomingOrdersIdOrderItems?.orderItemList?.length > 0 ? (
                getIncomingOrdersIdOrderItems?.orderItemList.map((item) => (
                  <tr>
                    <td className="text-center">{item.productCode}</td>
                    <td className="text-center">{item.manufacturerName}</td>
                    <td className="text-center">{item.categoryName}</td>
                    <td className="px-5px">
                      {/*
                    <input type="" className="form-control" value="A110-0101" />
                    * */}
                      {item.productName}
                    </td>
                    {/*<td className="text-center">{item.earSide}</td>*/}
                    <td className="text-center">{item.receivedQuantity}</td>
                    {/*
                  <td className="px-5px">
                    <input type="" className="form-control" value="A110-0101" />
                  </td>
                  * */}
                    <td className="text-center">{item.pendingQuantity}</td>
                    <td className="text-center"></td>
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
          <div className="col-4"></div>
          <div className="col-4 d-flex align-items-center justify-content-end">
            {/*
            <button className="btn btn-primary color-2 w-90px btn_md">
              저장
            </button>
            <button className="btn btn-light color-4 w-90px btn_md ms-5px">
              취소
            </button>
            * */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderInfo;
