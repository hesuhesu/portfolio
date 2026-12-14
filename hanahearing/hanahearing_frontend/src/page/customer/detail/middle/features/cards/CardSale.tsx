import dayjs from 'dayjs';
import EmptyTr from '../../../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../../../common/component/fields/number/DisplayNumber';
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useForm } from 'react-hook-form';
import InputNumberUc from '../../../../../../common/component/fields/number/InputNumberUc';
import InputNumberC from '../../../../../../common/component/fields/number/InputNumberC';
import InputRadioUc from '../../../../../../common/component/fields/radio/InputRadioUc';
import InputSelectUc from '../../../../../../common/component/fields/select/InputSelectUc';
import { useModal } from '../../../../../../common/hooks/useModal';
import SaleCancelInner from '../modal/sale/SaleCancelInner';
import useSalePaymentRequest from '../../hooks/payment/sale/useSalePaymentRequest';
import useSalePaymentCancel from '../../hooks/payment/sale/useSalePaymentCancel';
import {
  CustomerDetailCommonDataProvider,
  useCustomerDetailCommonData,
} from '../../../features/CustomerDetailCommonDataProvider';
import {
  defaultSaleRequestPayment,
  SaleCancelPaymentType,
  SalePayItemType,
  SaleRequestPaymentType,
  SaleType,
} from '../../../../../sales/interface';
import usePostSaleDeliverCancel from '../../hooks/usePostSaleDeliverCancel';
import SaleContractPreviewInner from '../modal/sale/SaleContractPreviewInner';
import { useParams, useSearchParams } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { putSaleApi } from '../../../../../../api/sale';
import EditorView from '../../../../../../common/component/editor/EditorView';
import SingleDatepicker from '../../../../../../common/component/datepicker/SingleDatepicker';
import usePutCustomerMiddleSalePaymentPayDate from '../../hooks/usePutCustomerMiddleSalePaymentPayDate';
import { franchiseCodeAtom } from '../../../../../../common/state';
import { useAtom, useAtomValue } from 'jotai/index';
import { saleCardPaymentPanelOpenAtom } from '../../state/saleCardPaymentPanelOpenAtom';

interface Props {
  card: SaleType;
  btnModify?: (card: SaleType) => any;
  showCustomerButton?: boolean;
  hideEditButton?: boolean;
}

type StatusType = 'PENDING' | 'INPROGRESS' | 'PAID' | 'CANCELED' | undefined;

const DraftPriceRow = React.memo(function DraftPriceRow({
  value,
  idx,
  onChange,
  disabled,
}: {
  value: number;
  idx: number;
  onChange: (idx: number, val: number) => void;
  disabled?: boolean;
}) {
  return (
    <div className="mt-12px mb-7px d-flex align-items-center">
      <InputNumberC
        className="w-214px text-end"
        value={value}
        onChange={(val) => onChange(idx, val)}
        disabled={disabled}
      />
      <span className="ms-6px">원</span>
    </div>
  );
});

