import { SaleItemType } from '../../interface';
import EmptyTr from '../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';
import React from 'react';

interface Props {
  itemDataList: SaleItemType[];
}

export default function ItemDataList({ itemDataList }: Props) {
  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <div className="d-flex align-items-center justify-content-between">
          <h3 className="card_heading">상품목록</h3>
          {/* <button className="btn btn_xs w-80px btn-light color-3 px-0">상품 추가</button> */}
        </div>
        <div className="table_scroll mt-20px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '178px' }} />
              <col style={{ width: '178px' }} />
              <col style={{ width: '111px' }} />
              <col style={{ width: '20%' }} />
              <col style={{ width: '178px' }} />
              <col style={{ width: '111px' }} />
              {/*<col style={{ width: '178px' }} />*/}
              {/*<col style={{ width: '111px' }} />*/}
              <col style={{ width: '178px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>상품코드</th>
                <th>제조사</th>
                <th>분류</th>
                <th>상품명</th>
                <th>시리얼 번호</th>
                <th>방향</th>
                {/*<th>판매가(원)</th>*/}
                {/*<th>판매 수량</th>*/}
                <th>판매 금액(원)</th>
              </tr>
            </thead>
            <tbody>
              {itemDataList.length === 0 ? (
                <EmptyTr />
              ) : (
                <>
                  {itemDataList.map((item, idx) => (
                    <tr>
                      <td className="text-center">
                        {item.productDetailData?.productCode}
                      </td>
                      <td className="text-center">
                        {item.productDetailData?.manufacturerName}
                      </td>
                      <td className="text-center">
                        {item.productDetailData?.categoryName}
                      </td>
                      <td>{item.productDetailData?.productName}</td>
                      <td className="text-center">{item.serialNumber}</td>
                      <td className="text-center">{item.side}</td>
                      {/*<td className="text-end">150,000</td>*/}
                      {/*<td className="text-center">2</td>*/}
                      <td className="text-end">
                        <DisplayNumber value={item.payAmount} />
                      </td>
                    </tr>
                  ))}
                  <tr className="sum">
                    <td
                      className="text-center"
                      // colSpan={7}
                      colSpan={6}
                      style={{ fontWeight: '600' }}
                    >
                      합계
                    </td>
                    {/*<td className="text-center">6</td>*/}
                    <td className="text-end">
                      <DisplayNumber
                        value={itemDataList.reduce(
                          (acc, cur) => acc + Number(cur.payAmount),
                          0,
                        )}
                      />
                    </td>
                  </tr>
                </>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
