import React, { useEffect, useState } from 'react';
import DisplayNumber from '../../../../../../common/component/fields/number/DisplayNumber';
import {
  defaultRepairRequestPayment,
  RepairCancelPaymentType,
  RepairPayItemType,
  RepairRequestPaymentType,
  RepairType,
} from '../../../../../repair/interface';
import dayjs from 'dayjs';
import InputRadioUc from '../../../../../../common/component/fields/radio/InputRadioUc';
import InputNumberUc from '../../../../../../common/component/fields/number/InputNumberUc';
import { useForm } from 'react-hook-form';
import { useModal } from '../../../../../../common/hooks/useModal';
import useRepairPaymentRequest from '../../hooks/payment/repair/useRepairPaymentRequest';
import InputSelectUc from '../../../../../../common/component/fields/select/InputSelectUc';
import EmptyTr from '../../../../../../common/component/EmptyTr';
import useRepairPaymentCancel from '../../hooks/payment/repair/useRepairPaymentCancel';
import usePostRepairDeliverCancel from '../../hooks/usePostRepairDelirverCancel';
import usePostRepairReceiptCancel from '../../hooks/usePostRepairReceiptCancel';
import useRepairPaymentRefund from '../../hooks/payment/repair/useRepairPaymentRefund';
import RepairPreviewDeliverInner from '../modal/repair/RepairPreviewDeliverInner';
import RepairPreviewReceiptInner from '../modal/repair/RepairPreviewReceiptInner';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import EditorView from '../../../../../../common/component/editor/EditorView';
import { useCustomerDetailCommonData } from '../../../features/CustomerDetailCommonDataProvider';

interface Props {
  card: RepairType;
  btnModify?: (card: RepairType) => any;
  showCustomerButton?: boolean;
  hideEditButton?: boolean;
}

