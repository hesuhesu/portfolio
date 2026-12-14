import { useState } from 'react';
import { QueryClient } from '@tanstack/react-query';
import {
  ExperienceResSchemaType,
  ExperienceType,
} from '../../../../../../../experience/interface';
import { buildExperienceFormData } from '../../../../../../../experience/experienceFormData';
import { putExperienceApi } from '../../../../../../../../api/experience';

type ModalHandler = (...args: any[]) => void;

type SaveSecondPaymentSalePriceParams = {
  card: ExperienceResSchemaType;
  isSecondPayment: boolean;
  draftItemPayAmounts: number[];
  effectiveItemSalePriceTotal: number;
  totalAmount: number;
  saleAmountInput: number;
  customerId: number;
  franchiseId: number;
  managerId: number;
  mapToExperienceType: (card: ExperienceResSchemaType) => ExperienceType;
  buildExperienceWithDraftPrices: () => ExperienceType;
};

/** 2차 결제 직전 판매가 저장을 담당한다. */
export default function useExperienceSalePricePersistence(
  qc: QueryClient,
  handleModal: ModalHandler,
) {
  const [isSavingSalePrices, setIsSavingSalePrices] = useState(false);

  const invalidateExperienceQueries = async () => {
    await qc.invalidateQueries({ queryKey: ['getCustomerMiddleCard'] });
    await qc.invalidateQueries({ queryKey: ['getExperience'] });
    await qc.invalidateQueries({ queryKey: ['getCustomerCustomerId'] });
  };

  const persistWithFormData = async (
    experience: ExperienceType,
    customerId: number,
    franchiseId: number,
    managerId: number,
  ) => {
    setIsSavingSalePrices(true);
    try {
      const formData = buildExperienceFormData(experience, {
        customerId,
        franchiseId,
        managerId,
      });
      const res = await putExperienceApi(formData);
      if (res.data?.code !== '0000') {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: res.data?.message ?? '판매가 저장에 실패했습니다.',
        });
        return false;
      }
      await invalidateExperienceQueries();
      return true;
    } catch (err: any) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents:
          err?.data?.message ?? err?.message ?? '판매가 저장에 실패했습니다.',
      });
      return false;
    } finally {
      setIsSavingSalePrices(false);
    }
  };

  const saveSecondPaymentSalePrice = async ({
    card,
    isSecondPayment,
    draftItemPayAmounts,
    effectiveItemSalePriceTotal,
    totalAmount,
    saleAmountInput,
    customerId,
    franchiseId,
    managerId,
    mapToExperienceType,
    buildExperienceWithDraftPrices,
  }: SaveSecondPaymentSalePriceParams): Promise<boolean> => {
    const multiItemCount = card.itemDataList?.length ?? 0;

    if (!isSecondPayment) {
      return true;
    }

    if (multiItemCount > 0) {
      if (
        draftItemPayAmounts.length !== multiItemCount ||
        draftItemPayAmounts.some((a) => Number(a) <= 0)
      ) {
        handleModal({
          isOpen: true,
          contents: '아이템별 판매가를 먼저 입력해주세요.',
          type: 'alert',
          depth: 2,
        });
        return false;
      }

      if (effectiveItemSalePriceTotal < totalAmount) {
        handleModal({
          isOpen: true,
          contents: '판매 금액은 보증금보다 커야 합니다.',
          type: 'alert',
          depth: 2,
        });
        return false;
      }

      const draftMatchesServer =
        draftItemPayAmounts.length === multiItemCount &&
        draftItemPayAmounts.every(
          (amt, idx) =>
            Math.round(Number(amt)) ===
            Math.round(Number(card.itemDataList![idx].payAmount ?? 0)),
        );
      if (draftMatchesServer) {
        return true;
      }

      return persistWithFormData(
        buildExperienceWithDraftPrices(),
        customerId,
        franchiseId,
        managerId,
      );
    }

    if (saleAmountInput <= 0 || saleAmountInput < totalAmount) {
      return true;
    }

    const base = mapToExperienceType(card);
    if (base.itemDataList?.length !== 1) {
      return true;
    }

    const merged: ExperienceType = {
      ...base,
      itemDataList: [
        {
          ...base.itemDataList[0],
          payAmount: String(Math.max(0, Math.round(saleAmountInput))),
        },
      ],
    };
    return persistWithFormData(merged, customerId, franchiseId, managerId);
  };

  return {
    isSavingSalePrices,
    saveSecondPaymentSalePrice,
  };
}
