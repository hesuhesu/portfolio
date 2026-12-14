import dayjs from 'dayjs';
import {
  defaultExperienceBasicData,
  defaultExperienceItem,
  defaultExperienceRequestPayment,
  ExperiencePayItemType,
  ExperienceRequestPaymentType,
  ExperienceResSchemaType,
  ExperienceType,
  cardOnlyExperienceStatusLabel,
  experienceTypeNameOf,
  isCardOnlyExperienceType,
} from '../../../../../experience/interface';
import { inventoryTypeNameOf } from '../../../../../../common/inventory/inventoryTypeName';
import { buildExperienceFormData } from '../../../../../experience/experienceFormData';
import { putExperienceApi } from '../../../../../../api/experience';
import EmptyTr from '../../../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../../../common/component/fields/number/DisplayNumber';
import { useEffect, useMemo, useState } from 'react';
import InputRadioUc from '../../../../../../common/component/fields/radio/InputRadioUc';
import { useForm } from 'react-hook-form';
import InputNumberUc from '../../../../../../common/component/fields/number/InputNumberUc';
import InputSelectUc from '../../../../../../common/component/fields/select/InputSelectUc';
import useExperiencePaymentRequest from '../../hooks/payment/experience/useExperiencePaymentRequest';
import { useModal } from '../../../../../../common/hooks/useModal';
import InputNumberC from '../../../../../../common/component/fields/number/InputNumberC';
import useExperiencePaymentCancel from '../../hooks/payment/experience/useExperiencePaymentCancel';
import { useAtomValue } from 'jotai';
import {
  franchiseCodeAtom,
  franchiseIdAtom,
  jwtInfo,
} from '../../../../../../common/state';
import { useNavigate, useParams } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import {
  classifyExperiencePaymentRows,
  ClassifiedExperiencePaymentRow,
  getExperienceDepositPaymentStats,
  getExperiencePaymentStats,
  getTotalPaidAmount,
  getUnpaidAmount as calcUnpaidAmount,
  resolveActiveExperiencePayments,
  resolveExperiencePaymentItemInfoForDisplay,
} from '../../../../../customer/detail/middle/features/cards/experience/logic/paymentCalculations';
import {
  canStartExperienceSalePayment,
  shouldShowExperienceSaleTab,
} from '../../../../../customer/detail/middle/features/cards/experience/logic/experienceSalePolicy';

