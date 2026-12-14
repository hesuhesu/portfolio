import dayjs from 'dayjs';
import {
  defaultExperienceBasicData,
  defaultExperienceItem,
  defaultExperienceRequestPayment,
  ExperienceCancelPaymentType,
  ExperiencePayItemType,
  ExperienceRequestPaymentType,
  ExperienceResSchemaType,
  ExperienceType,
  cardOnlyExperienceStatusLabel,
  experienceTypeNameOf,
  isCardOnlyExperienceType,
} from '../../../../../experience/interface';
import { inventoryTypeNameOf } from '../../../../../../common/inventory/inventoryTypeName';
import EmptyTr from '../../../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../../../common/component/fields/number/DisplayNumber';
import React, { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useModal } from '../../../../../../common/hooks/useModal';
import useExperiencePaymentCancel from '../../hooks/payment/experience/useExperiencePaymentCancel';
import usePostExperienceDeliverCancel from '../../hooks/usePostExperienceDeliverCancel';
import { useAtomValue } from 'jotai';
import { franchiseIdAtom, jwtInfo } from '../../../../../../common/state';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import ExperienceContractPreviewInner from '../modal/experience/ExperienceContractPreviewInner';
import { useQueryClient } from '@tanstack/react-query';
import {
  classifyExperiencePaymentRows,
  ClassifiedExperiencePaymentRow,
  getEffectiveItemSalePriceTotal,
  getExperienceDepositPaymentStats,
  getExperiencePaymentStats,
  getUnpaidAmount,
  resolveActiveExperiencePayments,
  resolveExperiencePaymentItemInfoForDisplay,
} from './experience/logic/paymentCalculations';
import {
  canStartExperienceSalePayment,
  shouldShowExperienceSaleTab,
} from './experience/logic/experienceSalePolicy';

type ExperienceCardInnerTab = 'experience' | 'sale';
import ExperiencePaymentSection from './experience/components/ExperiencePaymentSection';
import PaymentStats from './experience/components/PaymentStats';
import useExperiencePaymentFlow from './experience/hooks/useExperiencePaymentFlow';
interface Props {
  card: ExperienceResSchemaType;
  btnModify?: (modifyMode: ExperienceType) => any;
  btnDelete?: (card: ExperienceType, callback?: () => void) => void;
  btnRetrieve?: (experienceId: number) => any;
  btnRetrieveCancel?: (experienceId: number) => any;
  showCustomerButton?: boolean;
  hideEditButton?: boolean;
  scheduleMode?: boolean;
  hideDetailButton?: boolean;
}

