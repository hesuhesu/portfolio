import { useEffect, useState } from 'react';
import useGoToNavigation from '../../../common/hooks/useGoNavigation';
import { useGetOrdersFranchiseIdOrdersIdPayment } from './hooks/useGetOrdersFranchiseIdOrdersIdPayment';
import DisplayNumber from '../../../common/component/fields/number/DisplayNumber';
import { useModal } from '../../../common/hooks/useModal';
import { clearOrderDraft } from '../utils/orderDraftStorage';
import { useBase64 } from '../../../common/hooks/useBase64';

interface Data {
  franchiseId: number | null;
  ordersId: number | null;
}

const Success = () => {
  const { encode } = useBase64();
  const { goToNavigation } = useGoToNavigation();
  const { handleModal } = useModal();
  const [searchParams, setSearchParams] = useState<Data>({
    franchiseId: null,
    ordersId: null,
  });

  const deleteOrder = () => {
    const fid = localStorage.getItem('order_franchiseId');
    localStorage.removeItem('order_ordersId');
    localStorage.removeItem('order_franchiseId');
    localStorage.removeItem('order_paymentPrice');
    localStorage.removeItem('order_paymentMethod');
    localStorage.removeItem('order_paymentId');
    localStorage.removeItem('order_remainingDeposit');
    clearOrderDraft(fid ? Number(fid) : undefined);
  };
  const ordersId = localStorage.getItem('order_ordersId') || null;
  const franchiseId = localStorage.getItem('order_franchiseId') || null;
  const paymentPrice = Number(localStorage.getItem('order_paymentPrice'));
  const paymentMethod = localStorage.getItem('order_paymentMethod') || null;
  const remainingDeposit = localStorage.getItem('order_remainingDeposit');
  const { data: getOrdersFranchiseIdOrdersIdPayment } =
    useGetOrdersFranchiseIdOrdersIdPayment(searchParams);

  useEffect(() => {
    if (!ordersId || !franchiseId || isNaN(paymentPrice) || !paymentMethod) {
      deleteOrder();
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '잘못된 접근입니다.',
        type: 'error',
        depth: 1,
      });
      return;
    }

    // 결제 완료 진입 시 해당 가맹점 임시저장 삭제 (취소 버튼과 동일)
    clearOrderDraft(Number(franchiseId));

    // 예치금 결제는 이미 통합 API에서 처리 완료되었으므로,
    // 결제 완료 정보를 바로 조회
    setSearchParams({
      franchiseId: Number(franchiseId),
      ordersId: Number(ordersId),
    });
  }, []);

  const handleGoTOrderDetail = () => {
    deleteOrder();
    goToNavigation(
      `order/management/detail/${encode(Number(franchiseId))}/${encode(Number(ordersId))}`,
      {},
      true,
    );
  };

  const handleGoToOrderList = () => {
    deleteOrder();
    goToNavigation('order/management', {}, true);
  };

  function formatDateTime(isoString: string): string {
    const date = new Date(isoString);
    const pad = (n: number) => String(n).padStart(2, '0');

    return (
      `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ` +
      `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
    );
  }

  return (
    <>
      <h3 className="page_title mb-20px">주문관리</h3>

      <div className="box_order_complete">
        <img
          className="icon_malert"
          src={process.env.PUBLIC_URL + '/assets/icons/alert_icon_ok.svg'}
          alt=""
        />
        <p className="p_complete_text">주문이 완료되었습니다.</p>
        <div className="btn_complete_outer">
          <button
            className="btn btn-success btn_xl"
            onClick={handleGoTOrderDetail}
          >
            주문 상세 내역 보기
          </button>
          <button
            className="btn btn-light ms-5px btn_xl"
            onClick={handleGoToOrderList}
          >
            주문목록 돌아가기
          </button>
        </div>
      </div>

      <div className="card mycard mb-20px">
        <div className="card-body">
          <div className="d-flex align-items-start justify-content-between">
            <h3 className="card_heading">주문정보​</h3>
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
                  <td>
                    {getOrdersFranchiseIdOrdersIdPayment?.ordersData?.orderCode}
                  </td>
                  <th>고객명</th>
                  <td>
                    {
                      getOrdersFranchiseIdOrdersIdPayment?.ordersData
                        ?.customerNames
                    }
                  </td>
                </tr>
                <tr>
                  <th>주문 일시</th>
                  <td>
                    {getOrdersFranchiseIdOrdersIdPayment?.ordersData?.ordersAt}
                  </td>
                  <th>상태</th>
                  <td>
                    {getOrdersFranchiseIdOrdersIdPayment?.ordersData?.status ===
                    '1' ? (
                      <span className="pill_status color-1">주문완료</span>
                    ) : getOrdersFranchiseIdOrdersIdPayment?.ordersData
                        ?.status === '2' ? (
                      <span className="pill_status color-3">입고완료</span>
                    ) : (
                      <span className="pill_status color-2">주문취소</span>
                    )}
                  </td>
                </tr>
                <tr>
                  <th>지점명</th>
                  <td>
                    {
                      getOrdersFranchiseIdOrdersIdPayment?.ordersData
                        ?.franchiseName
                    }
                  </td>
                  <th>담당자</th>
                  <td>
                    {
                      getOrdersFranchiseIdOrdersIdPayment?.ordersData
                        ?.managerName
                    }
                  </td>
                </tr>
                <tr>
                  <th>주문 상품</th>
                  <td colSpan={3}>
                    {
                      getOrdersFranchiseIdOrdersIdPayment?.ordersData
                        ?.ordersItemExplain
                    }
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="card mycard mb-20px">
        <div className="card-body">
          <div className="d-flex align-items-start justify-content-between">
            <h3 className="card_heading">결제 정보</h3>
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
                  <th>결제 금액</th>
                  <td>
                    <DisplayNumber
                      value={
                        getOrdersFranchiseIdOrdersIdPayment?.ordersPaymentData
                          ?.paymentPrice
                      }
                    />
                    원
                  </td>
                  <th>결제 수단</th>
                  <td>
                    {getOrdersFranchiseIdOrdersIdPayment?.ordersPaymentData
                      ?.paymentMethod === 'D'
                      ? '예치금 결제'
                      : getOrdersFranchiseIdOrdersIdPayment?.ordersPaymentData
                            ?.paymentMethod === 'C'
                        ? '신용 카드'
                        : getOrdersFranchiseIdOrdersIdPayment?.ordersPaymentData
                              ?.paymentMethod === 'P'
                          ? '후입금 결제'
                          : ''}
                  </td>
                </tr>
                <tr>
                  <th>결제 상태</th>
                  <td>
                    {getOrdersFranchiseIdOrdersIdPayment?.ordersPaymentData
                      ?.paymentStatus === 'F'
                      ? '결제 완료'
                      : getOrdersFranchiseIdOrdersIdPayment?.ordersPaymentData
                            ?.paymentStatus === 'C'
                        ? '결제 취소'
                        : getOrdersFranchiseIdOrdersIdPayment?.ordersPaymentData
                              ?.paymentStatus === 'P'
                          ? '결제 대기'
                          : ''}
                  </td>
                  <th>결제 일시</th>
                  <td>
                    {formatDateTime(
                      getOrdersFranchiseIdOrdersIdPayment?.ordersPaymentData
                        ?.paymentAt,
                    )}
                  </td>
                </tr>
                <tr>
                  <th>결제 후 잔여 예치금</th>
                  <td>
                    <DisplayNumber
                      value={
                        remainingDeposit
                          ? Number(remainingDeposit)
                          : getOrdersFranchiseIdOrdersIdPayment
                              ?.ordersPaymentData?.remainingDeposit
                      }
                    />
                    원
                  </td>
                  <th>세금계산서 발급</th>
                  <td>
                    {getOrdersFranchiseIdOrdersIdPayment?.ordersPaymentData
                      ?.taxInvoiceIssued === 'Y'
                      ? '발급'
                      : getOrdersFranchiseIdOrdersIdPayment?.ordersPaymentData
                            ?.taxInvoiceIssued === 'N'
                        ? '미발급'
                        : ''}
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

export default Success;