type ExperienceCardInnerTab = 'experience' | 'sale';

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
  const franchiseCode = useAtomValue(franchiseCodeAtom);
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
            hideSide: item.hideSide ?? item.side ?? '',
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
      experienceAcceptance: {},
      acceptance: null,
      idcopy: null,
      acceptanceSignature: null,
      acceptanceAgentSignature: null,
      existingFileList: card.fileList,
      isFirstPaymentDone: !!card.paidAt && !card.saleAt,
      isModify: true,
    };
  };
  // 1차 결제 기준 선수금(experience.price)
  const totalAmount = Number(card.price ?? 0);
  const itemSalePriceTotal =
    card.itemDataList?.reduce(
      (sum, item) => sum + Number(item.payAmount ?? 0),
      0,
    ) ?? 0;

  const [draftItemPayAmounts, setDraftItemPayAmounts] = useState<number[]>([]);
  const [isSavingSalePrices, setIsSavingSalePrices] = useState(false);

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

  const effectiveItemSalePriceTotal = useMemo(() => {
    const list = card.itemDataList;
    if (list?.length && draftItemPayAmounts.length === list.length) {
      return draftItemPayAmounts.reduce((a, b) => a + b, 0);
    }
    return itemSalePriceTotal;
  }, [card.itemDataList, draftItemPayAmounts, itemSalePriceTotal]);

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
        disabled={!!card.saleAt}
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
  // 결제하기 표시 토글
  const togglePayment = () => {
    setShowPayment(!showPayment);
  };
  const switchCardInnerTab = (tab: ExperienceCardInnerTab) => {
    if (tab === cardInnerTab) return;
    setShowPayment(false);
    setCardInnerTab(tab);
  };
  useEffect(() => {
    if (!showSaleTab && cardInnerTab === 'sale') {
      setCardInnerTab('experience');
      setShowPayment(false);
    }
  }, [showSaleTab, cardInnerTab]);
  // 미수금 계산 헬퍼 함수
  const getUnpaidAmount = () =>
    calcUnpaidAmount({
      payDataItemListPaid,
      effectiveItemSalePriceTotal,
      saleAmount: card.saleAmount,
      saleAt: card.saleAt,
      totalAmount,
    });
  // 1차 결제 전에만 결제하기 버튼 표시, 1차 완료 후에는 판매하기 버튼 표시
  function PayButton() {
    if (isCardOnly) {
      return null;
    }

    const unpaidAmount = getUnpaidAmount();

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
      >
        {!showPayment ? '결제하기' : '결제닫기'}
      </button>
    );
  }
  // 결제 금액 form
  const paymentForm = useForm<ExperienceRequestPaymentType>({
    defaultValues: defaultExperienceRequestPayment,
  });
  // 결제하기 토글 시 결제 금액 초기화
  useEffect(() => {
    if (showPayment) {
      // 1차 결제: 보증금 전액
      // 2차 결제 (saleAmount 없음): 0 (사용자가 판매 금액 입력 후 결제 금액 입력)
      // 3차+ 결제 (saleAmount 있음): 미수금
      const initialAmount =
        payDataItemListPaid.length === 0 ? totalAmount : getUnpaidAmount();

      paymentForm.reset({
        ...defaultExperienceRequestPayment,
        paidAmount: initialAmount > 0 ? initialAmount : undefined,
      });
    }
  }, [
    showPayment,
    effectiveItemSalePriceTotal,
    payDataItemListPaid.length,
    card.saleAmount,
  ]);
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
    requestPaymentCard,
    requestPaymentCash,
    requestPaymentCashTaxReceipt,
  } = useExperiencePaymentRequest(() => setShowPayment(false));
  const btnPayment = () => {
    const paymentCore = (isSkipSend: boolean) => {
      const isFirstPayment = payDataItemListPaid.length === 0;
      const is2ndPayment =
        payDataItemListPaid.length === 1 && !card.saleAt && !card.saleAmount;
      const hasMultiItems = (card.itemDataList?.length ?? 0) > 0;
      const hasUnsetSalePrice =
        hasMultiItems &&
        (draftItemPayAmounts.length !== card.itemDataList!.length ||
          draftItemPayAmounts.some((amt) => Number(amt) <= 0));

      let unpaidAmount;
      if (is2ndPayment) {
        unpaidAmount =
          effectiveItemSalePriceTotal - getTotalPaidAmount(payDataItemListPaid);
      } else {
        unpaidAmount = getUnpaidAmount();
      }
      const currentPaymentAmount = paymentForm.getValues('paidAmount') ?? 0;

      if (is2ndPayment) {
        if (hasMultiItems) {
          if (hasUnsetSalePrice) {
            handleModal({
              isOpen: true,
              contents: '아이템별 판매가를 먼저 입력해주세요.',
              type: 'alert',
            });
            return;
          }
          if (effectiveItemSalePriceTotal < totalAmount) {
            handleModal({
              isOpen: true,
              contents: '판매 금액은 보증금보다 커야 합니다.',
              type: 'alert',
            });
            return;
          }
          paymentForm.setValue('saleAmount', effectiveItemSalePriceTotal);
        } else {
          if ((paymentForm.getValues('saleAmount') ?? 0) <= 0) {
            handleModal({
              isOpen: true,
              contents: '판매 금액을 입력해주세요.',
              type: 'alert',
            });
            return;
          }
          if ((paymentForm.getValues('saleAmount') ?? 0) < totalAmount) {
            handleModal({
              isOpen: true,
              contents: '판매 금액은 보증금보다 커야 합니다.',
              type: 'alert',
            });
            return;
          }
        }
      }

      // 1차 결제 시 보증금 1회 완납 검증
      if (isFirstPayment && currentPaymentAmount < totalAmount) {
        handleModal({
          isOpen: true,
          contents: '보증금은 1회 완납만 가능합니다.',
          type: 'alert',
        });
        return;
      }

      // 공통 검증: 0원 이하 결제 방지 (1차 결제는 제외)
      if (!isFirstPayment && currentPaymentAmount <= 0) {
        handleModal({
          isOpen: true,
          contents: '결제 금액을 입력해주세요.',
          type: 'alert',
        });
        return;
      }

      // 공통 검증: 미수금 초과 방지
      if (currentPaymentAmount > unpaidAmount) {
        handleModal({
          isOpen: true,
          contents: (
            <>
              결제해야 할 금액보다 큰 결제 금액입니다.
              <br />
              (미수금: {Math.round(unpaidAmount).toLocaleString()}원)
            </>
          ),
          type: 'alert',
        });
        return;
      }

      // 공통 검증: 이미 전액 결제 완료 확인
      if (card.saleAmount && unpaidAmount <= 0) {
        handleModal({
          isOpen: true,
          contents: '이미 전액 결제가 완료되었습니다.',
          type: 'alert',
        });
        return;
      }

      // 1차(선수금)·2차 공통: 상품 taxType에 따라 영세/과세 금액 분할 (카드·현금 공통)
      const isNoTax = (t: string | undefined) => t === 'Z' || t === '2';
      const isTax = (t: string | undefined) => t === 'T' || t === '1';
      const experienceItemList =
        card.itemDataList && card.itemDataList.length > 0
          ? card.itemDataList.map((item, idx) => ({
              taxType: item.productDetailData?.taxType,
              payAmount:
                draftItemPayAmounts.length === card.itemDataList!.length
                  ? Number(draftItemPayAmounts[idx] ?? 0)
                  : Number(item.payAmount ?? 0),
            }))
          : [
              {
                taxType: card.productDetailData?.taxType,
                payAmount: Number(
                  paymentForm.getValues('saleAmount') ?? card.price ?? 0,
                ),
              },
            ];
      const totalNoTax = experienceItemList.reduce(
        (acc, cur) => acc + (isNoTax(cur.taxType) ? cur.payAmount : 0),
        0,
      );
      const totalTax = experienceItemList.reduce(
        (acc, cur) => acc + (isTax(cur.taxType) ? cur.payAmount : 0),
        0,
      );
      const total = totalNoTax + totalTax;
      const amountNoTax =
        total > 0 ? Math.round((currentPaymentAmount * totalNoTax) / total) : 0;
      const amountTax = currentPaymentAmount - amountNoTax;
      paymentForm.setValue('paidAmountNoTax', amountNoTax);
      paymentForm.setValue('paidAmountTax', amountTax);

      if (paymentForm.getValues('paymentType') == 1) {
        // 신용카드
        requestPaymentCard({
          ...paymentForm.getValues(),
          experienceId: card.experienceId,
          isSkipSend,
        });
      } else {
        // 현금
        handleModal({
          isOpen: true,
          contents: '현금영수증을 발급하시겠습니까?',
          type: 'warning',
          depth: 2,
          callback: () => {
            requestPaymentCashTaxReceipt({
              ...paymentForm.getValues(),
              experienceId: card.experienceId,
              isSkipSend,
            });
          },
          closeAction: () => {
            requestPaymentCash({
              ...paymentForm.getValues(),
              experienceId: card.experienceId,
              isSkipSend,
            });
          },
        });
      }
    };

    const putSalePricesThenPay = async (isSkipSend: boolean) => {
      const multiItemCount = card.itemDataList?.length ?? 0;
      const is2ndPay =
        payDataItemListPaid.length === 1 && !card.saleAt && !card.saleAmount;

      if (is2ndPay && multiItemCount > 0) {
        if (
          draftItemPayAmounts.length !== multiItemCount ||
          draftItemPayAmounts.some((a) => Number(a) <= 0)
        ) {
          handleModal({
            isOpen: true,
            contents: '아이템별 판매가를 먼저 입력해주세요.',
            type: 'alert',
          });
          return;
        }
        if (effectiveItemSalePriceTotal < totalAmount) {
          handleModal({
            isOpen: true,
            contents: '판매 금액은 보증금보다 커야 합니다.',
            type: 'alert',
          });
          return;
        }
        const draftMatchesServer =
          draftItemPayAmounts.length === multiItemCount &&
          draftItemPayAmounts.every(
            (amt, idx) =>
              Math.round(Number(amt)) ===
              Math.round(Number(card.itemDataList![idx].payAmount ?? 0)),
          );
        if (!draftMatchesServer) {
          setIsSavingSalePrices(true);
          try {
            const formData = buildExperienceFormData(
              buildExperienceWithDraftPrices(),
              {
                customerId: Number(customerId ?? 0),
                franchiseId: Number(
                  card.franchiseId ?? franchiseIdFromAtom ?? 0,
                ),
                managerId: Number(jwt?.userId ?? card.managerId ?? 0),
              },
            );
            const res = await putExperienceApi(formData);
            if (res.data?.code !== '0000') {
              handleModal({
                isOpen: true,
                type: 'alert',
                contents: res.data?.message ?? '판매가 저장에 실패했습니다.',
              });
              return;
            }
            await qc.invalidateQueries({ queryKey: ['getCustomerMiddleCard'] });
            await qc.invalidateQueries({ queryKey: ['getExperience'] });
            await qc.invalidateQueries({ queryKey: ['getCustomerCustomerId'] });
          } catch (err: any) {
            handleModal({
              isOpen: true,
              type: 'alert',
              contents:
                err?.data?.message ??
                err?.message ??
                '판매가 저장에 실패했습니다.',
            });
            return;
          } finally {
            setIsSavingSalePrices(false);
          }
        }
      } else if (is2ndPay && multiItemCount === 0) {
        const saleAmt = Number(paymentForm.getValues('saleAmount') ?? 0);
        if (saleAmt <= 0 || saleAmt < totalAmount) {
          paymentCore(isSkipSend);
          return;
        }
        const base = mapToExperienceType(card);
        if (base.itemDataList?.length === 1) {
          setIsSavingSalePrices(true);
          try {
            const merged: ExperienceType = {
              ...base,
              itemDataList: [
                {
                  ...base.itemDataList[0],
                  payAmount: String(Math.max(0, Math.round(saleAmt))),
                },
              ],
            };
            const formData = buildExperienceFormData(merged, {
              customerId: Number(customerId ?? 0),
              franchiseId: Number(card.franchiseId ?? franchiseIdFromAtom ?? 0),
              managerId: Number(jwt?.userId ?? card.managerId ?? 0),
            });
            const res = await putExperienceApi(formData);
            if (res.data?.code !== '0000') {
              handleModal({
                isOpen: true,
                type: 'alert',
                contents: res.data?.message ?? '판매가 저장에 실패했습니다.',
              });
              return;
            }
            await qc.invalidateQueries({ queryKey: ['getCustomerMiddleCard'] });
            await qc.invalidateQueries({ queryKey: ['getExperience'] });
            await qc.invalidateQueries({ queryKey: ['getCustomerCustomerId'] });
          } catch (err: any) {
            handleModal({
              isOpen: true,
              type: 'alert',
              contents:
                err?.data?.message ??
                err?.message ??
                '판매가 저장에 실패했습니다.',
            });
            return;
          } finally {
            setIsSavingSalePrices(false);
          }
        }
      }
      paymentCore(isSkipSend);
    };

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
          void putSalePricesThenPay(true);
        },
      });
    } else {
      void putSalePricesThenPay(false);
    }
  };

  // 결제 현황 요약 통계 (탭별 total/completed/unpaid)
  function PaymentStatsView({
    stats,
  }: {
    stats: {
      totalAmount: number;
      completedAmount: number;
      unpaidAmount: number;
    };
  }) {
    return (
      <div className="stats_outer important-14px">
        <div className="stats_box black">
          <div className="title">총 결제 금액</div>
          <div className="stat">
            <DisplayNumber value={stats.totalAmount} suffix={'원'} />
          </div>
        </div>
        <div className="stats_box blue">
          <div className="title">결제 완료 금액</div>
          <div className="stat">
            <DisplayNumber value={stats.completedAmount} suffix={'원'} />
          </div>
        </div>
        <div className="stats_box red">
          <div className="title">미수금</div>
          <div className="stat">
            <DisplayNumber
              value={card?.canceledAt ? 0 : stats.unpaidAmount}
              suffix={'원'}
            />
          </div>
        </div>
      </div>
    );
  }

  const renderExperiencePaymentSection = () => {
    const paymentType = paymentForm.watch('paymentType');
    const paymentFormTd = (
      <td>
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
          <div className="mt-15px flex-center-between">
            <div className="d-flex align-items-center">
              <InputNumberUc
                className="w-250px text-end"
                control={paymentForm.control}
                name={'paidAmount'}
                disabled={!card.paidAt}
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
              type="button"
              className="btn btn-primary color-3 w-70px btn_md ms-10px ft-16px"
              onClick={() => btnPayment()}
              disabled={isSavingSalePrices}
            >
              결제
            </button>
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
            {payDataItemListPaid.length === 0 ? (
              <tr>
                <th>선수금 결제 금액</th>
                {paymentFormTd}
              </tr>
            ) : (
              // 결제가 있을 때: 선수금 결제 내역 + 판매 금액 + 다음 결제 입력
              <>
                {/* 선수금 결제 금액만 표시 (판매 결제 내역은 위쪽 테이블에 표시됨) */}
                <tr>
                  <th>선수금 결제 금액</th>
                  <td>
                    <div className="flex-center-between mt-12px mb-7px">
                      <div className="d-flex align-items-center">
                        <InputNumberC
                          className="w-250px"
                          value={payDataItemListPaid[0]?.payAmount ?? 0}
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
                          {dayjs(payDataItemListPaid[0]?.payDate).isValid()
                            ? dayjs(payDataItemListPaid[0]?.payDate).format(
                                'YYYY-MM-DD',
                              )
                            : ''}
                        </span>
                      </div>
                    </div>
                  </td>
                </tr>
                {/* 판매 금액: 첫 판매 결제(선수금 직후, sale_amount 저장 전)에만 입력 */}
                {payDataItemListPaid.length === 1 && !card.saleAmount && (
                  <>
                    {card.itemDataList && card.itemDataList.length > 0 ? (
                      <>
                        {card.itemDataList.map((item, idx) => {
                          const labelParts = [item.side, item.productName]
                            .filter(Boolean)
                            .join(' · ');
                          return (
                            <tr
                              key={`${item.experienceDetailId ?? idx}-${item.inventoryId}`}
                            >
                              <th>
                                판매가 ({labelParts || `품목 ${idx + 1}`})
                              </th>
                              <td>
                                <div className="mt-12px mb-7px d-flex align-items-center">
                                  <InputNumberC
                                    className="w-250px text-end"
                                    value={draftItemPayAmounts[idx] ?? 0}
                                    onChange={(v) => {
                                      const next = [...draftItemPayAmounts];
                                      next[idx] = v;
                                      setDraftItemPayAmounts(next);
                                    }}
                                  />
                                  <span className="ms-6px">원</span>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                        <tr>
                          <th>판매 금액(총합)</th>
                          <td>
                            <div className="mt-12px mb-7px">
                              <div className="w-250px text-end">
                                <DisplayNumber
                                  value={effectiveItemSalePriceTotal}
                                  suffix={'원'}
                                />
                              </div>
                            </div>
                          </td>
                        </tr>
                      </>
                    ) : (
                      <tr>
                        <th>판매 금액</th>
                        <td>
                          <div className="mt-12px mb-7px">
                            <div className="d-flex align-items-center">
                              <InputNumberUc
                                className="w-250px text-end"
                                control={paymentForm.control}
                                name={'saleAmount'}
                              />
                              <span className="ms-6px">원</span>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                )}
                {/* 다음 결제 입력 - 판매 미완료이거나 미수금이 남아있을 때만 표시 */}
                {(!card.saleAt || getUnpaidAmount() > 0) && (
                  <tr>
                    <th>판매 결제 {payDataItemListPaid.length}차</th>
                    {paymentFormTd}
                  </tr>
                )}
              </>
            )}
          </tbody>
        </table>
      </div>
    );
  };
  // 결제 취소(개별 건)
  const { cancelPaymentCard, cancelPaymentCash } = useExperiencePaymentCancel();
  const btnPaymentCancel = (item: ExperiencePayItemType) => {
    const cancelIndex = payDataItemListPaid?.findIndex(
      (p) => p.salesPurchaseHistoryId === item.salesPurchaseHistoryId,
    );

    if (cancelIndex < payDataItemListPaid?.length - 1) {
      handleModal({
        isOpen: true,
        type: 'warning',
        contents: '판매된 결제를 취소해주세요.',
      });
      return;
    }

    handleModal({
      isOpen: true,
      contents: '결제 취소하시겠습니까?',
      type: 'warning',
      callback: () => {
        if (item.paymentType == '1') {
          // 신용카드
          cancelPaymentCard({
            salesPurchaseHistoryId: item.salesPurchaseHistoryId as number,
            paymentType: item.paymentType as string,
            experienceId: card.experienceId,
            requestPaymentReceiveData: {
              statusCode: '',
              uniqueTransactionId: item.payUniqueNo as string,
              installmentMonth: item.payInstallmentMonth as string,
              totalAmount: item.payAmount as unknown as string,
              approvalNumber: item.payApprovalNo as string,
              approvalDateTime: item.payDate as string,
            },
          });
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
  // payDataItemListPaid가 바뀌면 결제폼 초기화
  useEffect(() => {
    // 1차 결제: 보증금 전액
    // 2차 결제 (saleAmount 없음): 0 (사용자가 판매 금액 입력 후 결제 금액 입력)
    // 3차+ 결제 (saleAmount 있음): 미수금
    const initialAmount =
      payDataItemListPaid.length === 0
        ? totalAmount
        : card.saleAmount
          ? getUnpaidAmount()
          : 0;

    paymentForm.reset({
      ...defaultExperienceRequestPayment,
      paidAmount: initialAmount > 0 ? initialAmount : undefined,
    });
  }, [payDataItemListPaid?.length]);

  function SaleButton() {
    if (!canStartExperienceSalePayment(card, payDataItemListPaid.length)) {
      return null;
    }

    return (
      <button
        className="btn btn-primary color-3 w-105px btn_xs ms-5px"
        onClick={togglePayment}
      >
        {!showPayment ? '결제하기' : '결제닫기'}
      </button>
    );
  }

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

  const saleTabPaymentLabel = (row: ClassifiedExperiencePaymentRow) => {
    if (row.item.payStatus) {
      return '결제 취소';
    }
    const saleTotal = card.saleAmount ?? paymentStats.totalAmount;
    if (saleTotal > 0 && Number(row.item.payAmount ?? 0) === saleTotal) {
      return '전액결제';
    }
    return `분할결제 (${row.activeIndex}차)`;
  };

  function ExperienceCancelButton() {
    if (card?.canceledAt || card?.retrieveAt) {
      return null;
    }
    return (
      <button
        className="btn btn-light color-4 w-75p btn_xs ms-5px"
        onClick={() => btnDelete?.(mapToExperienceType(card))}
      >
        T 취소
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
                        (text += `-${productDetailData.battery}`);

                      return text;
                    })()}
                  </div>
                </div>
              </div>
              <div className="resv_date important-14px">
                {isSaleTab ? (
                  <>
                    <span>판매일시</span>{' '}
                    {card?.saleAt && dayjs(card.saleAt).isValid()
                      ? dayjs(card.saleAt).format('YYYY-MM-DD HH:mm:ss')
                      : '-'}
                  </>
                ) : (
                  dayjs(card?.receiptAt).format('YYYY-MM-DD')
                )}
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
                    const rows: ClassifiedExperiencePaymentRow[] =
                      cardInnerTab === 'experience'
                        ? depositPaymentRows
                        : classifiedPaymentRows;
                    const stats =
                      cardInnerTab === 'experience'
                        ? depositPaymentStats
                        : {
                            totalAmount:
                              card.saleAmount ?? paymentStats.totalAmount,
                            completedAmount: paymentStats.completedAmount,
                            unpaidAmount: paymentStats.unpaidAmount,
                          };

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
                            {rows.length === 0 ? (
                              <EmptyTr />
                            ) : (
                              rows.map((row) => {
                                const { item, label } = row;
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
                                          : !card?.canceledAt && (
                                              <button
                                                className="btn btn-danger btn_sm"
                                                onClick={() =>
                                                  btnPaymentCancel(item)
                                                }
                                                disabled={!!card?.retrieveAt}
                                              >
                                                결제 취소
                                              </button>
                                            )}
                                    </td>
                                  </tr>
                                );
                              })
                            )}
                          </tbody>
                        </table>
                        <div className="stats_title"></div>
                        <PaymentStatsView stats={stats} />
                      </>
                    );
                  })()}
                </div>
              </>
            )}

            <div className="resv_footer">
              <div className="info important-13px">
                {card?.managerName ?? ''}({card?.franchiseName ?? ''})
                <span>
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
                {isSaleTab && <SaleButton />}
                <ModifyButton />
              </div>
            </div>
            {showPayment && renderExperiencePaymentSection()}
          </div>
        </div>
      </div>
    </div>
  );
}