export default function CardRepair({
  card,
  btnModify,
  showCustomerButton = false,
  hideEditButton = false,
}: Props) {
  const [urlSearchParams] = useSearchParams();
  const btn = urlSearchParams.get('btn') ?? '0';

  const {
    commonData,
    setCommonData,
    commonDataNavigation,
    defaultNavigateUrl,
  } = useCustomerDetailCommonData();

  const { id: customerId } = useParams();

  const payData = card.paymentItemInfo;
  const payDataItemList = payData?.filter((item) => !!item) ?? [];
  const payDataItemListPaid = payDataItemList.filter((p) => !p.payStatus);

  const [isOpen, setIsOpen] = useState(false);
  const { handleModal } = useModal();
  const toggleDetail = () => {
    setIsOpen((prev) => !prev);
  };
  // 결제하기 표시 상태
  const [showPayment, setShowPayment] = useState<boolean>(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (btn == '4') {
      setShowPayment(false);
    }
  }, [btn]);

  const hasSymptoms =
    !!card.productSymptomsAidStatusName ||
    !!card.productSymptomsSoundQualityName ||
    !!card.productSymptomsFunctionName;

  const hasExtraSymptoms =
    !!card.productSymptomsShellStatusName ||
    !!card.productSymptomsConsultationName;

  const hasShellRework =
    !!card.shellReworkColorName ||
    !!card.shellReworkSideName ||
    !!card.shellReworkOptionName ||
    !!card.content;

  // 결제하기 할부 셀렉트 옵션
  const InstallmentMonthOption = () => {
    const list = [];

    for (let i = 0; i < 25; i++) {
      const value = i.toString().padStart(2, '0');
      if (value === '01') continue;
      list.push(value);
    }

    return (
      <>
        {list.map((l) => (
          <option value={l}>{l == '00' ? '일시불' : l}</option>
        ))}
      </>
    );
  };
  // 결제하기 표시 토글
  const togglePayment = () => {
    if (card.paymentType !== 'FREE') {
      setShowPayment(!showPayment);
    } else {
      handleModal({
        isOpen: true,
        contents: '무상 수리 건입니다. 처리하시겠습니까?',
        type: 'warning',
        depth: 2,
        callback: () =>
          requestPaymentCash({
            ...paymentForm.getValues(),
            repairId: card.repairId ?? undefined,
            repairDate: card.repairDate ?? undefined,
            paymentType: 2,
          }),
      });
    }
  };

  // 결제하기 버튼
  function PayButton() {
    if (
      card.repairStatus === 'PAID' ||
      card.repairStatus === 'CANCELED' ||
      card.repairStatus === 'DELIVERED'
    ) {
      return null;
    }

    return (
      <button
        className="btn btn-primary color-3 w-105px btn_xs ms-5px"
        onClick={togglePayment}
        disabled={btn == '4'}
      >
        {!showPayment ? '결제하기' : '결제닫기'}
      </button>
    );
  }

  // 결제 금액 form
  const paymentForm = useForm<RepairRequestPaymentType>({
    defaultValues: defaultRepairRequestPayment,
  });

  // 결제
  const {
    requestPaymentCard,
    requestPaymentCash,
    requestPaymentCashTaxReceipt,
  } = useRepairPaymentRequest(() => setShowPayment(false));
  const btnPayment = () => {
    const paidAmount = paymentForm.getValues('paidAmount') ?? 0;
    // 수리는 과세(백엔드 taxType 1)로 처리
    const param = {
      ...paymentForm.getValues(),
      paidAmountNoTax: 0,
      paidAmountTax: paidAmount,
      repairId: card.repairId ?? undefined,
      repairDate: card.repairDate ?? undefined,
    };
    if (paymentForm.getValues('paymentType') == 1) {
      // 신용카드
      requestPaymentCard(param);
    } else {
      // 현금
      handleModal({
        isOpen: true,
        contents: '현금영수증을 발급하시겠습니까?',
        type: 'warning',
        depth: 2,
        callback: () => {
          requestPaymentCashTaxReceipt(param);
        },
        closeAction: () => {
          requestPaymentCash(param);
        },
      });
    }
  };

  // 결제 취소(개별 건)
  const { cancelPaymentCard, cancelPaymentCardApiOnly, cancelPaymentCash } =
    useRepairPaymentCancel();

  const buildRepairCardCancelPayload = (
    item: RepairPayItemType,
    isCancelSkipVan?: boolean,
  ): RepairCancelPaymentType => {
    // DB 과거 데이터 보정: 세액 필드가 null이면 수리 금액 전체를 과세로 본다.
    const paidNoTax = item.paidAmountNoTax ?? 0;
    const paidTax = item.paidAmountTax ?? Number(item.payAmount ?? 0);

    return {
      ...item,
      salesPurchaseHistoryId: item.salesPurchaseHistoryId as number,
      paymentType: item.paymentType as string,
      repairId: card.repairId as number,
      paidAmountTax: paidTax,
      paidAmountNoTax: paidNoTax,
      isCancelSkipVan,
      requestPaymentReceiveData: {
        statusCode: '',
        uniqueTransactionId: item.payUniqueNo as string,
        installmentMonth: item.payInstallmentMonth as string,
        totalAmount: item.payAmount as unknown as string,
        approvalNumber: item.payApprovalNo as string,
        approvalDateTime: item.payDate as string,
      },
    };
  };

  const btnPaymentCancel = (item: RepairPayItemType) => {
    handleModal({
      isOpen: true,
      contents: '결제 취소하시겠습니까?',
      type: 'warning',
      callback: () => {
        if (item.paymentType == '1') {
          // 신용카드
          cancelPaymentCard(buildRepairCardCancelPayload(item));
        } else {
          // 현금 - 영수증 발급 여부와 무관하게 항상 취소 처리
          const cashNoTax = item.paidAmountNoTax ?? 0;
          const cashTax = item.paidAmountTax ?? Number(item.payAmount ?? 0);
          cancelPaymentCash({
            salesPurchaseHistoryId: item.salesPurchaseHistoryId as number,
            paymentType: item.paymentType as string,
            repairId: card.repairId as number,
            paidAmountTax: cashTax,
            paidAmountNoTax: cashNoTax,
            requestPaymentReceiveData: {
              statusCode: '',
              // 영수증 있으면 영수증번호/일자 포함, 없으면 금액만으로 취소
              ...(item.payApprovalNo && {
                approvalNumber: item.payApprovalNo as string,
                approvalDateTime: item.payDate as string,
              }),
              totalAmount: item.payAmount as unknown as string,
            },
          });
        }
      },
    });
  };

  const btnPaymentCancelCardApiOnly = (item: RepairPayItemType) => {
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
      callback: () => {
        cancelPaymentCardApiOnly(buildRepairCardCancelPayload(item, true));
      },
    });
  };

  // 인도완료 버튼
  const btnDeliver = () => {
    if (card && card.repairId) {
      handleModal({
        isOpen: true,
        type: '',
        className: 'my_modal modal_deliver_spec',
        modalSize: 'xl',
        title: '인도완료증',
        contents: <RepairPreviewDeliverInner repairId={card.repairId} />,
      });
    }
  };

  // 인도완료 취소 버튼
  const { mutate: mutatePostRepairDeliverCancel } =
    usePostRepairDeliverCancel();
  const btnDeliverCancel = () => {
    handleModal({
      isOpen: true,
      contents: '인도 취소하시겠습니까?',
      type: 'warning',
      callback: () => {
        card.repairId && mutatePostRepairDeliverCancel(card.repairId);
      },
    });
  };

  // 수리접수 버튼
  const btnRepair = () => {
    if (card && card.repairId) {
      handleModal({
        isOpen: true,
        type: '',
        className: 'my_modal modal_bill_spec',
        modalSize: 'xl',
        title: '수리접수증',
        contents: <RepairPreviewReceiptInner repairId={card.repairId} />,
      });
    }
  };

  // 수리접수 취소 버튼
  const { mutate: mutatePostRepairReceiptCancel } =
    usePostRepairReceiptCancel();
  const btnReceiptCancel = () => {
    handleModal({
      isOpen: true,
      contents: '수리 취소하시겠습니까?',
      type: 'warning',
      callback: () => {
        card.repairId && mutatePostRepairReceiptCancel(card.repairId);
      },
    });
  };

  // 판매 취소 버튼
  const { mutateAsyncCustomerMiddleRepairRefundPayment } =
    useRepairPaymentRefund();

  const btnSaleCancel = () => {
    // 무상은 수리 취소 시 백엔드에서 결제 취소를 함께 처리하므로 경고 생략
    const needPaymentCancelFirst =
      (card.repairStatus === 'INPROGRESS' || card.repairStatus === 'PAID') &&
      card.paymentType !== 'FREE';
    if (needPaymentCancelFirst) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '모든 결제를 취소한 후 수리 취소가 가능합니다.',
      });
    } else {
      handleModal({
        isOpen: true,
        type: 'warning',
        contents: '수리를 취소하시겠습니까?',
        callback: async () => {
          try {
            await mutateAsyncCustomerMiddleRepairRefundPayment({
              ...paymentForm.getValues(),
              repairId: card.repairId ?? undefined,
            });
          } catch (err) {
            console.error(err);
          }
        },
      });
    }
  };

  // 상세보기 버튼
  const btnGoToDetail = () => {
    if (card) {
      navigate(
        `${process.env.PUBLIC_URL}/repair/management/detail/${card.repairId}`,
        {
          state: { repairId: card.repairId },
        },
      );
    }
  };

  // 상시 표시
  function DetailButton() {
    return (
      <button className="btn btn-light w-75p btn_xs" onClick={btnGoToDetail}>
        상세보기
      </button>
    );
  }

  // 인도완료는 결제 완료인 건만 표시, 인도완료 취소는 인도완료 상태일 때 표시
  function DeliverButtons() {
    if (card?.delivered) {
      return (
        <button
          className="btn btn-dark w-105px btn_xs ms-5px"
          onClick={btnDeliverCancel}
        >
          인도완료 취소
        </button>
      );
    }

    if (!card?.delivered && card?.repairStatus === 'PAID') {
      return (
        <button
          className="btn btn-primary w-105px btn_xs ms-5px"
          onClick={btnDeliver}
        >
          인도완료
        </button>
      );
    }

    return null;
  }

  // 수리완료는 결제 완료인 건만 표시, 수리완료 취소는 수리완료 상태일 때 표시
  function ReceiptButtons() {
    if (card.receiptDate !== null) {
      return (
        <button
          className="btn btn-dark w-105px btn_xs ms-5px"
          onClick={btnReceiptCancel}
        >
          수리접수 취소
        </button>
      );
    }

    if (card.receiptDate === null && card.repairStatus === 'PAID') {
      return (
        <button
          className="btn btn-primary w-105px btn_xs ms-5px"
          onClick={btnRepair}
        >
          수리접수
        </button>
      );
    }

    return null;
  }
  // 판매 취소된 건은 판매 취소 불가
  function PayCancelButton() {
    if (card.repairStatus === 'CANCELED') {
      return null;
    }

    return (
      <button
        className="btn btn-light color-4 w-75p btn_xs ms-5px"
        onClick={btnSaleCancel}
      >
        수리취소
      </button>
    );
  }

  // 판매 취소된 건은 수정 불가
  function ModifyButton() {
    if (card.repairStatus === 'CANCELED' || hideEditButton) {
      return null;
    }

    return (
      <button
        className="btn btn-light color-2 w-75p btn_xs ms-5px"
        onClick={() => btnModify?.(card)}
        disabled={showPayment}
      >
        수정
      </button>
    );
  }

  function CardPayment() {
    const PaymentForm = () => {
      const paymentType = paymentForm.watch('paymentType');
      return (
        <td>
          <div className="mt-12px mb-7px">
            <div className="d-flex gap-20px">
              <InputRadioUc
                control={paymentForm.control}
                name={'paymentType'}
                options={[
                  {
                    label: '신용카드',
                    id: `repairPaymentTypeRadio${card.repairId}-1`,
                    value: 1,
                    checked: paymentForm.watch('paymentType') == 1,
                  },
                  {
                    label: '현금',
                    id: `repairPaymentTypeRadio${card.repairId}-2`,
                    value: 2,
                    checked: paymentForm.watch('paymentType') == 2,
                  },
                ]}
              />
            </div>
            <div className="mt-15px flex-center-between">
              <div className="d-flex align-items-center">
                <InputNumberUc
                  className="w-214px text-end"
                  control={paymentForm.control}
                  name={'paidAmount'}
                />
                <span className="ms-6px">원</span>
              </div>
              {/* 현금이면 할부개월 숨기기 */}
              {paymentType !== 2 && (
                <div className="d-flex align-items-center">
                  <span>할부개월</span>
                  <InputSelectUc
                    className={'w-80px ms-8px'}
                    control={paymentForm.control}
                    name={'installmentMonth'}
                  >
                    <InstallmentMonthOption />
                  </InputSelectUc>
                </div>
              )}
              <button
                className="btn btn-primary color-3 w-75px btn_md ms-10px ft-16px"
                onClick={btnPayment}
              >
                결제
              </button>
            </div>
          </div>
        </td>
      );
    };

    return (
      <>
        <div className="resv_payment">
          <div className="table_stats">결제 정보</div>
          <table className="table table-bordered my_table mw-unset m-0">
            <colgroup>
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>결제 금액</th>
                <PaymentForm />
              </tr>
            </tbody>
          </table>
        </div>
      </>
    );
  }

  const btnGoToCustomerPage = () => {
    if (card) {
      const url = `${process.env.PUBLIC_URL}/customer/management/${card.customerId}?rp=${card.repairId ?? ''}`;
      window.open(url, '_blank');
    }
  };

  return (
    <>
      <div className="card mycard purple mt-20px">
        <div className="card-body">
          {showCustomerButton && (
            <button
              className="btn btn-rounded btn-dark w-190px btn_xs btn_floating_top lg f-12"
              onClick={btnGoToCustomerPage}
            >
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/icon_user_gr.png'}
                alt=""
              />
              {card.customerAlias || card.customerName}
              <span>
                <span>
                  {card.customerBirth
                    ? dayjs(card.customerBirth).format('YYYY년 MM월 DD일')
                    : null}
                </span>
              </span>
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/icon_arrow_gr.png'}
                alt=""
              />
            </button>
          )}
          <div className="card mycard">
            <div className="card-body">
              <div className="resv_header">
                <div className="resv_info">
                  <img
                    src={
                      process.env.PUBLIC_URL +
                      '/assets/icons/icon_purple_crewdriver.png'
                    }
                    alt=""
                  />
                  <div>
                    <div className="line1 important-14px">
                      {card.franchiseName}
                      <span>
                        수리{card.paymentType === 'FREE' ? '(무상)' : ''}
                      </span>
                      <span
                        className={
                          card.repairStatusName === '결제 전'
                            ? 'red'
                            : card.repairStatusName === '인도 완료'
                              ? 'blue'
                              : ''
                        }
                      >
                        {card.repairStatusName}
                      </span>
                    </div>
                    <div className="line2 important-14px">
                      {(() => {
                        const info = card.hearingAidInfo;
                        const detail =
                          info?.productDetailData?.productDetailData;

                        if (!info || !detail) return '';

                        const { side } = info;
                        const {
                          productName,
                          hearingAidOutputName,
                          battery,
                          batteryName,
                        } = detail;

                        let text = '';

                        if (side) text += side;
                        if (productName) text += `: ${productName}`;
                        if (hearingAidOutputName?.length)
                          text += `(${hearingAidOutputName})`;
                        if (battery) text += `-${batteryName}`;

                        return text;
                      })()}
                    </div>
                  </div>
                </div>
                <div className="resv_date important-14px">
                  <span>접수일시</span>
                  {dayjs(card.repairDate).format('YYYY.MM.DD')}
                </div>
              </div>
              <div className="resv_content">
                <table className="table table-bordered my_table mw-unset my_table mb-15px">
                  <colgroup>
                    <col style={{ width: '10%' }} />
                    <col style={{ width: '10%' }} />
                    <col style={{ width: '10%' }} />
                    <col style={{ width: '15%' }} />
                    <col style={{ width: '12%' }} />
                    <col style={{ width: '10%' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>수리분류</th>
                      <th>가격분류</th>
                      <th>수리금액</th>
                      <th>결제일시</th>
                      <th>결제상태</th>
                      <th>취소</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(card.paymentItemInfo ?? []).filter(
                      (item) => item !== null,
                    ).length === 0 ? (
                      <EmptyTr />
                    ) : (
                      <>
                        {(() => {
                          return card.paymentItemInfo
                            .filter(
                              (item): item is NonNullable<typeof item> =>
                                item != null,
                            )
                            .map((item, idx) => {
                              return (
                                <tr key={idx}>
                                  <td className="text-center">전액결제</td>
                                  <td className="text-center">
                                    {item.paymentTypeName}
                                  </td>
                                  <td className="text-end">
                                    <DisplayNumber
                                      value={item.payAmount ?? 0}
                                      suffix={'원'}
                                    />
                                  </td>
                                  <td className="text-center">
                                    {dayjs(item.payDate).isValid() &&
                                      dayjs(item.payDate).format(
                                        'YYYY-MM-DD HH:mm',
                                      )}
                                  </td>
                                  <td className="text-center">
                                    {item.payStatusName}
                                  </td>
                                  <td className="text-center">
                                    {item.payStatus && item.cancellationDate
                                      ? dayjs(
                                          item.cancellationDate,
                                        ).isValid() &&
                                        dayjs(item.cancellationDate).format(
                                          'YYYY-MM-DD HH:mm',
                                        )
                                      : item.payStatus
                                        ? ''
                                        : card.repairStatus !== 'CANCELED' &&
                                          card.paymentType !== 'FREE' && (
                                            <div className="d-flex flex-column align-items-center gap-6px">
                                              <button
                                                className="btn btn-danger btn_sm m-auto"
                                                onClick={() =>
                                                  btnPaymentCancel({
                                                    ...item,
                                                    paymentType: String(
                                                      item.paymentType,
                                                    ),
                                                    paidAmountTax:
                                                      item.paidAmountTax,
                                                    paidAmountNoTax:
                                                      item.paidAmountNoTax,
                                                  })
                                                }
                                              >
                                                결제 취소
                                              </button>
                                              {String(item.paymentType) ===
                                                '1' && (
                                                <button
                                                  type="button"
                                                  className="btn btn-danger btn_sm m-auto"
                                                  onClick={() =>
                                                    btnPaymentCancelCardApiOnly(
                                                      {
                                                        ...item,
                                                        paymentType: String(
                                                          item.paymentType,
                                                        ),
                                                        paidAmountTax:
                                                          item.paidAmountTax,
                                                        paidAmountNoTax:
                                                          item.paidAmountNoTax,
                                                      },
                                                    )
                                                  }
                                                >
                                                  카드사 전화취소
                                                </button>
                                              )}
                                            </div>
                                          )}
                                  </td>
                                </tr>
                              );
                            });
                        })()}
                      </>
                    )}
                  </tbody>
                </table>
                {isOpen && (
                  <table className="table table-bordered my_table mw-unset my_table">
                    <colgroup>
                      <col />
                      <col style={{ width: '25%' }} />
                      <col style={{ width: '25%' }} />
                    </colgroup>
                    <thead>
                      <tr>
                        <th>상품증상</th>
                        <th>수리내용</th>
                        <th>참고</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="h-150px">
                        <td className="valign-top">
                          <ul className="mt-12px">
                            {hasSymptoms || hasExtraSymptoms ? (
                              <>
                                {card.productSymptomsAidStatusName && (
                                  <li>
                                    보청기 상태
                                    {card.productSymptomsAidStatusName
                                      .split(', ')
                                      .map((item, index) => (
                                        <span key={index}>
                                          <br /> - {item}
                                        </span>
                                      ))}
                                  </li>
                                )}

                                {card.productSymptomsSoundQualityName && (
                                  <li>
                                    음질
                                    {card.productSymptomsSoundQualityName
                                      .split(', ')
                                      .map((item, index) => (
                                        <span key={index}>
                                          <br /> - {item}
                                        </span>
                                      ))}
                                  </li>
                                )}

                                {card.productSymptomsFunctionName && (
                                  <li>
                                    기능
                                    {card.productSymptomsFunctionName
                                      .split(', ')
                                      .map((item, index) => (
                                        <span key={index}>
                                          <br /> - {item}
                                        </span>
                                      ))}
                                  </li>
                                )}
                                {hasExtraSymptoms && (
                                  <>
                                    {card.productSymptomsShellStatusName && (
                                      <li>
                                        쉘상태
                                        {card.productSymptomsShellStatusName
                                          .split(', ')
                                          .map((item, index) => (
                                            <span key={index}>
                                              <br /> - {item}
                                            </span>
                                          ))}
                                      </li>
                                    )}

                                    {card.productSymptomsConsultationName && (
                                      <li>
                                        상담요청
                                        {card.productSymptomsConsultationName
                                          .split(', ')
                                          .map((item, index) => (
                                            <span key={index}>
                                              <br /> - {item}
                                            </span>
                                          ))}
                                      </li>
                                    )}
                                  </>
                                )}
                              </>
                            ) : (
                              <li>항목이 없습니다</li>
                            )}
                          </ul>
                        </td>
                        <td className="valign-top ">
                          <ul className="mt-12px">
                            {hasShellRework ? (
                              <>
                                {card.shellReworkColorName && (
                                  <li>컬러 : {card.shellReworkColorName}</li>
                                )}
                                {card.shellReworkSideName && (
                                  <li>
                                    방향 교체 : {card.shellReworkSideName}
                                  </li>
                                )}
                                {card.shellReworkOptionName && (
                                  <li>
                                    제조사별 기본옵션들 추가 :{' '}
                                    {card.shellReworkOptionName}
                                  </li>
                                )}
                                <li>{card?.content}</li>
                              </>
                            ) : (
                              <li>항목이 없습니다</li>
                            )}
                          </ul>
                        </td>
                        <td className="valign-top">
                          <EditorView content={card.remark ?? '-'} />
                        </td>
                      </tr>
                    </tbody>
                  </table>
                )}
                <button
                  className="btn btn-light w-90px btn_xs btn_round ms-auto me-auto mt-15px mb-20px f-12"
                  onClick={toggleDetail}
                >
                  상세보기
                  <img
                    className="ms-6px"
                    src={
                      process.env.PUBLIC_URL +
                      (isOpen
                        ? '/assets/icons/btn_du_blue.png'
                        : '/assets/icons/btn_dd_blue.png')
                    }
                    alt=""
                  />
                </button>
                {card.deliveryDate && (
                  <div className="stats_title">
                    인도예정일
                    <span>
                      {' '}
                      {dayjs(card.deliveryDate).format('YYYY.MM.DD')}
                    </span>
                  </div>
                )}
                {/* <div className="stats_outer">
                  <div className="stats_box black">
                    <div className="title">총 결제 금액</div>
                    <div className="stat">50,000원</div>
                  </div>
                  <div className="stats_box blue">
                    <div className="title">결제 완료 금액</div>
                    <div className="stat">0원</div>
                  </div>
                  <div className="stats_box red">
                    <div className="title">미수금</div>
                    <div className="stat">50,000원</div>
                  </div>
                </div> */}
              </div>
              <div className="resv_footer">
                <div className="info important-14px">
                  {card.managerName}({card.franchiseName})
                  <span title="등록일자">
                    {dayjs(card?.createdDate).isValid() &&
                      dayjs(card?.createdDate).format('YYYY-MM-DD HH:mm:ss')}
                  </span>
                </div>
                <div className="flex-center-end">
                  <DetailButton />
                  <PayButton />
                  <ReceiptButtons />
                  <DeliverButtons />
                  <PayCancelButton />
                  <ModifyButton />
                </div>
              </div>
              {showPayment && <CardPayment />}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
