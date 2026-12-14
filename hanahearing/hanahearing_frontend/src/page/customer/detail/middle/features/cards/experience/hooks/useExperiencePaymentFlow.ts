import { UseFormReturn } from 'react-hook-form';
import { QueryClient } from '@tanstack/react-query';
import { Dispatch, SetStateAction } from 'react';
import {
  ExperienceRequestPaymentType,
  ExperienceResSchemaType,
  ExperienceType,
} from '../../../../../../../experience/interface';
import useExperiencePaymentRequest from '../../../../hooks/payment/experience/useExperiencePaymentRequest';
import {
  getTotalPaidAmount,
  getUnpaidAmount,
  isFirstPaymentStage,
  isSecondPaymentStage,
  splitPaidAmountByTaxType,
} from '../logic/paymentCalculations';
import useExperienceSalePricePersistence from './useExperienceSalePricePersistence';

type ModalHandler = (...args: any[]) => void;

type Params = {
  card: ExperienceResSchemaType;
  paymentForm: UseFormReturn<ExperienceRequestPaymentType>;
  payDataItemListPaid: any[];
  draftItemPayAmounts: number[];
  effectiveItemSalePriceTotal: number;
  totalAmount: number;
  customerId: number;
  franchiseId: number;
  managerId: number;
  hasPhoneNumber: boolean;
  handleModal: ModalHandler;
  setShowPayment: Dispatch<SetStateAction<boolean>>;
  qc: QueryClient;
  mapToExperienceType: (card: ExperienceResSchemaType) => ExperienceType;
  buildExperienceWithDraftPrices: () => ExperienceType;
};

