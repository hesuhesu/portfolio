import dayjs from 'dayjs';
import EmptyTr from '../../../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../../../common/component/fields/number/DisplayNumber';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import InputNumberUc from '../../../../../../common/component/fields/number/InputNumberUc';
import InputNumberC from '../../../../../../common/component/fields/number/InputNumberC';
import InputRadioUc from '../../../../../../common/component/fields/radio/InputRadioUc';
import InputSelectUc from '../../../../../../common/component/fields/select/InputSelectUc';
import { useModal } from '../../../../../../common/hooks/useModal';
import SaleCancelInner from '../modal/sale/SaleCancelInner';
import { CustomerDetailCommonDataProvider } from '../../../features/CustomerDetailCommonDataProvider';
import {
  defaultSaleRequestPayment,
  SalePayItemType,
  SaleRequestPaymentType,
  SaleType,
} from '../../../../../sales/interface';
import usePostSaleDeliverCancel from '../../hooks/usePostSaleDeliverCancel';
import SaleContractPreviewInner from '../modal/sale/SaleContractPreviewInner';
import { useNavigate } from 'react-router-dom';
import useMobilePaymentRequest from '../../mobilePayment/useMobilePaymentRequest';
import { useAtomValue } from 'jotai/index';
import { jwtInfo } from '../../../../../../common/state';

interface Props {
  card: SaleType;
  btnModify?: (card: SaleType) => any;
  showCustomerButton?: boolean;
  hideEditButton?: boolean;
  franchiseCatId: string;
  franchiseBizno: string;
}

type StatusType = 'PENDING' | 'INPROGRESS' | 'PAID' | 'CANCELED' | undefined;