export default function CardExperience({
  card,
  btnModify,
  btnDelete,
  btnRetrieve,
  btnRetrieveCancel,
  showCustomerButton = false,
  hideEditButton = false,
  scheduleMode = false,
  hideDetailButton = false,
}: Props) {
  const [urlSearchParams] = useSearchParams();
  const btn = urlSearchParams.get('btn') ?? '0';

  const productDetailData = card?.productDetailData;
  const isCardOnly = isCardOnlyExperienceType(card?.experienceType);
  const paymentItemInfo = card?.paymentItemInfo;
  const displayPaymentItemInfo = useMemo(
    () =>
      resolveExperiencePaymentItemInfoForDisplay(
        paymentItemInfo,
        card?.paidAt,
        card?.price,
      ),
    [paymentItemInfo, card?.paidAt, card?.price],
  );
  const payDataItemListPaid = useMemo(
    () =>
      resolveActiveExperiencePayments(
        paymentItemInfo,
        card?.paidAt,
        card?.price,
      ),
    [paymentItemInfo, card?.paidAt, card?.price],
  );
  const showSaleTab = shouldShowExperienceSaleTab(isCardOnly);
  const [cardInnerTab, setCardInnerTab] = useState<ExperienceCardInnerTab>(
    () =>
      showSaleTab && (card?.saleAt || payDataItemListPaid.length > 1)
        ? 'sale'
        : 'experience',
  );
  const classifiedPaymentRows = useMemo(
    () => classifyExperiencePaymentRows(displayPaymentItemInfo),
    [displayPaymentItemInfo],
  );
  const depositPaymentRows = useMemo(
    () => classifiedPaymentRows.filter((row) => row.kind === 'deposit'),
    [classifiedPaymentRows],
  );
  const { handleModal } = useModal();
  const franchiseIdFromAtom = useAtomValue(franchiseIdAtom) ?? 0;
  const jwt = useAtomValue(jwtInfo);
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { id: customerId } = useParams();
  const gcci = qc.getQueryData([
    'getCustomerCustomerId',
    Number(customerId) ?? null,
  ]);
  const getCustomerCustomerId = (gcci as any)?.data;
  const getCustomerCustomerIdPhoneNumberList =
    getCustomerCustomerId?.result?.customerPhoneNumberList;
  const mapToExperienceType = (
    card: ExperienceResSchemaType,
  ): ExperienceType => {
    // itemDataList가 있으면 다중 아이템, 없으면 단일 아이템(하위 호환성)
    const itemDataList =
      card.itemDataList && card.itemDataList.length > 0
        ? card.itemDataList.map((item) => ({
            ...defaultExperienceItem,
            experienceDetailId: item.experienceDetailId,
            inventoryId: item.inventoryId,
            productId: item.productId,
            productName: item.productName ?? '',
            side: item.side ?? '',
            hideSide: item.inventoryId
              ? (item.hideSide ?? item.side ?? '-')
              : (item.hideSide ?? ''),
            color: item.color ?? '',
            warrantyPeriod: item.warrantyPeriod ?? '0',
            payAmount: String(item.payAmount ?? 0),
            serialNumber: item.serialNumber ?? '',
            inventoryType: item.inventoryType ?? '',
            inventoryTypeName: inventoryTypeNameOf(item.inventoryType),
            returnDday: item.returnDday ?? null,
          }))
        : [
            {
              ...defaultExperienceItem,
              inventoryId: card.inventoryId,
              productId: card.productId,
              productName: card.productDetailData?.productName ?? '',
              side: card.side ?? '',
              hideSide: card.side ?? '',
              color: '',
              warrantyPeriod: '0',
              payAmount: String(card.price ?? 0),
              serialNumber: card.serialNumber ?? '',
              inventoryType: card.inventoryType ?? '',
              inventoryTypeName: inventoryTypeNameOf(card.inventoryType),
            },
          ];

    return {
      basicData: {
        ...defaultExperienceBasicData,
        experienceId: card.experienceId,
        customerId: card.customerId,
        franchiseId: card.franchiseId,
        price: card.price ?? 0,
        receiptAt: card.receiptAt ?? '',
        experienceStartAt: card.experienceStartAt,
        experienceEndAt: card.experienceEndAt,
        experienceType: card.experienceType,
        remark: card.remark ?? '',
        managerId: card.managerId,
        acceptanceRemoveFlag: false,
        idcopyRemoveFlag: false,
      },
      itemDataList,
      experienceAcceptance: card.experienceAcceptance,
      acceptance: null,
      idcopy: null,
      acceptanceSignature: null,
      acceptanceAgentSignature: null,
      existingFileList: card.fileList,
      isFirstPaymentDone: !!card.paidAt && !card.saleAt,
      isModify: true,
    };
  };
  // 1차 결제 기준 금액은 체험카드 단위 선수금(experience.price)
  const totalAmount = Number(card.price ?? 0);
  const itemSalePriceTotal =
    card.itemDataList?.reduce(
      (sum, item) => sum + Number(item.payAmount ?? 0),
      0,
    ) ?? 0;

  /** 2차 결제 구간 품목별 판매가 인라인 편집 (서버 itemDataList와 동기화) */
  const [draftItemPayAmounts, setDraftItemPayAmounts] = useState<number[]>([]);

  const serverItemPaySignature = useMemo(
    () =>
      (card.itemDataList ?? [])
        .map(
          (i) =>
            `${i.experienceDetailId ?? ''}:${i.inventoryId}:${i.payAmount}`,
        )
        .join('|'),
    [card.itemDataList],
  );

  useEffect(() => {
    const list = card.itemDataList;
    if (!list?.length) {
      setDraftItemPayAmounts([]);
      return;
    }
    setDraftItemPayAmounts(list.map((it) => Number(it.payAmount ?? 0)));
  }, [card.experienceId, serverItemPaySignature]);

  const effectiveItemSalePriceTotal = useMemo(
    () =>
      getEffectiveItemSalePriceTotal(
        card.itemDataList,
        draftItemPayAmounts,
        itemSalePriceTotal,
      ),
    [card.itemDataList, draftItemPayAmounts, itemSalePriceTotal],
  );

  const paymentStats = useMemo(
    () =>
      getExperiencePaymentStats({
        payDataItemListPaid,
        itemSalePriceTotal,
        saleAmount: card.saleAmount,
      }),
    [payDataItemListPaid, itemSalePriceTotal, card.saleAmount],
  );
  const depositPaymentStats = useMemo(
    () => getExperienceDepositPaymentStats(payDataItemListPaid, card?.price),
    [payDataItemListPaid, card?.price],
  );

  useEffect(() => {
    if (btn == '5') {
      setShowPayment(false);
    }
  }, [btn]);

  const buildExperienceWithDraftPrices = (): ExperienceType => {
    const base = mapToExperienceType(card);
    const list = card.itemDataList;
    if (!list?.length || draftItemPayAmounts.length !== list.length) {
      return base;
    }
    return {
      ...base,
      itemDataList: base.itemDataList.map((item, idx) => ({
        ...item,
        payAmount: String(
          Math.max(0, Math.round(Number(draftItemPayAmounts[idx] ?? 0))),
        ),
      })),
    };
  };

  // 상세보기 버튼
  const btnGoToDetail = () => {
    if (card) {
      const params = new URLSearchParams({
        id: String(card.experienceId),
      });

      navigate(`${process.env.PUBLIC_URL}/trial?${params.toString()}`);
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

  // 판매 취소된 건은 수정 불가
  function ModifyButton() {
    if (card?.canceledAt || card?.retrieveAt || hideEditButton) {
      return null;
    }

    return (
      <button
        className="btn btn-light color-2 w-75p btn_xs ms-5px"
        onClick={() => btnModify?.(mapToExperienceType(card))}
      >
        수정
      </button>
    );
  }

  function RetrieveButton() {
    if (card.paidAt && !card?.retrieveAt && !card.saleAt) {
      return (
        <button
          className="btn btn-primary w-75px btn_xs ms-5px"
          onClick={() => btnRetrieve?.(card?.experienceId)}
        >
          회수완료
        </button>
      );
    }
    return null;
    // if (card?.canceledAt || card?.retrieveAt) {
    //   return null;
    // }

    // return (
    //   <button
    //     className="btn btn-primary w-75px btn_xs ms-5px"
    //     onClick={() => btnRetrieve?.(card?.experienceId)}
    //   >
    //     회수완료
    //   </button>
    // );
  }
  function RetrieveCancelButton() {
    if (!card?.retrieveAt) {
      return null;
    }
    return (
      <button
        className="btn btn-primary w-75px btn_xs ms-5px"
        onClick={() => btnRetrieveCancel?.(card?.experienceId)}
      >
        회수취소
      </button>
    );
  }
  // 결제하기 표시 상태
  const [showPayment, setShowPayment] = useState<boolean>(false);
  // 품목 판매가 input 포커스 추적 (포커스 중이면 paidAmount 자동 동기화 스킵)
  const [isDraftPriceFocused, setIsDraftPriceFocused] = useState(false);
  useEffect(() => {
    if (!showSaleTab && cardInnerTab === 'sale') {
      setCardInnerTab('experience');
      setShowPayment(false);
    }
  }, [showSaleTab, cardInnerTab]);
  // 결제하기 표시 토글
  const togglePayment = () => {
    setShowPayment(!showPayment);
  };
  const switchCardInnerTab = (tab: ExperienceCardInnerTab) => {
    if (tab === cardInnerTab) return;
    setShowPayment(false);
    setCardInnerTab(tab);
  };
  const getCurrentUnpaidAmount = () =>
    getUnpaidAmount({
      payDataItemListPaid,
      effectiveItemSalePriceTotal,
      saleAmount: card.saleAmount,
      saleAt: card.saleAt,
      totalAmount,
    });

  const hasPhoneNumber =
    !!getCustomerCustomerIdPhoneNumberList &&
    getCustomerCustomerIdPhoneNumberList.length > 0;
  // 1차 결제 전에만 결제하기 버튼 표시, 1차 완료 후에는 판매하기 버튼 표시
  function PayButton() {
    if (isCardOnly) {
      return null;
    }

    const unpaidAmount = getCurrentUnpaidAmount();

    if (
      payDataItemListPaid.length > 0 || // 1차 결제 완료 후에는 숨김
      card?.saleAt ||
      card?.canceledAt ||
      card?.retrieveAt ||
      unpaidAmount < 0
    ) {
      return <></>;
    }

    return (
      <button
        className="btn btn-primary color-3 w-105px btn_xs ms-5px"
        onClick={togglePayment}
        disabled={btn == '5'}
      >
        {!showPayment ? '결제하기' : '결제닫기'}
      </button>
    );
  }
  // 결제 금액 form
  const paymentForm = useForm<ExperienceRequestPaymentType>({
    defaultValues: defaultExperienceRequestPayment,
  });
  // 결제하기 토글 시 결제 폼 전체 초기화
  useEffect(() => {
    if (showPayment) {
      const initialAmount =
        payDataItemListPaid.length === 0
          ? totalAmount
          : getCurrentUnpaidAmount();

      paymentForm.reset({
        ...defaultExperienceRequestPayment,
        paidAmount: initialAmount > 0 ? initialAmount : undefined,
      });
    }
  }, [showPayment]);

  // 판매가 변경 시 결제 금액(미수금)만 갱신 (결제 수단, 할부개월 등은 유지)
  // 품목 판매가 input 포커스 중에는 스킵하여 타이핑 시 결제 input이 덮어씌워지지 않도록 함
  useEffect(() => {
    if (!showPayment) return;
    if (isDraftPriceFocused) return;

    const initialAmount =
      payDataItemListPaid.length === 0 ? totalAmount : getCurrentUnpaidAmount();

    paymentForm.setValue('paidAmount', initialAmount > 0 ? initialAmount : 0);
  }, [
    effectiveItemSalePriceTotal,
    payDataItemListPaid.length,
    card.saleAmount,
    isDraftPriceFocused,
  ]);
  // 결제 방법 변경 시 할부개월 초기화
  useEffect(() => {
    paymentForm.setValue('installmentMonth', '00');
  }, [paymentForm.watch('paymentType')]);

  const { isSavingSalePrices, submitPayment } = useExperiencePaymentFlow({
    card,
    paymentForm,
    payDataItemListPaid,
    draftItemPayAmounts,
    effectiveItemSalePriceTotal,
    totalAmount,
    customerId: Number(customerId ?? 0),
    franchiseId: Number(card.franchiseId ?? franchiseIdFromAtom ?? 0),
    managerId: Number(jwt?.userId ?? card.managerId ?? 0),
    hasPhoneNumber,
    handleModal,
    setShowPayment,
    qc,
    mapToExperienceType,
    buildExperienceWithDraftPrices,
  });
  // 결제 취소(개별 건)
  const { cancelPaymentCard, cancelPaymentCardApiOnly, cancelPaymentCash } =
    useExperiencePaymentCancel();

  const buildExperienceCardCancelPayload = (
    item: ExperiencePayItemType,
    isCancelSkipVan?: boolean,
  ): ExperienceCancelPaymentType => ({
    salesPurchaseHistoryId: item.salesPurchaseHistoryId as number,
    paymentType: item.paymentType as string,
    experienceId: card.experienceId,
    paidAmountNoTax: item.paidAmountNoTax as number,
    paidAmountTax: item.paidAmountTax as number,
    isCancelSkipVan,
    requestPaymentReceiveData: {
      statusCode: '',
      uniqueTransactionId: item.payUniqueNo as string,
      installmentMonth: item.payInstallmentMonth as string,
      totalAmount: item.payAmount as unknown as string,
      approvalNumber: item.payApprovalNo as string,
      approvalDateTime: item.payDate as string,
    },
  });

  const btnPaymentCancel = (item: ExperiencePayItemType) => {
    // 선수금 취소 제한 로직(판매 결제 건이 있을 때, 선수금 취소 방지)
    const sorted = [...payDataItemListPaid].sort((a, b) => {
      if (!a.payDate) return 1;
      if (!b.payDate) return -1;
      return dayjs(a.payDate).valueOf() - dayjs(b.payDate).valueOf();
    });

    const firstPayment = sorted[0];

    if (
      item.salesPurchaseHistoryId === firstPayment.salesPurchaseHistoryId &&
      sorted.length > 1
    ) {
      handleModal({
        isOpen: true,
        contents: '판매 결제 취소 후 선수금 결제 취소가 가능합니다.',
        type: 'alert',
      });

      return;
    }

    handleModal({
      isOpen: true,
      contents: '결제 취소하시겠습니까?',
      type: 'warning',
      callback: () => {
        if (item.paymentType == '1') {
          cancelPaymentCard(buildExperienceCardCancelPayload(item));
        } else {
          // 현금 - 영수증 발급 여부와 무관하게 항상 취소 처리
          cancelPaymentCash({
            salesPurchaseHistoryId: item.salesPurchaseHistoryId as number,
            paymentType: item.paymentType as string,
            experienceId: card.experienceId,
            paidAmountTax: item.paidAmountTax as number,
            paidAmountNoTax: item.paidAmountNoTax as number,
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

  const btnPaymentCancelCardApiOnly = (item: ExperiencePayItemType) => {
    // 선수금 취소 제한 로직(판매 결제 건이 있을 때, 선수금 취소 방지)
    const sorted = [...payDataItemListPaid].sort((a, b) => {
      if (!a.payDate) return 1;
      if (!b.payDate) return -1;
      return dayjs(a.payDate).valueOf() - dayjs(b.payDate).valueOf();
    });

    const firstPayment = sorted[0];

    if (
      item.salesPurchaseHistoryId === firstPayment.salesPurchaseHistoryId &&
      sorted.length > 1
    ) {
      handleModal({
        isOpen: true,
        contents: '판매 결제 취소 후 선수금 결제 취소가 가능합니다.',
        type: 'alert',
      });

      return;
    }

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
        cancelPaymentCardApiOnly(buildExperienceCardCancelPayload(item, true));
      },
    });
  };
  // payDataItemListPaid가 바뀌면 결제폼 초기화
  useEffect(() => {
    // 1차 결제: 보증금 전액
    // 2차 결제 (saleAmount 없음): 0 (사용자가 판매 금액 입력 후 결제 금액 입력)
    // 3차+ 결제 (saleAmount 있음): 미수금
    const initialAmount =
      payDataItemListPaid.length === 0
        ? totalAmount
        : card.saleAmount
          ? getCurrentUnpaidAmount()
          : 0;

    paymentForm.reset({
      ...defaultExperienceRequestPayment,
      paidAmount: initialAmount > 0 ? initialAmount : undefined,
    });
  }, [payDataItemListPaid?.length]);

  // 판매 탭 CTA — 선수금 완료 후 2차(판매) 결제
  function SaleButton() {
    if (!canStartExperienceSalePayment(card, payDataItemListPaid.length)) {
      return null;
    }

    return (
      <button
        className="btn btn-primary color-3 w-105px btn_xs ms-5px"
        onClick={togglePayment}
        disabled={btn == '5'}
      >
        {!showPayment ? '결제하기' : '결제닫기'}
      </button>
    );
  }

  /** 판매 탭 헤더 상태 — CardSale(PENDING/INPROGRESS/PAID) 톤 */
  const saleTabStatus = useMemo(() => {
    if (card?.canceledAt) {
      return { text: '판매 취소', className: 'red' };
    }
    if (card?.isDelivered) {
      return { text: '계약서작성', className: '' };
    }
    if (card?.saleAt) {
      return { text: '결제 완료', className: 'blue' };
    }
    if (payDataItemListPaid.length > 0) {
      return { text: '결제 중', className: 'red' };
    }
    return { text: '결제 전', className: 'red' };
  }, [
    card?.canceledAt,
    card?.isDelivered,
    card?.saleAt,
    payDataItemListPaid.length,
  ]);

  const isSaleTab = showSaleTab && cardInnerTab === 'sale';

  /** 판매 탭 결제방식 라벨 — CardSale식 전액/분할 */
  const saleTabPaymentLabel = (
    row: ClassifiedExperiencePaymentRow,
  ): React.ReactNode => {
    if (row.item.payStatus) {
      return '결제 취소';
    }
    const saleTotal = paymentStats.totalAmount;
    if (saleTotal > 0 && Number(row.item.payAmount ?? 0) === saleTotal) {
      return '전액결제';
    }
    return (
      <>
        분할결제
        <br />
        {`(${row.activeIndex}차)`}
      </>
    );
  };

  function ExperienceCancelButton() {
    if (card?.canceledAt || card?.retrieveAt) {
      return null;
    }
    return (
      <button
        className="btn btn-light color-4 w-75p btn_xs ms-5px"
        onClick={() =>
          btnDelete?.(mapToExperienceType(card), () => setShowPayment(false))
        }
      >
        T 취소
      </button>
    );
  }

  const { mutate: mutatePostExperienceDeliverCancel } =
    usePostExperienceDeliverCancel();

  const btnDeliver = () => {
    if (card?.experienceId) {
      handleModal({
        isOpen: true,
        type: '',
        className: 'my_modal modal_bill_spec',
        modalSize: 'xl',
        title: '구매계약서',
        contents: (
          <ExperienceContractPreviewInner experienceId={card.experienceId} />
        ),
      });
    }
  };

  const btnDeliverCancel = () => {
    handleModal({
      isOpen: true,
      contents: '인도 취소하시겠습니까?',
      type: 'warning',
      callback: () => {
        if (card?.experienceId) {
          mutatePostExperienceDeliverCancel(card.experienceId);
        }
      },
    });
  };

  function DeliverButtons() {
    if (card?.canceledAt || card?.retrieveAt || !card?.saleAt) {
      return null;
    }
    if (card?.isDelivered) {
      return (
        <button
          className="btn btn-dark w-105px btn_xs ms-5px"
          onClick={btnDeliverCancel}
        >
          인도완료 취소
        </button>
      );
    }
    return (
      <button
        className="btn btn-primary w-105px btn_xs ms-5px"
        onClick={btnDeliver}
      >
        계약서작성
      </button>
    );
  }

  const btnGoToCustomerPage = () => {
    if (card) {
      const url = `${process.env.PUBLIC_URL}/customer/management/${card.customerId}?rp=${card.experienceId ?? ''}`;
      window.open(url, '_blank');
    }
  };

  return (
    <div
      className={`card mycard mt-20px ${
        scheduleMode || isSaleTab ? 'green' : 'lightgreen'
      }`}
    >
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
                {isSaleTab ? (
                  <img
                    src={
                      process.env.PUBLIC_URL +
                      (card?.canceledAt
                        ? '/assets/icons/icon_grey_cart.png'
                        : card?.isDelivered
                          ? '/assets/icons/icon_blue_cube.png'
                          : '/assets/icons/icon_green_cart.png')
                    }
                    alt=""
                  />
                ) : scheduleMode ? (
                  <img
                    src={
                      process.env.PUBLIC_URL +
                      '/assets/icons/icon_green_cart.png'
                    }
                    alt=""
                  />
                ) : (
                  <img
                    src={process.env.PUBLIC_URL + '/assets/icons/green_ear.png'}
                    alt=""
                  />
                )}
                <div>
                  <div className="line1 important-14px">
                    {card?.franchiseName}
                    {isSaleTab ? (
                      <>
                        <span> | </span>
                        <span className={saleTabStatus.className}>
                          {saleTabStatus.text}
                        </span>
                      </>
                    ) : (
                      <>
                        <span>
                          {experienceTypeNameOf(card?.experienceType)}
                        </span>
                        <span
                          className={
                            card?.canceledAt || !card.paidAt
                              ? 'red'
                              : card?.paidAt
                                ? 'green'
                                : card?.retrieveAt
                                  ? 'blue'
                                  : 'red'
                          }
                        >
                          {card?.canceledAt
                            ? 'T 취소'
                            : isCardOnly
                              ? cardOnlyExperienceStatusLabel(
                                  card?.experienceType,
                                )
                              : !card.paidAt
                                ? '결제 전'
                                : !!card.paidAt &&
                                    !card.saleAt &&
                                    !card?.retrieveAt
                                  ? 'T 중'
                                  : card?.retrieveAt
                                    ? '회수완료'
                                    : !!card.saleAt
                                      ? '판매완료'
                                      : '결제 전'}
                        </span>
                      </>
                    )}
                  </div>
                  <div className="line2 important-14px">
                    {(() => {
                      // itemDataList가 있으면 다중 아이템 표시
                      if (card.itemDataList && card.itemDataList.length > 0) {
                        return card.itemDataList
                          .map((item) => {
                            let text = '';
                            item.side && (text += item.side);
                            item.productName &&
                              (text += `: ${item.productName}`);
                            return text;
                          })
                          .join(' / ');
                      }

                      // 기존 단일 아이템 표시 (하위 호환성)
                      if (!productDetailData) return null;

                      let text = '';

                      // 방향 텍스트
                      card?.side && (text += card.side);

                      // 보청기명 텍스트
                      productDetailData.productName &&
                        (text += `: ${productDetailData.productName}`);

                      // 출력명 텍스트
                      productDetailData?.hearingAidOutputName &&
                        productDetailData?.hearingAidOutputName.length !== 0 &&
                        (text += `(${productDetailData.hearingAidOutputName})`);

                      // 배터리 텍스트
                      productDetailData?.battery &&
                        (text += `-${productDetailData.batteryName}`);

                      return text;
                    })()}
                  </div>
                </div>
              </div>
              <div className="d-flex align-items-center">
                <div className="resv_date important-14px">
                  {isSaleTab ? (
                    <>
                      <span>판매일시</span>
                      {card?.saleAt && dayjs(card.saleAt).isValid()
                        ? dayjs(card.saleAt).format('YYYY-MM-DD HH:mm:ss')
                        : '-'}
                    </>
                  ) : (
                    <>
                      <span>접수일시</span>
                      {dayjs(card?.receiptAt).format('YYYY-MM-DD')}
                    </>
                  )}
                </div>
              </div>
            </div>
            {!isSaleTab && (
              <div className="stats_title2 important-14px">
                {isCardOnly ? '청음 일자' : 'T 착용 기간'}{' '}
                <span>
                  {isCardOnly
                    ? dayjs(card?.experienceStartAt).format('YYYY.MM.DD')
                    : `${dayjs(card?.experienceStartAt).format('YYYY.MM.DD')} ~${dayjs(card?.experienceEndAt).format('YYYY.MM.DD')}`}
                </span>
              </div>
            )}
            {!isCardOnly && (
              <>
                {showSaleTab && (
                  <ul className="nav nav-tabs my_subtabs mt-10px mb-10px">
                    <li className="nav-item">
                      <button
                        type="button"
                        className={`nav-link ${cardInnerTab === 'experience' ? 'active' : ''}`}
                        onClick={() => switchCardInnerTab('experience')}
                      >
                        체험
                      </button>
                    </li>
                    <li className="nav-item">
                      <button
                        type="button"
                        className={`nav-link ${cardInnerTab === 'sale' ? 'active' : ''}`}
                        onClick={() => switchCardInnerTab('sale')}
                      >
                        판매
                      </button>
                    </li>
                  </ul>
                )}
                <div className="resv_content">
                  {(() => {
                    // 체험 탭: 선수금만 / 판매 탭: 전체 결제(CardSale처럼 판매 결제 이력)
                    const rows: ClassifiedExperiencePaymentRow[] =
                      cardInnerTab === 'experience'
                        ? depositPaymentRows
                        : classifiedPaymentRows;
                    const stats =
                      cardInnerTab === 'experience'
                        ? depositPaymentStats
                        : paymentStats;
                    const showUnpaidRow =
                      cardInnerTab === 'sale' &&
                      !card?.canceledAt &&
                      !card?.saleAt &&
                      paymentStats.unpaidAmount > 0;

                    return (
                      <>
                        <table className="table table-bordered my_table mw-unset my_table">
                          <colgroup>
                            <col style={{ width: '10%' }} />
                            <col style={{ width: '10%' }} />
                            <col style={{ width: '10%' }} />
                            <col style={{ width: '12%' }} />
                            <col style={{ width: '10%' }} />
                            <col style={{ width: '12%' }} />
                          </colgroup>
                          <thead>
                            <tr>
                              <th>결제방식</th>
                              <th>결제수단</th>
                              <th>결제금액</th>
                              <th>결제일시</th>
                              <th>결제상태</th>
                              <th>취소일시</th>
                            </tr>
                          </thead>
                          <tbody>
                            {rows.length === 0 && !showUnpaidRow ? (
                              <EmptyTr />
                            ) : (
                              <>
                                {rows.map((row) => {
                                  const { item, activeIndex, label } = row;
                                  const paymentLabel =
                                    cardInnerTab === 'sale'
                                      ? saleTabPaymentLabel(row)
                                      : label;
                                  return (
                                    <tr
                                      key={`${item.salesPurchaseHistoryId ?? item.payDate}-${label}-${item.payStatus}`}
                                    >
                                      <td className="text-center">
                                        {paymentLabel}
                                      </td>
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
                                            : !card?.canceledAt &&
                                              !(
                                                totalAmount === 0 &&
                                                !item.payStatus &&
                                                activeIndex === 1
                                              ) && (
                                                <div className="d-flex flex-column align-items-center gap-6px">
                                                  <button
                                                    className="btn btn-danger btn_sm m-auto"
                                                    onClick={() =>
                                                      btnPaymentCancel(item)
                                                    }
                                                    disabled={
                                                      !!card?.retrieveAt
                                                    }
                                                  >
                                                    결제 취소
                                                  </button>
                                                  {item.paymentType == '1' && (
                                                    <button
                                                      type="button"
                                                      className="btn btn-danger btn_sm m-auto"
                                                      onClick={() =>
                                                        btnPaymentCancelCardApiOnly(
                                                          item,
                                                        )
                                                      }
                                                      disabled={
                                                        !!card?.retrieveAt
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
                                })}
                                {showUnpaidRow && (
                                  <tr>
                                    <td className="text-center">
                                      분할결제
                                      <br />
                                      미수금
                                    </td>
                                    <td className="text-center">-</td>
                                    <td className="text-end">
                                      <DisplayNumber
                                        value={getCurrentUnpaidAmount()}
                                        suffix={'원'}
                                      />
                                    </td>
                                    <td className="text-center">결제 전</td>
                                    <td></td>
                                    <td></td>
                                  </tr>
                                )}
                              </>
                            )}
                          </tbody>
                        </table>
                        <div className="stats_title"></div>
                        <PaymentStats
                          totalAmount={stats.totalAmount}
                          completedAmount={stats.completedAmount}
                          unpaidAmount={stats.unpaidAmount}
                        />
                      </>
                    );
                  })()}
                </div>
              </>
            )}

            <div className="resv_footer">
              <div className="info important-14px">
                {card?.managerName ?? ''}({card?.franchiseName ?? ''})
                <span title="등록일자">
                  {dayjs(card?.createdAt).isValid() &&
                    dayjs(card?.createdAt).format('YYYY-MM-DD HH:mm:ss')}
                </span>
              </div>
              <div className="flex-center-end">
                {!hideDetailButton && <DetailButton />}
                {(isCardOnly || cardInnerTab === 'experience') && (
                  <>
                    <RetrieveButton />
                    <RetrieveCancelButton />
                    <PayButton />
                    <ExperienceCancelButton />
                  </>
                )}
                {isSaleTab && (
                  <>
                    <DeliverButtons />
                    <SaleButton />
                  </>
                )}
                <ModifyButton />
              </div>
            </div>
            {showPayment && (
              <ExperiencePaymentSection
                card={card}
                paymentForm={paymentForm}
                payDataItemListPaid={payDataItemListPaid}
                draftItemPayAmounts={draftItemPayAmounts}
                effectiveItemSalePriceTotal={effectiveItemSalePriceTotal}
                itemSalePriceTotal={itemSalePriceTotal}
                isSavingSalePrices={isSavingSalePrices}
                onChangeDraftItemPayAmount={(index, value) => {
                  const next = [...draftItemPayAmounts];
                  next[index] = value;
                  setDraftItemPayAmounts(next);
                }}
                onSubmitPayment={submitPayment}
                getUnpaidAmount={getCurrentUnpaidAmount}
                onDraftPriceFocus={() => setIsDraftPriceFocused(true)}
                onDraftPriceBlur={() => setIsDraftPriceFocused(false)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