/** 결제 검증/판매가 저장/결제 API 호출 순서를 조율한다. */
export default function useExperiencePaymentFlow({
  card,
  paymentForm,
  payDataItemListPaid,
  draftItemPayAmounts,
  effectiveItemSalePriceTotal,
  totalAmount,
  customerId,
  franchiseId,
  managerId,
  hasPhoneNumber,
  handleModal,
  setShowPayment,
  qc,
  mapToExperienceType,
  buildExperienceWithDraftPrices,
}: Params) {
  const {
    requestPaymentCard,
    requestPaymentCash,
    requestPaymentCashTaxReceipt,
  } = useExperiencePaymentRequest(() => setShowPayment(false));
  const { isSavingSalePrices, saveSecondPaymentSalePrice } =
    useExperienceSalePricePersistence(qc, handleModal);

  const getCurrentUnpaidAmount = () =>
    getUnpaidAmount({
      payDataItemListPaid,
      effectiveItemSalePriceTotal,
      saleAmount: card.saleAmount,
      saleAt: card.saleAt,
      totalAmount,
    });

  const buildTaxTargets = () => {
    if (card.itemDataList && card.itemDataList.length > 0) {
      return card.itemDataList.map((item, idx) => ({
        taxType: item.productDetailData?.taxType,
        payAmount:
          draftItemPayAmounts.length === card.itemDataList!.length
            ? Number(draftItemPayAmounts[idx] ?? 0)
            : Number(item.payAmount ?? 0),
      }));
    }

    return [
      {
        taxType: card.productDetailData?.taxType,
        payAmount: Number(
          paymentForm.getValues('saleAmount') ?? card.price ?? 0,
        ),
      },
    ];
  };

  const executePaymentCore = (isSkipSend: boolean): boolean => {
    const firstPayment = isFirstPaymentStage(payDataItemListPaid);
    const secondPayment = isSecondPaymentStage(
      payDataItemListPaid,
      card.saleAt,
      card.saleAmount,
    );
    const hasMultiItems = (card.itemDataList?.length ?? 0) > 0;
    const hasUnsetSalePrice =
      hasMultiItems &&
      (draftItemPayAmounts.length !== card.itemDataList!.length ||
        draftItemPayAmounts.some((amt) => Number(amt) <= 0));

    const totalPaid = getTotalPaidAmount(payDataItemListPaid);
    const unpaidAmount = secondPayment
      ? effectiveItemSalePriceTotal - totalPaid
      : getCurrentUnpaidAmount();
    const currentPaymentAmount = paymentForm.getValues('paidAmount') ?? 0;

    if (secondPayment) {
      if (hasMultiItems) {
        if (hasUnsetSalePrice) {
          handleModal({
            isOpen: true,
            contents: '아이템별 판매가를 먼저 입력해주세요.',
            type: 'alert',
          });
          return false;
        }
        if (effectiveItemSalePriceTotal < totalAmount) {
          handleModal({
            isOpen: true,
            contents: '판매 금액은 보증금보다 커야 합니다.',
            type: 'alert',
          });
          return false;
        }
        paymentForm.setValue('saleAmount', effectiveItemSalePriceTotal);
      } else {
        if ((paymentForm.getValues('saleAmount') ?? 0) <= 0) {
          handleModal({
            isOpen: true,
            contents: '판매 금액을 입력해주세요.',
            type: 'alert',
          });
          return false;
        }
        if ((paymentForm.getValues('saleAmount') ?? 0) < totalAmount) {
          handleModal({
            isOpen: true,
            contents: '판매 금액은 보증금보다 커야 합니다.',
            type: 'alert',
          });
          return false;
        }
      }
    }

    if (firstPayment && currentPaymentAmount < totalAmount) {
      handleModal({
        isOpen: true,
        contents: '보증금은 1회 완납만 가능합니다.',
        type: 'alert',
      });
      return false;
    }

    if (!firstPayment && currentPaymentAmount <= 0 && unpaidAmount > 0) {
      handleModal({
        isOpen: true,
        contents: '결제 금액을 입력해주세요.',
        type: 'alert',
      });
      return false;
    }

    if (currentPaymentAmount > unpaidAmount) {
      handleModal({
        isOpen: true,
        contents: `결제해야 할 금액보다 큰 결제 금액입니다.\n(미수금: ${Math.round(
          unpaidAmount,
        ).toLocaleString()}원)`,
        type: 'alert',
      });
      return false;
    }

    if (card.saleAmount && unpaidAmount <= 0) {
      handleModal({
        isOpen: true,
        contents: '이미 전액 결제가 완료되었습니다.',
        type: 'alert',
      });
      return false;
    }

    const paidNoTax = payDataItemListPaid.reduce(
      (sum, p) => sum + (p.paidAmountNoTax ?? 0),
      0,
    );
    const paidTax = payDataItemListPaid.reduce(
      (sum, p) => sum + (p.paidAmountTax ?? 0),
      0,
    );

    const split = splitPaidAmountByTaxType(
      currentPaymentAmount,
      buildTaxTargets(),
      paidNoTax,
      paidTax,
    );
    paymentForm.setValue('paidAmountNoTax', split.paidAmountNoTax);
    paymentForm.setValue('paidAmountTax', split.paidAmountTax);

    if (paymentForm.getValues('paymentType') == 1) {
      requestPaymentCard({
        ...paymentForm.getValues(),
        experienceId: card.experienceId,
        isSkipSend,
      });
    } else {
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

    return true;
  };

  const proceedPayment = async (isSkipSend: boolean) => {
    const saved = await saveSecondPaymentSalePrice({
      card,
      isSecondPayment: isSecondPaymentStage(
        payDataItemListPaid,
        card.saleAt,
        card.saleAmount,
      ),
      draftItemPayAmounts,
      effectiveItemSalePriceTotal,
      totalAmount,
      saleAmountInput: Number(paymentForm.getValues('saleAmount') ?? 0),
      customerId,
      franchiseId,
      managerId,
      mapToExperienceType,
      buildExperienceWithDraftPrices,
    });

    if (!saved) {
      return;
    }

    executePaymentCore(isSkipSend);
  };

  const submitPayment = () => {
    if (!hasPhoneNumber) {
      handleModal({
        isOpen: true,
        contents:
          '등록된 연락처가 없어 예약 문자가 발송되지 않습니다. 진행하시겠습니까?',
        type: 'warning',
        callback: () => {
          void proceedPayment(true);
        },
      });
      return;
    }

    void proceedPayment(false);
  };

  return {
    isSavingSalePrices,
    submitPayment,
    getCurrentUnpaidAmount,
  };
}