// 판매 카드
export default function CardSale({
  card,
  btnModify,
  showCustomerButton = false,
  hideEditButton = false,
  franchiseCatId,
  franchiseBizno,
}: Props) {
  const { handleModal } = useModal();
  const navigate = useNavigate();

  const basicData = card.basicData;
  const saleStatus = basicData?.saleStatus as StatusType; // PENDING - 결제 전 / INPROGRESS - 결제 중 / PAID - 결제 완료 / CANCELED - 판매 취소
  const itemList = card.itemDataList;
  const payData = card.payData;
  const payDataItemList =
    payData?.payItemDataList?.filter((item) => !!item) ?? [];
  const payDataItemListPaid = payDataItemList.filter((p) => !p.payStatus);
  const payDataItemListCanceled = payDataItemList.filter((p) => p.payStatus);
  const jwt = useAtomValue(jwtInfo);
  const userId = Number(jwt?.userId || 0);

  // 결제하기 표시 상태
  const [showPayment, setShowPayment] = useState<boolean>(false);
  const paymentRef = useRef<HTMLTableCellElement>(null);

  // 결제하기 표시 토글
  const togglePayment = () => {
    setShowPayment(!showPayment);
  };

  // 결제 금액 form
  const paymentForm = useForm<SaleRequestPaymentType>({
    defaultValues: defaultSaleRequestPayment,
  });

  // 결제하기 토글 시 결제 금액 초기화
  useEffect(() => {
    if (showPayment) {
      // 결제 내역 없을 시 결제할 총 금액으로 초기 세팅
      // 1차 결제 내역 있을 시 미수금으로 초기 세팅
      paymentForm.reset({
        ...defaultSaleRequestPayment,
        paidAmount:
          payDataItemListPaid.length === 0
            ? Number(payData?.totalAmount ?? 0)
            : Number(payData?.unpaidAmount ?? 0),
      });
    }

    if (showPayment && paymentRef.current) {
      paymentRef.current.scrollIntoView({
        block: 'center',
      });
    }
  }, [showPayment]);

  // 결제 방법 변경 시 할부개월 초기화
  useEffect(() => {
    paymentForm.setValue('installmentMonth', '00');
  }, [paymentForm.watch('paymentType')]);

  // 결제하기 할부 셀렉트 옵션
  const InstallmentMonthOption = () => {
    const list = [];

    for (let i = 0; i < 25; i++) {
      list.push(i.toString().padStart(2, '0'));
    }

    return (
      <>
        {list.map((l) => (
          <option value={l}>{l == '00' ? '일시불' : l}</option>
        ))}
      </>
    );
  };

  // 결제
  const {
    requestMobilePayment,
    requestMobilePaymentCancel,
    requestMobilePaymentCancelApiOnly,
  } = useMobilePaymentRequest();
  const btnPayment = () => {
    if (
      card.payData?.totalAmount &&
      Number(paymentForm.getValues('paidAmount')) >
        Number(card.payData?.unpaidAmount)
    ) {
      handleModal({
        isOpen: true,
        contents: '결제해야 할 금액보다 큰 결제 금액입니다.',
        type: 'alert',
      });

      return;
    }

    if (paymentForm.getValues('paymentType') == 1) {
      // NOTE: 신용카드 결제 시, 분할 결제할 때 영세 금액 먼저 처리 후 과세 금액 처리
      const isNoTax = (t: string | undefined) => t === 'Z' || t === '2';
      const isTax = (t: string | undefined) => t === 'T' || t === '1';

      // 신용카드 결제
      // 결제한 내역이 없을 경우
      if (payDataItemListPaid.length === 0) {
        // 결제 할 금액
        const payAmount = paymentForm.getValues('paidAmount') as number;

        // 결제 해야 할 영세(Z/2) 금액 합
        const payAmountNoTax = itemList.reduce(
          (acc, cur) => acc + Number(isNoTax(cur.taxType) ? cur.payAmount : 0),
          0,
        );

        // 결제 해야 할 과세(T/1) 금액 합
        const payAmountTax = itemList.reduce(
          (acc, cur) => acc + Number(isTax(cur.taxType) ? cur.payAmount : 0),
          0,
        );

        paymentForm.setValue(
          'paidAmountNoTax',
          payAmount >= payAmountNoTax ? payAmountNoTax : payAmount,
        );
        paymentForm.setValue(
          'paidAmountTax',
          payAmount >= payAmountNoTax ? payAmount - payAmountNoTax : 0,
        );
      }
      // 결제한 내역이 있을 경우
      else {
        // 결제 할 금액
        const payAmount = paymentForm.getValues('paidAmount') as number;

        // 결제 한 금액
        const paidAmount = Number(payData?.paidAmount ?? 0);

        // 결제 해야 할(이미 지불 한 금액 계산 안함) 영세(Z/2) 금액 합
        const payAmountNoTax = itemList.reduce(
          (acc, cur) => acc + Number(isNoTax(cur.taxType) ? cur.payAmount : 0),
          0,
        );

        // 결제 해야 할(이미 지불 한 금액 계산 안함) 과세(T/1) 금액 합
        const payAmountTax = itemList.reduce(
          (acc, cur) => acc + Number(isTax(cur.taxType) ? cur.payAmount : 0),
          0,
        );

        // 남은 영세(Z) 금액
        const remainPayAmountNoTax =
          paidAmount >= payAmountNoTax ? 0 : payAmountNoTax - paidAmount;

        // 남은 과세(T) 금액
        const remainPayAmountTax =
          paidAmount >= payAmountNoTax
            ? payAmountTax - (paidAmount - payAmountNoTax)
            : payAmountTax;

        paymentForm.setValue(
          'paidAmountNoTax',
          payAmount >= remainPayAmountNoTax ? remainPayAmountNoTax : payAmount,
        );
        paymentForm.setValue(
          'paidAmountTax',
          payAmount >= remainPayAmountNoTax
            ? payAmount - remainPayAmountNoTax
            : 0,
        );
      }

      requestMobilePayment(
        {
          ...paymentForm.getValues(),
          saleId: card.basicData?.saleId,
          userId,
        },
        franchiseCatId,
        franchiseBizno,
        '0100',
        togglePayment,
      );
    } else {
      // 현금 - 신용카드와 동일하게 과세/면세 금액 분할 계산
      const isNoTax = (t: string | undefined) => t === 'Z' || t === '2';
      const isTax = (t: string | undefined) => t === 'T' || t === '1';
      const payAmountNoTax = itemList.reduce(
        (acc, cur) => acc + Number(isNoTax(cur.taxType) ? cur.payAmount : 0),
        0,
      );
      const payAmountTax = itemList.reduce(
        (acc, cur) => acc + Number(isTax(cur.taxType) ? cur.payAmount : 0),
        0,
      );

      // 잔액 계산 후 면세 → 과세 순으로 배분
      const totalAmount = Number(paymentForm.getValues('paidAmount') ?? 0);
      let remainingNoTax = totalAmount;
      let remainingTax = totalAmount;

      let calculatedNoTax = Math.min(payAmountNoTax, remainingNoTax);
      remainingNoTax -= calculatedNoTax;

      let calculatedTax = Math.min(
        payAmountTax,
        remainingTax - calculatedNoTax,
      );

      paymentForm.setValue('paidAmountNoTax', calculatedNoTax);
      paymentForm.setValue('paidAmountTax', calculatedTax);

      handleModal({
        isOpen: true,
        contents: '현금영수증을 발급하시겠습니까?',
        type: 'warning',
        depth: 2,
        callback: () => {
          requestMobilePayment(
            {
              ...paymentForm.getValues(),
              saleId: card.basicData?.saleId,
              userId,
            },
            franchiseCatId,
            franchiseBizno,
            '0200',
            togglePayment,
          );
        },
        closeAction: () => {
          requestMobilePayment(
            {
              ...paymentForm.getValues(),
              saleId: card.basicData?.saleId,
              userId,
            },
            franchiseCatId,
            franchiseBizno,
            '',
            togglePayment,
          );
        },
      });
    }
  };

  // 결제 취소(개별 건)
  const btnPaymentCancel = (item: SalePayItemType) => {
    handleModal({
      isOpen: true,
      contents: '결제 취소하시겠습니까?',
      type: 'warning',
      callback: () => {
        if (item.paymentType == '1') {
          // 신용카드
          requestMobilePaymentCancel(
            {
              ...item,
              saleId: card.basicData?.saleId,
              customerId: card.basicData?.customerId,
            },
            franchiseCatId,
            franchiseBizno,
            '0400',
          );
        } else {
          requestMobilePaymentCancel(
            {
              ...item,
              saleId: card.basicData?.saleId,
              customerId: card.basicData?.customerId,
            },
            franchiseCatId,
            franchiseBizno,
            item.payApprovalNo ? '0500' : '',
          );
        }
      },
    });
  };

  const btnPaymentCancelCardApiOnly = (item: SalePayItemType) => {
    if (item.paymentType != '1') {
      return;
    }

    handleModal({
      isOpen: true,
      type: 'warning',
      contents: (
        <>
          반드시 해당 카드사에 먼저 전화하여
          <br />
          취소를 진행해 주세요.
          <br />
          카드사 취소가 완료된 건만 이 버튼을 눌러
          <br />
          전산 내역을 변경해야 합니다.
          <br />
          계속 하시겠습니까?
        </>
      ),
      callback: () =>
        requestMobilePaymentCancelApiOnly({
          ...item,
          saleId: card.basicData?.saleId,
          customerId: card.basicData?.customerId,
        }),
    });
  };

  // 상세보기 버튼
  const btnGoToDetail = () => {
    if (card.basicData) {
      const url = `${process.env.PUBLIC_URL}/sales/management/${card.basicData.saleId}`;
      window.open(url, '_blank');
    }
  };

  // 인도완료 버튼
  const btnDeliver = () => {
    if (basicData && basicData.saleId) {
      handleModal({
        isOpen: true,
        type: '',
        className: 'my_modal modal_bill_spec',
        modalSize: 'xl',
        title: '구매계약서',
        contents: <SaleContractPreviewInner saleId={basicData.saleId} />,
      });
    }
  };

  // 인도완료 취소 버튼
  const { mutate: mutatePostSaleDeliverCancel } = usePostSaleDeliverCancel();
  const btnDeliverCancel = () => {
    handleModal({
      isOpen: true,
      contents: '인도 취소하시겠습니까?',
      type: 'warning',
      callback: () => {
        card.basicData?.saleId &&
          mutatePostSaleDeliverCancel(card.basicData.saleId);
      },
    });
  };

  // 판매 취소 버튼
  const btnSaleCancel = () => {
    if (saleStatus === 'INPROGRESS' || saleStatus === 'PAID') {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '모든 결제를 취소한 후 판매 취소가 가능합니다.',
      });
    } else {
      handleModal({
        isOpen: true,
        type: '',
        contents: (
          <CustomerDetailCommonDataProvider
            paramExcludeKeys={['customerId']}
            defaultNavigateUrl={'mobile/customer/management'}
          >
            <SaleCancelInner card={card} />
          </CustomerDetailCommonDataProvider>
        ),
        title: '판매 취소',
        className: 'modal_bill',
        modalSize: 'xl',
      });
    }
  };

  function ShowCustomerBtn() {
    if (!showCustomerButton) return null;

    const btnGoToCustomerPage = () => {
      if (basicData) {
        const url = `${process.env.PUBLIC_URL}/mobile/customer/management/${basicData.customerId}?s=${basicData.saleId ?? ''}`;
        window.open(url, '_blank');
      }
    };
    return (
      <button
        className="btn btn-rounded btn-dark w-190px btn_xs btn_floating_top lg f-12"
        onClick={btnGoToCustomerPage}
      >
        <img
          src={process.env.PUBLIC_URL + '/assets/icons/icon_user_gr.png'}
          alt=""
        />
        {basicData?.customerAlias || basicData?.customerName}
        <span>
          <span>
            {basicData?.customerBirth
              ? dayjs(basicData.customerBirth).format('YYYY년 MM월 DD일')
              : null}
          </span>
        </span>
        <img
          src={process.env.PUBLIC_URL + '/assets/icons/icon_arrow_gr.png'}
          alt=""
        />
      </button>
    );
  }

  function CardHeader() {
    function Icon() {
      if (saleStatus === 'CANCELED') {
        return (
          <img
            src={process.env.PUBLIC_URL + '/assets/icons/icon_grey_cart.png'}
            alt=""
          />
        );
      }
      if (basicData?.delivered) {
        return (
          <img
            src={process.env.PUBLIC_URL + '/assets/icons/icon_blue_cube.png'}
            alt=""
          />
        );
      }

      return (
        <img
          src={process.env.PUBLIC_URL + '/assets/icons/icon_green_cart.png'}
          alt=""
        />
      );
    }

    function Text() {
      if (saleStatus === 'CANCELED') {
        return <span className="red">판매 취소</span>;
      }
      if (basicData?.delivered) {
        return <span>계약서작성</span>;
      }

      return (
        <>
          {saleStatus === 'PENDING' && <span className="red">결제 전</span>}
          {saleStatus === 'INPROGRESS' && <span className="red">결제 중</span>}
          {saleStatus === 'PAID' && <span className="blue">결제 완료</span>}
        </>
      );
    }

    return (
      <div className="resv_header flex-wrap">
        <div className="resv_info align-items-start">
          <Icon />
          <div>
            <div className="line1 important-14px">
              {basicData?.franchiseName ?? ''}
              <span>판매</span>
              <Text />
            </div>
            <div className="line2 important-14px">
              {itemList?.map((item, idx) => {
                let text = '';

                // 구분자 추가
                idx !== 0 && (text += ' / ');

                // 방향 텍스트
                item.side && (text += item.side);

                // 보청기명 텍스트
                item.productDetailData?.productName &&
                  (text += `: ${item.productDetailData.productName}`);

                // 출력명 텍스트
                item.productDetailData?.hearingAidOutputName &&
                  item.productDetailData?.hearingAidOutputName.length !== 0 &&
                  (text += `(${item.productDetailData.hearingAidOutputName})`);

                // 배터리 텍스트
                item.productDetailData?.battery &&
                  (text += `-${item.productDetailData?.battery}`);

                return text;
              })}
            </div>
            <div className="resv_date important-14px">
              {dayjs(basicData?.saleDate).isValid() &&
                dayjs(basicData?.saleDate).format('YYYY-MM-DD HH:mm:ss')}
            </div>
          </div>
        </div>
      </div>
    );
  }

  function CardBody() {
    return (
      <div className="resv_content">
        <table className="table table-bordered my_table mw-unset my_mobile_table">
          <colgroup>
            <col style={{ width: '33.3%' }} />
            <col />
          </colgroup>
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
                      <React.Fragment key={idx}>
                        <tr>
                          <th>결제방식</th>
                          <td className="p-5px">
                            {!item.payStatus
                              ? payData?.totalAmount == item.payAmount
                                ? '전액결제'
                                : `분할결제(${index}차)`
                              : '결제 취소'}
                          </td>
                        </tr>
                        <tr>
                          <th>결제수단</th>
                          <td className="p-5px">{item.paymentTypeName}</td>
                        </tr>
                        <tr>
                          <th>결제금액</th>
                          <td className="p-5px">
                            <DisplayNumber
                              value={item.payAmount ?? 0}
                              suffix={'원'}
                            />
                          </td>
                        </tr>
                        <tr>
                          <th>결제일시</th>
                          <td className="p-5px">
                            {dayjs(item.payDate).isValid() &&
                              dayjs(item.payDate).format('YYYY-MM-DD HH:mm')}
                          </td>
                        </tr>
                        <tr>
                          <th>결제상태</th>
                          <td className="p-5px">{item.payStatusName}</td>
                        </tr>
                        <tr>
                          <th>취소일시</th>
                          <td className="p-5px">
                            {item.payStatus && item.cancellationDate
                              ? dayjs(item.cancellationDate).isValid() &&
                                dayjs(item.cancellationDate).format(
                                  'YYYY-MM-DD HH:mm',
                                )
                              : item.payStatus
                                ? ''
                                : saleStatus !== 'CANCELED' && (
                                    <div className="d-flex flex-column align-items-center gap-6px">
                                      <button
                                        className="btn btn-danger btn_sm"
                                        onClick={() => btnPaymentCancel(item)}
                                      >
                                        결제 취소
                                      </button>
                                      {item.paymentType == '1' && (
                                        <button
                                          type="button"
                                          className="btn btn-danger btn_sm m-auto"
                                          onClick={() =>
                                            btnPaymentCancelCardApiOnly(item)
                                          }
                                        >
                                          카드사 전화취소
                                        </button>
                                      )}
                                    </div>
                                  )}
                          </td>
                        </tr>

                        {/* 구분선 */}
                        <tr>
                          <td
                            colSpan={2}
                            style={{
                              borderTop: '1px solid #d9d9d9',
                              height: '1px',
                              padding: '0px',
                            }}
                            className="pd-0px"
                          ></td>
                        </tr>
                      </React.Fragment>
                    );
                  });
                })()}

                {/* 분할결제 미수금 */}
                {payDataItemListPaid.length !== 0 &&
                  payData?.totalAmount !== payData?.paidAmount &&
                  saleStatus !== 'CANCELED' && (
                    <>
                      <tr>
                        <th>결제방식</th>
                        <td className="p-5px">분할결제 미수금</td>
                      </tr>
                      <tr>
                        <th>결제금액</th>
                        <td className="p-5px">
                          <DisplayNumber
                            value={Number(payData?.unpaidAmount ?? 0)}
                            suffix={'원'}
                          />
                        </td>
                      </tr>
                      <tr>
                        <th>결제일시</th>
                        <td className="p-5px">결제 전</td>
                      </tr>
                    </>
                  )}
              </>
            )}
          </tbody>
        </table>

        <div className="stats_title">
          {dayjs(basicData?.deliveryDate).isValid() && (
            <>
              인도예정일
              <span>
                {' '}
                {dayjs(basicData?.deliveryDate).format('YYYY.MM.DD')}
              </span>
            </>
          )}
        </div>

        <div className="stats_outer important-14px flex-wrap">
          <div className="stats_box black h-fit">
            <div className="d-flex justify-content-between ">
              <div className="title mb-0">총 결제 금액</div>
              <div className="stat">
                <DisplayNumber
                  value={payData?.totalAmount ?? 0}
                  suffix={'원'}
                />
              </div>
            </div>
          </div>
          <div className="stats_box blue h-fit">
            <div className="d-flex justify-content-between ">
              <div className="title mb-0">결제 완료 금액</div>
              <div className="stat">
                <DisplayNumber value={payData?.paidAmount ?? 0} suffix={'원'} />
              </div>
            </div>
          </div>
          <div className="stats_box red h-fit">
            <div className="d-flex justify-content-between ">
              <div className="title mb-0">미수금</div>
              <div className="stat">
                <DisplayNumber
                  value={
                    saleStatus === 'CANCELED' ? 0 : (payData?.unpaidAmount ?? 0)
                  }
                  suffix={'원'}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  function CardFooter() {
    // 상시 표시
    function DetailButton() {
      return (
        <button className="btn btn-light w-75p btn_xs" onClick={btnGoToDetail}>
          상세보기
        </button>
      );
    }

    // 결제 완료 혹은 판매 취소된 건은 결제하기 불가
    function PayButton() {
      if (saleStatus === 'PAID' || saleStatus === 'CANCELED') {
        return null;
      }

      return (
        <button
          className="btn btn-primary color-3 btn_xs ms-5px"
          onClick={togglePayment}
        >
          {!showPayment ? '결제하기' : '결제닫기'}
        </button>
      );
    }

    // 인도완료는 결제 완료인 건만 표시, 인도완료 취소는 인도완료 상태일 때 표시
    function DeliverButtons() {
      if (basicData?.delivered) {
        return (
          <button
            className="btn btn-dark w-105px btn_xs ms-5px"
            onClick={btnDeliverCancel}
          >
            인도완료 취소
          </button>
        );
      }

      if (!basicData?.delivered && saleStatus === 'PAID') {
        return (
          <button
            className="btn btn-primary w-105px btn_xs ms-5px"
            onClick={btnDeliver}
          >
            계약서작성
          </button>
        );
      }

      return null;
    }

    // 판매 취소된 건은 판매 취소 불가
    function PayCancelButton() {
      if (saleStatus === 'CANCELED') {
        return null;
      }

      return (
        <button
          className="btn btn-danger color-4 w-75p btn_xs ms-5px"
          onClick={btnSaleCancel}
        >
          판매취소
        </button>
      );
    }

    // 판매 취소된 건은 수정 불가
    function ModifyButton() {
      if (saleStatus === 'CANCELED' || hideEditButton) {
        return null;
      }

      return (
        <button
          className="btn btn-light color-2 w-75p btn_xs ms-5px"
          onClick={() => btnModify?.(card)}
        >
          수정
        </button>
      );
    }

    return (
      <div className="resv_footer flex-wrap gap-10px">
        <div className="info important-13px">
          {basicData?.managerName ?? ''}({basicData?.franchiseName ?? ''})
          <span>
            {dayjs(basicData?.createdDate).isValid() &&
              dayjs(basicData?.createdDate).format('YYYY-MM-DD HH:mm:ss')}
          </span>
        </div>
        <div className="flex-center-end w-100">
          {/* <DetailButton /> */}
          <PayButton />
          {/* <DeliverButtons /> */}
          <PayCancelButton />
          {/* <ModifyButton /> */}
        </div>
      </div>
    );
  }

  function CardPayment() {
    const PaymentForm = ({
      inputDisabled,
      paymentType,
    }: {
      inputDisabled?: boolean;
      paymentType?: number;
    }) => (
      <td ref={paymentRef}>
        <div className="mt-12px mb-7px">
          <div className="d-flex gap-20px">
            <InputRadioUc
              control={paymentForm.control}
              name={'paymentType'}
              options={[
                {
                  label: '신용카드',
                  id: 'flexCheckDefault1',
                  value: 1,
                  checked: paymentForm.watch('paymentType') == 1,
                },
                {
                  label: '현금',
                  id: 'flexCheckDefault2',
                  value: 2,
                  checked: paymentForm.watch('paymentType') == 2,
                },
              ]}
            />
          </div>
          <div className="mt-15px flex-center-between flex-wrap gap-8px">
            <div className="d-flex align-items-center">
              <InputNumberUc
                className="text-end"
                control={paymentForm.control}
                name={'paidAmount'}
                disabled={inputDisabled}
              />
              <span className="ms-6px">원</span>
            </div>
            <div className="d-flex align-items-center flex-wrap gap-8px">
              {paymentType === 1 && (
                <>
                  <span>할부개월</span>
                  <InputSelectUc
                    className={'w-80px ms-8px'}
                    control={paymentForm.control}
                    name={'installmentMonth'}
                  >
                    <InstallmentMonthOption />
                  </InputSelectUc>
                </>
              )}
              <button
                className="btn btn-primary color-3 w-75px btn_md ft-16px h-34px"
                onClick={btnPayment}
              >
                결제
              </button>
            </div>
          </div>
        </div>
      </td>
    );

    return (
      <div className="resv_payment">
        <div className="table_stats">결제 정보</div>
        <table className="table table-bordered my_table mw-unset m-0">
          <colgroup>
            <col style={{ width: '33.3%' }} />
            <col />
          </colgroup>
          <tbody>
            {payDataItemListPaid.length === 0 ? (
              <tr>
                <th>결제 금액</th>
                <PaymentForm paymentType={paymentForm.watch('paymentType')} />
              </tr>
            ) : (
              <>
                <tr>
                  <th>{payDataItemListPaid.length + 1}차 결제 금액</th>
                  <PaymentForm
                    paymentType={paymentForm.watch('paymentType')}
                    inputDisabled={false}
                  />
                </tr>
                {payDataItemListPaid.map((item, idx) => {
                  const i = payDataItemListPaid.length - idx;
                  return (
                    <tr>
                      <th>{i}차 결제 금액</th>
                      <td>
                        <div className="flex-center-between mt-12px mb-7px flex-wrap gap-8px">
                          <div className="d-flex align-items-center">
                            <InputNumberC
                              className=""
                              value={
                                payDataItemListPaid.at(i - 1)?.payAmount ?? 0
                              }
                              onChange={() => {}}
                              disabled
                            />
                            <span className="ms-6px">원</span>
                          </div>
                          <div className="d-flex align-items-center gap-8px flex-wrap">
                            <span className="pill_status color-5 h-30px">
                              결제 완료
                            </span>
                            <span className="f-15 color-555">
                              {dayjs(
                                payDataItemListPaid.at(i - 1)?.payDate ?? '',
                              ) &&
                                dayjs(
                                  payDataItemListPaid.at(i - 1)?.payDate ?? '',
                                ).format('YYYY-MM-DD')}
                            </span>
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </>
            )}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="card mycard green mt-20px">
      <div className="card-body">
        <ShowCustomerBtn />
        <div className="card mycard">
          <div className="card-body">
            <CardHeader />
            <CardBody />
            <CardFooter />
            <div style={{ display: showPayment ? 'block' : 'none' }}>
              <CardPayment />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
