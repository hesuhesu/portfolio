import { useAtomValue } from 'jotai';
import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { jwtInfo } from '../../../../common/state';
import { GetOrdersFranchiseIdOrdersIdForm } from '../../interface/management_detail';

const PaymentInfo = ({
  getOrdersFranchiseIdOrdersId,
}: {
  getOrdersFranchiseIdOrdersId: GetOrdersFranchiseIdOrdersIdForm;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const { goToNavigation } = useGoToNavigation();

  const handleList = () => goToNavigation('order/management', {}, true);

  function formatDateTime(isoString: string): string {
    const date = new Date(isoString);
    const pad = (n: number) => String(n).padStart(2, '0');

    return (
      `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ` +
      `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
    );
  }

  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <div className="d-flex align-items-start justify-content-between">
          <h3 className="card_heading">결제 정보</h3>
        </div>

        <div className="table_scroll mt-20px mb-20px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '200px' }} />
              <col style={{ width: '37.5%' }} />
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>결제 금액(원)</th>
                <td>
                  {jwt?.role !== '3' ? (
                    <DisplayNumber
                      value={Number(
                        getOrdersFranchiseIdOrdersId?.ordersPaymentData
                          ?.paymentPrice,
                      )}
                    />
                  ) : (
                    '열람 권한 없음'
                  )}
                </td>
                <th>결제 수단</th>
                <td>
                  {getOrdersFranchiseIdOrdersId?.ordersPaymentData
                    ?.paymentMethod === 'D'
                    ? '예치금 결제'
                    : getOrdersFranchiseIdOrdersId?.ordersPaymentData
                          ?.paymentMethod === 'C'
                      ? '신용 카드'
                      : getOrdersFranchiseIdOrdersId?.ordersPaymentData
                            ?.paymentMethod === 'P'
                        ? '후입금 결제'
                        : ''}
                </td>
              </tr>
              <tr>
                <th>결제 상태</th>
                <td>
                  {getOrdersFranchiseIdOrdersId?.ordersPaymentData
                    ?.paymentStatus === 'F'
                    ? '결제 완료'
                    : getOrdersFranchiseIdOrdersId?.ordersPaymentData
                          ?.paymentStatus === 'C'
                      ? '결제 취소'
                      : getOrdersFranchiseIdOrdersId?.ordersPaymentData
                            ?.paymentStatus === 'P'
                        ? '결제 대기'
                        : ''}
                </td>
                <th>결제 일시</th>
                <td>
                  {formatDateTime(
                    getOrdersFranchiseIdOrdersId?.ordersPaymentData
                      ?.paymentAt ?? '',
                  )}
                </td>
              </tr>
              <tr>
                <th>결제 후 잔여 예치금(원)</th>
                <td>
                  {jwt?.role !== '3' ? (
                    <DisplayNumber
                      value={Number(
                        getOrdersFranchiseIdOrdersId?.ordersPaymentData
                          ?.remainingDeposit,
                      )}
                    />
                  ) : (
                    '열람 권한 없음'
                  )}
                </td>
                <th></th>
                <td></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex-center-between">
          <button className="btn btn-light w-90px btn_md" onClick={handleList}>
            목록
          </button>
          {/*
          <button
            className="btn btn-light color-4 w-90px btn_md"
            onClick={handleOrderCancel}
          >
            발주취소
          </button>
          * */}
        </div>
      </div>
    </div>
  );
};

export default PaymentInfo;
