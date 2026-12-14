import DisplayNumber from '../../../../../common/component/fields/number/DisplayNumber';
import { GetPostpaidPostpaidHqInvoiceIdForm } from '../../../interface/post_deposit';

const ListDetail = ({
  getPostpaidPostpaidHqInvoiceId,
}: {
  getPostpaidPostpaidHqInvoiceId: GetPostpaidPostpaidHqInvoiceIdForm;
}) => {
  return (
    <div className="card mycard">
      <div className="card-body">
        <h3 className="card_heading mb-20px">미수금 내역 상세 정보</h3>

        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '190px' }} />
              <col style={{ width: '80px' }} />
              <col style={{ width: '130px' }} />
              <col style={{ width: '250px' }} />
              <col style={{ width: '110px' }} />
              <col style={{ width: '150px' }} />
              <col style={{ width: '110px' }} />
              <col style={{ width: '80px' }} />
              <col className="t-auto" />
              <col style={{ width: '100px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>센터명</th>
                <th>구분</th>
                <th>브랜드</th>
                <th>내용</th>
                <th>수량</th>
                <th>금액</th>
                <th>일자</th>
                <th>발행</th>
                <th>비고</th>
                <th>상태</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="text-center">
                  {getPostpaidPostpaidHqInvoiceId?.centerName
                    ? getPostpaidPostpaidHqInvoiceId?.centerName
                    : '-'}
                </td>
                <td className="text-center">
                  {getPostpaidPostpaidHqInvoiceId?.typeName
                    ? getPostpaidPostpaidHqInvoiceId?.typeName
                    : '-'}
                </td>
                <td className="text-center">
                  {getPostpaidPostpaidHqInvoiceId?.brand
                    ? getPostpaidPostpaidHqInvoiceId?.brand
                    : '-'}
                </td>
                <td className="text-center">
                  {getPostpaidPostpaidHqInvoiceId?.content
                    ? getPostpaidPostpaidHqInvoiceId?.content
                    : '-'}
                </td>
                <td className="text-end">
                  {getPostpaidPostpaidHqInvoiceId?.quantity ? (
                    <DisplayNumber
                      value={getPostpaidPostpaidHqInvoiceId?.quantity}
                    />
                  ) : (
                    '-'
                  )}
                </td>
                <td className="text-end">
                  {getPostpaidPostpaidHqInvoiceId?.amount ? (
                    <DisplayNumber
                      value={getPostpaidPostpaidHqInvoiceId?.amount}
                    />
                  ) : (
                    '-'
                  )}
                </td>
                <td className="text-center">
                  {getPostpaidPostpaidHqInvoiceId?.invoiceDate
                    ? getPostpaidPostpaidHqInvoiceId?.invoiceDate
                    : '-'}
                </td>
                <td className="text-center">
                  {getPostpaidPostpaidHqInvoiceId?.issuedFlag
                    ? '발행'
                    : '미발행'}
                </td>
                <td className="text-center">
                  {getPostpaidPostpaidHqInvoiceId?.remark
                    ? getPostpaidPostpaidHqInvoiceId?.remark
                    : '-'}
                </td>
                <td className="text-center">
                  {getPostpaidPostpaidHqInvoiceId?.paidFlag === true
                    ? '결제완료'
                    : '미수금'}
                </td>
              </tr>
              {/* <tr className="sum">
                <td colSpan={5} className="text-center f-semibold">
                  합계
                </td>
                <td className="text-end f-medium">700,000</td>
              </tr> */}
            </tbody>
          </table>
        </div>
        <div className="delivery_details mt-2x">
          <div>
            <span>배송</span>주문 날로부터 최대 2일 소요
          </div>
          <div>
            <span>교환</span>상품 수령으로부터 10일 이내
          </div>
          <div>
            <span>환불</span>상품 수령으로부터 60일 이내
          </div>
          <div>
            <span>수리</span>접수일자로부터 10일이내
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListDetail;
