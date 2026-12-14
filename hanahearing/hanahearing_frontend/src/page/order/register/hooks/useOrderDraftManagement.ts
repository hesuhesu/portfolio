import { useEffect, useState, useRef } from 'react';
import { useModal } from '../../../../common/hooks/useModal';
import { OrdersItemReq, PostOrdersApiForm1 } from '../../interface/register';
import {
  hasOrderDraft,
  getOrderDraft,
  clearOrderDraft,
  saveOrderDraft,
} from '../../utils/orderDraftStorage';
import { jwtInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';

export const useOrderDraftManagement = (
  selectfranchiseId: number,
  getFranchiseUserIdFranchise: any,
  setBasicInfo: React.Dispatch<React.SetStateAction<PostOrdersApiForm1>>,
  setOrderList: React.Dispatch<React.SetStateAction<OrdersItemReq[]>>,
  /** true인 경우에만 페이지 진입 시 임시저장 불러오기 모달 표시 (Register 페이지에서만 true) */
  enableRestore?: boolean,
) => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();
  const [draftChecked, setDraftChecked] = useState(false);
  const lastCheckedFranchiseIdRef = useRef<number | null>(null);
  const shouldRestore = enableRestore === true;
  const franchiseId =
    (selectfranchiseId || getFranchiseUserIdFranchise?.[0]?.franchiseId) ?? 0;

  // franchiseId가 바뀌면 해당 가맹점 draft를 다시 확인해야 하므로 체크 플래그 초기화
  useEffect(() => {
    if (lastCheckedFranchiseIdRef.current !== franchiseId) {
      lastCheckedFranchiseIdRef.current = franchiseId;
      setDraftChecked(false);
    }
  }, [franchiseId]);

  // 페이지 진입 시 임시저장 있으면 불러오기 여부 모달 (enableRestore일 때만, 비동기 + 취소 플래그)
  // franchiseId는 0이어도 동작 (스토리지 키 0 = 기본 draft)
  useEffect(() => {
    if (!shouldRestore || !jwt) return;
    if (draftChecked) return;

    let cancelled = false;

    (async () => {
      try {
        const has = await hasOrderDraft(franchiseId);
        if (cancelled) return;
        if (!has) {
          setDraftChecked(true);
          return;
        }

        const draftData = await getOrderDraft(franchiseId);
        if (cancelled) return;
        if (!draftData) {
          setDraftChecked(true);
          return;
        }

        const savedDate = new Date(draftData.savedAt).toLocaleString('ko-KR');
        handleModal({
          isOpen: true,
          title: '임시저장된 주문',
          contents: `${savedDate}에 저장된 주문 내용이 있습니다. 불러오시겠습니까?`,
          type: 'warning',
          callback: () => {
            setBasicInfo({
              ...draftData.basicInfo,
              franchiseId:
                (selectfranchiseId ||
                  getFranchiseUserIdFranchise?.[0]?.franchiseId) ??
                draftData.basicInfo.franchiseId,
              handlerName: String(jwt?.name),
            });
            setOrderList(draftData.orderList);
            // 임시저장 모달이 닫힌 뒤에만 선결제 알림 등 후속 모달이 뜨도록
            setDraftChecked(true);
          },
          closeAction: async () => {
            try {
              await clearOrderDraft(franchiseId);
            } catch (err) {
              console.error('Failed to clear order draft:', err);
            } finally {
              setDraftChecked(true);
            }
          },
        });
      } catch (err) {
        console.error('Failed to check/load order draft:', err);
        if (!cancelled) {
          setDraftChecked(true);
          handleModal({
            isOpen: true,
            title: '알림',
            contents: '임시저장을 불러오지 못했습니다.',
            type: 'error',
          });
          clearOrderDraft(franchiseId).catch(() => {});
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [
    shouldRestore,
    jwt,
    franchiseId,
    draftChecked,
    handleModal,
    setBasicInfo,
    setOrderList,
    selectfranchiseId,
    getFranchiseUserIdFranchise,
  ]);

  const handleTempSave = (
    basicInfo: PostOrdersApiForm1,
    orderList: OrdersItemReq[],
  ) => {
    if (orderList?.length === 0) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '저장할 주문 항목이 없습니다.',
        type: 'alert',
      });
      return;
    }

    const franchiseIdToSave =
      basicInfo?.franchiseId ?? selectfranchiseId ?? franchiseId ?? 0;

    saveOrderDraft(basicInfo, orderList, franchiseIdToSave)
      .then(() => {
        handleModal({
          isOpen: true,
          title: '알림',
          contents: '주문 내용이 임시 저장되었습니다.',
          type: 'confirm',
        });
      })
      .catch((err) => {
        console.error('Failed to save order draft:', err);
        handleModal({
          isOpen: true,
          title: '오류',
          contents: '임시저장에 실패했습니다.',
          type: 'error',
        });
      });
  };

  return {
    draftChecked,
    handleTempSave,
  };
};
