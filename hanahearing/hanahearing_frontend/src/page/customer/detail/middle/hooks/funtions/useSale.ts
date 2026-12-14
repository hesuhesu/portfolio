import { UseFormReturn } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import { useAtomValue } from 'jotai/index';
import { useQueryClient } from '@tanstack/react-query';
import { franchiseIdAtom, jwtInfo } from '../../../../../../common/state';
import { SaleType } from '../../../../../sales/interface';
import usePostCustomerMiddleSale from '../usePostCustomerMiddleSale';
import usePutCustomerMiddleSale from '../usePutCustomerMiddleSale';
import usePostServiceJourneyRestartFromStep from '../serviceJourney/usePostServiceJourneyRestartFromStep';
import type { ServiceJourneyGetRes } from '../serviceJourney/useGetServiceJourney';
import {
  saleProductFingerprint,
  shouldOfferJourneyRestartFromStep8,
} from '../../features/serviceJourney/logic/saleProductFingerprint';
import { useModal } from '../../../../../../common/hooks/useModal';
import dayjs from 'dayjs';

export default function useSale(
  saleEditDataForm: UseFormReturn<SaleType>,
  onClickBtn: (i: string) => any,
) {
  const { id: customerId } = useParams();
  const franchiseId = useAtomValue(franchiseIdAtom) ?? 0;
  const jwt = useAtomValue(jwtInfo);
  const userId = jwt?.userId;
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { mutate: mutateRestartFromStep8 } =
    usePostServiceJourneyRestartFromStep();

  // 판매 수정 폼 표시 (itemDataList에 hideSide 보정 - 재고 선택 시와 동일하게)
  const btnSaleModify = (card: SaleType) => {
    onClickBtn('3');

    const normalizedCard: SaleType = {
      ...card,
      itemDataList: (card.itemDataList ?? []).map((item) => ({
        ...item,
        hideSide: item.hideSide ?? item.side ?? '',
      })),
    };
    saleEditDataForm.reset(normalizedCard);
  };

  const offerRestartIfNeeded = (productListChanged: boolean) => {
    if (!productListChanged) {
      return;
    }
    const cached = qc.getQueryData([
      'serviceJourney',
      Number(customerId) ?? 0,
    ]) as { data?: { result?: ServiceJourneyGetRes } } | undefined;
    const journey = cached?.data?.result?.journey ?? null;
    if (!shouldOfferJourneyRestartFromStep8(journey)) {
      return;
    }
    // 저장 확인(confirm) closeAction 안에서 바로 열면, CustomModal.close()의
    // resetModal(depth)이 같은 슬롯을 비워 경고가 사라진다.
    // close() finally 이후 턴에서 열어야 "저장됐습니다" 닫힌 뒤 경고가 남는다.
    setTimeout(() => {
      handleModal({
        isOpen: true,
        type: 'warning',
        contents:
          '제품 목록이 변경되었습니다. 여정 UI를 스텝 8(착용)부터 재시작하시겠습니까?',
        // 예(확인)만 재시작 API. 아니요/닫기는 close()만 타고 API 없음.
        callback: () => {
          mutateRestartFromStep8({ fromStepNo: 8 });
        },
      });
    }, 0);
  };

  // 판매 등록/수정
  const { mutate: mutatePostCustomerMiddleSale } = usePostCustomerMiddleSale({
    onAfterSuccessNavigate: () => {
      offerRestartIfNeeded(true);
    },
  });
  const { mutate: mutatePutCustomerMiddleSale } = usePutCustomerMiddleSale({
    onAfterSuccessNavigate: (productListChanged) => {
      offerRestartIfNeeded(productListChanged);
    },
  });

  const btnSaleSave = () => {
    if (!saleEditDataForm.getValues('basicData.saleId')) {
      // 등록 — 신규 제품 구성으로 간주
      mutatePostCustomerMiddleSale({
        ...saleEditDataForm.getValues(),
        basicData: {
          ...saleEditDataForm.getValues('basicData'),
          saleDate: dayjs(
            saleEditDataForm.getValues('basicData.saleDate'),
          ).format('YYYY-MM-DDTHH:mm:ss'),
          customerId: Number(customerId ?? 0),
          managerId: Number(userId ?? 0),
          franchiseId: franchiseId ?? 0,
        } as any,
      });
    } else {
      // 수정 — 폼 default(진입 시점) vs 현재 제품 구성 비교
      const before = saleProductFingerprint(
        saleEditDataForm.formState.defaultValues as SaleType,
      );
      const after = saleProductFingerprint(saleEditDataForm.getValues());
      const productListChanged = before !== after;
      mutatePutCustomerMiddleSale({
        ...saleEditDataForm.getValues(),
        basicData: {
          ...(saleEditDataForm.getValues('basicData') as any),
          saleDate: dayjs(
            saleEditDataForm.getValues('basicData.saleDate'),
          ).format('YYYY-MM-DD HH:mm:ss'),
        },
        __productListChanged: productListChanged,
      });
    }
  };

  // 판매 등록/수정 폼 취소
  const btnSaleCancel = () => {
    onClickBtn('0');
  };

  return { btnSaleModify, btnSaleSave, btnSaleCancel };
}