// 판매 카드
export default function CardSale({
  card,
  btnModify,
  showCustomerButton = false,
  hideEditButton = false,
}: Props) {
  const currentFranchiseCode = useAtomValue(franchiseCodeAtom);
  const isHHFranchise =
    currentFranchiseCode === 'H' || currentFranchiseCode === 'HH';
  const { handleModal } = useModal();
  const [urlSearchParams] = useSearchParams();
  const btn = urlSearchParams.get('btn') ?? '0';

  const basicData = card.basicData;
  const saleStatus = basicData?.saleStatus as StatusType; // PENDING - 결제 전 / INPROGRESS - 결제 중 / PAID - 결제 완료 / CANCELED - 판매 취소
  const itemList = card.itemDataList;
  const payData = card.payData;
  const payDataItemList =
    payData?.payItemDataList?.filter((item) => !!item) ?? [];
  const payDataItemListPaid = payDataItemList.filter((p) => !p.payStatus);
  const payDataItemListCanceled = payDataItemList.filter((p) => p.payStatus);

  // 결제일시수정 표시 상태
  const [showModifyPayDate, setShowModifyPayDate] = useState<{
    targetSalesPurchaseId: number;
    date: string | null;
  }>({
    targetSalesPurchaseId: -1,
    date: null,
  });

  // 결제일시수정 저장
  const { mutate: mutatePutCustomerMiddleSalePaymentPayDate } =
    usePutCustomerMiddleSalePaymentPayDate({
      callback: () =>
        setShowModifyPayDate({
          targetSalesPurchaseId: -1,
          date: null,
        }),
    });
  const btnSaveModifiedPayDate = () => {
    handleModal({
      isOpen: true,
      type: 'warning',
      contents: '수정하시겠습니까?',
      callback: () =>
        mutatePutCustomerMiddleSalePaymentPayDate({
          salesPurchaseHistoryId: showModifyPayDate.targetSalesPurchaseId,
          modifiedPayDate: !dayjs(showModifyPayDate.date).isValid()
            ? null
            : dayjs(showModifyPayDate.date).format('YYYY-MM-DD HH:mm:ss'),
        }),
    });
  };

  const saleId = Number(basicData?.saleId ?? 0);
  const [paymentPanelOpenMap, setPaymentPanelOpenMap] = useAtom(
    saleCardPaymentPanelOpenAtom,
  );
  const showPayment = Boolean(paymentPanelOpenMap[saleId]);
  const paymentSectionRef = useRef<HTMLDivElement>(null);

  const closePaymentPanel = useCallback(() => {
    if (!saleId) return;
    setPaymentPanelOpenMap((prev) => {
      if (!prev[saleId]) return prev;
      const next = { ...prev };
      delete next[saleId];
      return next;
    });
  }, [saleId, setPaymentPanelOpenMap]);

  // 1차 결제 시 품목별 판매가 인라인 편집
  const [draftItemPayAmounts, setDraftItemPayAmounts] = useState<number[]>([]);
  const [isSavingSalePrices, setIsSavingSalePrices] = useState(false);

  const serverItemPaySignature = useMemo(
    () =>
      (itemList ?? [])
        .map((i) => `${i.saleDetailId ?? ''}:${i.inventoryId}:${i.payAmount}`)
        .join('|'),
    [itemList],
  );

  useEffect(() => {
    const list = itemList;
    if (!list?.length) {
      setDraftItemPayAmounts([]);
      return;
    }
    setDraftItemPayAmounts(list.map((it) => Number(it.payAmount ?? 0)));
  }, [basicData?.saleId, serverItemPaySignature]);

  const effectiveTotalAmount = useMemo(() => {
    if (
      payDataItemListPaid.length === 0 &&
      draftItemPayAmounts.length === itemList?.length
    ) {
      return draftItemPayAmounts.reduce((sum, amt) => sum + amt, 0);
    }
    return Number(payData?.totalAmount ?? 0);
  }, [
    payDataItemListPaid.length,
    draftItemPayAmounts,
    itemList,
    payData?.totalAmount,
  ]);

  // 품목별 판매가 변경 핸들러 (불변 참조)
  const handleDraftPriceChange = useCallback((idx: number, val: number) => {
    setDraftItemPayAmounts((prev) => {
      const next = [...prev];
      next[idx] = val;
      return next;
    });
  }, []);

  // 결제하기 표시 토글
  const togglePayment = () => {
    paymentForm.setValue(
      'paidAmount',
      payDataItemListPaid.length === 0
        ? effectiveTotalAmount
        : Number(payData?.unpaidAmount ?? 0),
    );

    setPaymentPanelOpenMap((prev) => ({
      ...prev,
      [saleId]: !prev[saleId],
    }));
  };

  // 결제 금액 form
  const paymentForm = useForm<SaleRequestPaymentType>({
    defaultValues: defaultSaleRequestPayment,
  });

  // 결제하기 토글 시 결제 금액 초기화
  useEffect(() => {
    if (showPayment) {
      // 결제 내역 없을 시 결제할 총 금액으로 초기 세팅 (draft 가격 반영)
      // 1차 결제 내역 있을 시 미수금으로 초기 세팅
      paymentForm.reset({
        ...defaultSaleRequestPayment,
        paidAmount:
          payDataItemListPaid.length === 0
            ? effectiveTotalAmount
            : Number(payData?.unpaidAmount ?? 0),
      });
    }
  }, [showPayment]);

  useEffect(() => {
    if (btn == '3') {
      closePaymentPanel();
    }
  }, [btn, closePaymentPanel]);

  // 결제 패널 열릴 때 스크롤 — 상담 폼·녹음 중에도 패널이 뷰포트 밖에 있을 수 있음
  useEffect(() => {
    if (showPayment && paymentSectionRef.current) {
      paymentSectionRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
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

  const qc = useQueryClient();
  const { id: customerId } = useParams();
  const gcci = qc.getQueryData([
    'getCustomerCustomerId',
    Number(customerId) ?? null,
  ]);
  const getCustomerCustomerId = (gcci as any)?.data;
  const getCustomerCustomerIdPhoneNumberList =
    getCustomerCustomerId?.result?.customerPhoneNumberList;

  // 결제
  const {
    requestPaymentCard,
    requestPaymentCash,
    requestPaymentCashTaxReceipt,
  } = useSalePaymentRequest(closePaymentPanel);

  // 1차 결제 시 draft 가격을 서버에 저장
  const saveDraftSalePrices = async (): Promise<boolean> => {
    const list = itemList;
    if (!list?.length || draftItemPayAmounts.length !== list.length)
      return true;

    const draftMatchesServer = draftItemPayAmounts.every(
      (amt, idx) =>
        Math.round(amt) === Math.round(Number(list[idx].payAmount ?? 0)),
    );
    if (draftMatchesServer) return true;

    setIsSavingSalePrices(true);
    try {
      const updatedCard: SaleType = {
        ...card,
        itemDataList: list.map((item, idx) => ({
          ...item,
          payAmount: String(
            Math.max(0, Math.round(draftItemPayAmounts[idx] ?? 0)),
          ),
        })),
      };
      const res = await putSaleApi(updatedCard);
      if (res.data.code === '0000') {
        qc.invalidateQueries({ queryKey: ['getCustomerMiddleCard'] });
        qc.invalidateQueries({
          queryKey: ['serviceJourney'],
          refetchType: 'active',
        });
        return true;
      } else {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: res.data.message || '판매가 저장에 실패했습니다.',
        });
        return false;
      }
    } catch (err: any) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: err?.data?.message || '판매가 저장에 실패했습니다.',
      });
      return false;
    } finally {
      setIsSavingSalePrices(false);
    }
  };

  const btnPayment = () => {
    const paymentCore = async (isSkipSend: boolean) => {
      // 1차 결제 시 draft 가격 저장
      if (payDataItemListPaid.length === 0) {
        const saved = await saveDraftSalePrices();
        if (!saved) return;
      }

      if (paymentForm.getValues('paymentType') == 1) {
        // NOTE: 신용카드 결제 시, 분할 결제할 때 영세 금액 먼저 처리 후 과세 금액 처리

        // 신용카드 결제
        // 영세/비과세: Z 또는 2, 과세: T 또는 1 (백엔드 SaleDetailItemData: 1.과세, 2.영세)
        const isNoTax = (t: string | undefined) => t === 'Z' || t === '2';
        const isTax = (t: string | undefined) => t === 'T' || t === '1';

        // 품목별 금액 (1차 결제 시 draft 가격, 이후 서버 가격)
        const getItemAmount = (idx: number) =>
          payDataItemListPaid.length === 0
            ? (draftItemPayAmounts[idx] ??
              Number(itemList[idx]?.payAmount ?? 0))
            : Number(itemList[idx]?.payAmount ?? 0);

        // 결제한 내역이 없을 경우
        if (payDataItemListPaid.length === 0) {
          // 결제 할 금액
          const payAmount = paymentForm.getValues('paidAmount') as number;

          // 결제 해야 할 영세(Z/2) 금액 합
          const payAmountNoTax = itemList.reduce(
            (acc, cur, idx) =>
              acc + Number(isNoTax(cur.taxType) ? getItemAmount(idx) : 0),
            0,
          );

          // 결제 해야 할 과세(T/1) 금액 합
          const payAmountTax = itemList.reduce(
            (acc, cur, idx) =>
              acc + Number(isTax(cur.taxType) ? getItemAmount(idx) : 0),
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
            (acc, cur) =>
              acc + Number(isNoTax(cur.taxType) ? cur.payAmount : 0),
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
            payAmount >= remainPayAmountNoTax
              ? remainPayAmountNoTax
              : payAmount,
          );
          paymentForm.setValue(
            'paidAmountTax',
            payAmount >= remainPayAmountNoTax
              ? payAmount - remainPayAmountNoTax
              : 0,
          );
        }

        const paymentParam = {
          ...paymentForm.getValues(),
          saleId: card.basicData?.saleId,
          isSkipSend,
        };

        requestPaymentCard(paymentParam);
      } else {
        // 현금 - 신용카드와 동일하게 과세/면세 금액 분할 계산
        const isNoTax = (t: string | undefined) => t === 'Z' || t === '2';
        const isTax = (t: string | undefined) => t === 'T' || t === '1';

        // 품목별 금액 (1차 결제 시 draft 가격)
        const getItemAmount = (idx: number) =>
          payDataItemListPaid.length === 0
            ? (draftItemPayAmounts[idx] ??
              Number(itemList[idx]?.payAmount ?? 0))
            : Number(itemList[idx]?.payAmount ?? 0);

        const payAmountNoTax = itemList.reduce(
          (acc, cur, idx) =>
            acc + Number(isNoTax(cur.taxType) ? getItemAmount(idx) : 0),
          0,
        );
        const payAmountTax = itemList.reduce(
          (acc, cur, idx) =>
            acc + Number(isTax(cur.taxType) ? getItemAmount(idx) : 0),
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
            requestPaymentCashTaxReceipt({
              ...paymentForm.getValues(),
              installmentMonth: '00',
              saleId: card.basicData?.saleId,
              isSkipSend,
            });
          },
          closeAction: () => {
            requestPaymentCash({
              ...paymentForm.getValues(),
              installmentMonth: '00',
              saleId: card.basicData?.saleId,
              isSkipSend,
            });
          },
        });
      }
    };

    // 1차 결제 시 품목 가격 유효성 검사
    if (payDataItemListPaid.length === 0 && draftItemPayAmounts.length > 0) {
      const hasUnsetPrice = draftItemPayAmounts.some((amt) =>
        isNaN(Number(amt)),
      );
      if (hasUnsetPrice) {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: '모든 품목의 판매가를 입력해주세요.',
        });
        return;
      }

      // 결제 금액이 품목별 판매가 합계보다 크면 과다 결제 방지
      const inputPaidAmount = Number(paymentForm.getValues('paidAmount'));
      if (inputPaidAmount > effectiveTotalAmount) {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: '결제 금액이 품목별 판매가 총합보다 큽니다.',
        });
        return;
      }
    }

    if (
      card.payData?.totalAmount &&
      Number(paymentForm.getValues('paidAmount')) >
        effectiveTotalAmount -
          payDataItemListPaid.reduce(
            (acc, cur) => acc + (cur.payAmount ?? 0),
            0,
          )
    ) {
      handleModal({
        isOpen: true,
        contents: '결제해야 할 금액보다 큰 결제 금액입니다.',
        type: 'alert',
      });

      return;
    }

    if (
      !getCustomerCustomerIdPhoneNumberList ||
      getCustomerCustomerIdPhoneNumberList?.length < 1
    ) {
      handleModal({
        isOpen: true,
        contents:
          '등록된 연락처가 없어 예약 문자가 발송되지 않습니다. 진행하시겠습니까?',
        type: 'warning',
        callback: () => {
          paymentCore(true);
        },
      });
    } else {
      paymentCore(false);
    }
  };

  // 결제 취소(개별 건)
  const { cancelPaymentCard, cancelPaymentCardApiOnly, cancelPaymentCash } =
    useSalePaymentCancel();

  const buildSaleCardCancelPayload = (
    item: SalePayItemType,
    isCancelSkipVan?: boolean,
  ): SaleCancelPaymentType => ({
    salesPurchaseHistoryId: item.salesPurchaseHistoryId as number,
    paymentType: item.paymentType as string,
    saleId: card.basicData?.saleId,
    customerId: card.basicData?.customerId,
    paidAmountTax: item.paidAmountTax as number,
    paidAmountNoTax: item.paidAmountNoTax as number,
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

  const btnPaymentCancel = (item: SalePayItemType) => {
    handleModal({
      isOpen: true,
      contents: '결제 취소하시겠습니까?',
      type: 'warning',
      callback: () => {
        if (item.paymentType == '1') {
          cancelPaymentCard(buildSaleCardCancelPayload(item));
        } else {
          // 현금 - 영수증 발급 여부와 무관하게 항상 취소 처리
          cancelPaymentCash({
            salesPurchaseHistoryId: item.salesPurchaseHistoryId as number,
            paymentType: item.paymentType as string,
            saleId: card.basicData?.saleId,
            customerId: card.basicData?.customerId,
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
      callback: () => {
        cancelPaymentCardApiOnly(buildSaleCardCancelPayload(item, true));
      },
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
            defaultNavigateUrl={'customer/management'}
          >
            <SaleCancelInner card={card} callback={closePaymentPanel} />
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
        const url = `${process.env.PUBLIC_URL}/customer/management/${basicData.customerId}?s=${basicData.saleId ?? ''}`;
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

  function PrimaryCardSet() {}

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
      <div className="resv_header">
        <div className="resv_info">
          <Icon />
          <div>
            <div className="line1 important-14px">
              {basicData?.franchiseName ?? ''}
              <span> | </span>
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
                  (text += `-${item.productDetailData?.batteryName}`);

                return text;
              })}
            </div>
          </div>
        </div>
        <div className="d-flex align-items-center">
          <div className="resv_date important-14px">
            <span>판매일시</span>
            {dayjs(basicData?.saleDate).isValid() &&
              dayjs(basicData?.saleDate).format('YYYY-MM-DD HH:mm:ss')}
          </div>
        </div>
      </div>
    );
  }

  function CardBody() {
    return (
      <div className="resv_content">
        <div className="table_scroll">
          <table
            className={`table table-bordered my_table ${
              showModifyPayDate.targetSalesPurchaseId === -1
                ? 'mw-unset'
                : 'mw-992px'
            }`}
          >
            <colgroup>
              <col style={{ width: '11%' }} />
              <col style={{ width: '8%' }} />
              <col style={{ width: '13%' }} />
              <col style={{ width: '15%' }} />

              {isHHFranchise && (
                <>
                  <col style={{ width: '15%' }} />
                  <col style={{ width: '11%' }} />
                </>
              )}

              <col style={{ width: '12%' }} />
              <col style={{ width: '15%' }} />
            </colgroup>
            <thead>
              <tr>
                <th>결제방식</th>
                <th>결제수단</th>
                <th>결제금액</th>
                <th>결제일시</th>
                {isHHFranchise && (
                  <>
                    <th>수정결제일시</th>
                    <th>결제일시수정</th>
                  </>
                )}
                <th>결제상태</th>
                <th>취소일시</th>
              </tr>
            </thead>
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
                        <tr>
                          <td className="text-center px-5px">
                            {!item.payStatus ? (
                              payData?.totalAmount == item.payAmount ? (
                                '전액결제'
                              ) : (
                                <>
                                  분할결제
                                  <br />
                                  {`(${index}차)`}
                                </>
                              )
                            ) : (
                              '결제 취소'
                            )}
                          </td>
                          <td className="text-center px-5px">
                            {item.paymentTypeName}
                          </td>
                          <td className="text-end px-5px">
                            <DisplayNumber
                              value={item.payAmount ?? 0}
                              suffix={'원'}
                            />
                          </td>
                          <td className="text-center px-5px">
                            {dayjs(item.payDate).isValid() &&
                              dayjs(item.payDate).format('YYYY-MM-DD HH:mm')}
                          </td>
                          {isHHFranchise && (
                            <>
                              <td
                                className="text-center px-5px"
                                style={
                                  showModifyPayDate.targetSalesPurchaseId ===
                                  item.salesPurchaseHistoryId
                                    ? { minWidth: '180px' }
                                    : undefined
                                }
                              >
                                {showModifyPayDate.targetSalesPurchaseId !==
                                item.salesPurchaseHistoryId ? (
                                  dayjs(item.modifiedPayDate).isValid() ? (
                                    dayjs(item.modifiedPayDate).format(
                                      'YYYY-MM-DD HH:mm',
                                    )
                                  ) : (
                                    '-'
                                  )
                                ) : (
                                  <SingleDatepicker
                                    format={'datetime-local'}
                                    value={showModifyPayDate.date ?? undefined}
                                    onChange={(date) =>
                                      setShowModifyPayDate({
                                        ...showModifyPayDate,
                                        date,
                                      })
                                    }
                                  />
                                )}
                              </td>
                              <td className="text-center px-5px">
                                {showModifyPayDate.targetSalesPurchaseId !==
                                item.salesPurchaseHistoryId ? (
                                  <button
                                    className="btn btn-primary btn_sm m-auto"
                                    onClick={() =>
                                      setShowModifyPayDate({
                                        targetSalesPurchaseId:
                                          item.salesPurchaseHistoryId ?? -1,
                                        date:
                                          item.modifiedPayDate ?? item.payDate,
                                      })
                                    }
                                  >
                                    일시수정
                                  </button>
                                ) : (
                                  <div className="d-flex justify-content-center align-items-center gap-6px">
                                    <button
                                      className="btn btn-primary btn_sm m-auto"
                                      onClick={() => btnSaveModifiedPayDate()}
                                    >
                                      저장
                                    </button>
                                    <button
                                      className="btn btn-danger btn_sm m-auto"
                                      onClick={() =>
                                        setShowModifyPayDate({
                                          targetSalesPurchaseId: -1,
                                          date: null,
                                        })
                                      }
                                    >
                                      취소
                                    </button>
                                  </div>
                                )}
                              </td>
                            </>
                          )}
                          <td className="text-center px-5px">
                            {item.payStatusName}
                          </td>
                          <td className="text-center px-5px">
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
                                        className="btn btn-danger btn_sm m-auto"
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
                      );
                    });
                  })()}
                  {payDataItemListPaid.length !== 0 &&
                    payData?.totalAmount !== payData?.paidAmount &&
                    saleStatus !== 'CANCELED' && (
                      <tr>
                        <td className="text-center px-5px">
                          분할결제
                          <br />
                          미수금
                        </td>
                        <td className="text-center px-5px">-</td>
                        <td className="text-end px-5px">
                          <DisplayNumber
                            value={Number(payData?.unpaidAmount ?? 0)}
                            suffix={'원'}
                          />
                        </td>
                        <td className="text-center px-5px">결제 전</td>
                        <td></td>
                      </tr>
                    )}
                </>
              )}
            </tbody>
          </table>
        </div>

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
          <table className="table table-bordered my_table mw-unset my_table">
            <colgroup>
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>참고</th>
              </tr>
            </thead>
            <tbody>
              <tr className="h-150px">
                <td className="valign-top">
                  <EditorView content={basicData?.comment || '-'} />
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="stats_outer important-14px">
          <div className="stats_box black">
            <div className="title">총 결제 금액</div>
            <div className="stat">
              <DisplayNumber value={payData?.totalAmount ?? 0} suffix={'원'} />
            </div>
          </div>
          <div className="stats_box blue">
            <div className="title">결제 완료 금액</div>
            <div className="stat">
              <DisplayNumber value={payData?.paidAmount ?? 0} suffix={'원'} />
            </div>
          </div>
          <div className="stats_box red">
            <div className="title">미수금</div>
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
          className="btn btn-primary color-3 w-105px btn_xs ms-5px"
          onClick={togglePayment}
          disabled={btn == '3'}
        >
          {!showPayment ? '결제하기' : '결제닫기'}
        </button>
      );
    }

    // 인도완료 취소 / 계약서작성 — 전액 결제(PAID) 여부와 무관하게 노출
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

      if (!basicData?.delivered && saleStatus !== 'CANCELED') {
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
          disabled={showPayment}
        >
          수정
        </button>
      );
    }

    return (
      <div className="resv_footer">
        <div className="info important-14px">
          {basicData?.managerName ?? ''}({basicData?.franchiseName ?? ''})
          <span title="등록일자">
            {dayjs(basicData?.createdDate).isValid() &&
              dayjs(basicData?.createdDate).format('YYYY-MM-DD HH:mm:ss')}
          </span>
        </div>
        <div className="flex-center-end">
          <DetailButton />
          <PayButton />
          <DeliverButtons />
          <PayCancelButton />
          <ModifyButton />
        </div>
      </div>
    );
  }

  const renderCardPayment = () => {
    const renderPaymentForm = ({
      inputDisabled,
      paymentType,
    }: {
      inputDisabled?: boolean;
      paymentType?: number;
    }) => (
      <td>
        <div className="mt-12px mb-7px">
          <div className="d-flex gap-20px">
            <InputRadioUc
              control={paymentForm.control}
              name={'paymentType'}
              options={[
                {
                  label: '신용카드',
                  id: `salePaymentTypeRadio${card.basicData?.saleId}-1`,
                  value: 1,
                  checked: paymentForm.watch('paymentType') == 1,
                },
                {
                  label: '현금',
                  id: `salePaymentTypeRadio${card.basicData?.saleId}-2`,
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
                disabled={inputDisabled}
              />
              <span className="ms-6px">원</span>
            </div>
            <div className="d-flex align-items-center">
              {paymentType === 1 && (
                <>
                  <span>할부개월</span>
                  <InputSelectUc
                    className={'w-80px ms-8px'}
                    control={paymentForm.control}
                    name={'installmentMonth'}
                  >
                    {InstallmentMonthOption()}
                  </InputSelectUc>
                </>
              )}
              <button
                className="btn btn-primary color-3 w-75px btn_md ms-10px ft-16px"
                onClick={btnPayment}
                disabled={isSavingSalePrices}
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
            <col style={{ width: '200px' }} />
            <col />
          </colgroup>
          <tbody>
            {payDataItemListPaid.length === 0 &&
              itemList?.length > 0 &&
              draftItemPayAmounts.length > 0 && (
                <>
                  {itemList.map((item, idx) => {
                    const labelParts = [item.side, item.productName]
                      .filter(Boolean)
                      .join(' · ');
                    return (
                      <tr key={`${item.saleDetailId ?? idx}-${idx}`}>
                        <th>판매가 ({labelParts || `품목 ${idx + 1}`})</th>
                        <td>
                          <DraftPriceRow
                            key={item.saleDetailId ?? idx}
                            value={draftItemPayAmounts[idx] ?? 0}
                            idx={idx}
                            onChange={handleDraftPriceChange}
                            // TODO: 임시 disable
                            // disabled
                          />
                        </td>
                      </tr>
                    );
                  })}
                  <tr>
                    <th>판매 금액 (총합)</th>
                    <td>
                      <div className="mt-12px mb-7px">
                        <div className="w-250px text-end">
                          <div className="mt-12px mb-7px d-flex align-items-center">
                            <InputNumberC
                              className="w-214px text-end"
                              value={effectiveTotalAmount}
                              onChange={() => {}}
                              disabled
                            />
                            <span className="ms-6px">원</span>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                </>
              )}
            {payDataItemListPaid.length === 0 ? (
              <tr>
                <th>결제 금액</th>
                {renderPaymentForm({
                  paymentType: paymentForm.watch('paymentType'),
                })}
              </tr>
            ) : (
              <>
                <tr>
                  <th>{payDataItemListPaid.length + 1}차 결제 금액</th>
                  {renderPaymentForm({
                    paymentType: paymentForm.watch('paymentType'),
                    inputDisabled: false,
                  })}
                </tr>
                {payDataItemListPaid.map((item, idx) => {
                  const i = payDataItemListPaid.length - idx;
                  return (
                    <tr>
                      <th>{i}차 결제 금액</th>
                      <td>
                        <div className="flex-center-between mt-12px mb-7px">
                          <div className="d-flex align-items-center">
                            <InputNumberC
                              className="w-214px"
                              value={
                                payDataItemListPaid.at(i - 1)?.payAmount ?? 0
                              }
                              onChange={() => {}}
                              disabled
                            />
                            <span className="ms-6px">원</span>
                          </div>
                          <div className="d-flex align-items-center gap-8px">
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
  };

  return (
    <div className="card mycard green mt-20px">
      <div className="card-body">
        <ShowCustomerBtn />
        <div className="card mycard">
          <div className="card-body">
            <CardHeader />
            <CardBody />
            <CardFooter />
            {showPayment && (
              <div ref={paymentSectionRef}>{renderCardPayment()}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
