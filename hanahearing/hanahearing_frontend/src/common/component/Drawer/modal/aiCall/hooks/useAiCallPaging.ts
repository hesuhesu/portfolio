import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import type {
  CustomerMiddleCardOwnedHearingAidInfoType,
  CustomerMiddleConsultationType,
  CustomerMiddleReserveType,
} from '../../../../../../page/customer/detail/middle/interface';
import type { GetSmsCustomerListFranchiseIdFormItem } from '../../../../../../page/sms/interface';
import type { AICallPageDraftState, AICallPageItem } from '../interface';
import {
  applySelectedCustomerToState,
  buildDraftState,
} from '../utils/draftState';
import { ensureHearingAidIds } from '../utils/hearingAid';
import { buildPageItems } from '../utils/pageItems';
import { usePendingDetailQuery } from './usePendingDetailQuery';
import { usePendingListQuery } from './usePendingListQuery';

/** CARP 네 칸이 HTML/공백 기준으로 모두 비었는지(스테일 draft 병합 판별). */
const carpFieldsVisuallyEmpty = (
  cd: CustomerMiddleConsultationType | undefined,
): boolean => {
  if (!cd) {
    return true;
  }
  const strip = (s: string | null | undefined) =>
    String(s ?? '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\u00a0/g, ' ')
      .trim();
  return (
    !strip(cd.complain) &&
    !strip(cd.action) &&
    !strip(cd.record) &&
    !strip(cd.plan)
  );
};

type FranchiseContext = {
  franchiseId: number;
  franchiseName: string;
  managerId: number;
  managerName: string;
};

/** pending 목록·상세·페이지 인덱스·드래프트 맵을 묶어 관리한다. */
export const useAiCallPaging = (ctx: FranchiseContext) => {
  const { franchiseId, franchiseName, managerId, managerName } = ctx;

  const pendingListQuery = usePendingListQuery({ franchiseId });

  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [pageItems, setPageItems] = useState<AICallPageItem[]>([]);
  const [draftByPageKey, setDraftByPageKey] = useState<
    Record<string, AICallPageDraftState>
  >({});
  /** refetch 후 CARP가 늦게 채워졌을 때 AiCallConsultationCarpReportSection reset을 한 번 더 트리거 */
  const [carpHydrationEpoch, setCarpHydrationEpoch] = useState(0);
  const draftPageKeyRef = useRef<string | null>(null);

  const currentPage = pageItems[currentPageIndex] ?? null;

  const currentDetailQuery = usePendingDetailQuery(currentPage?.requestId);

  // 헤더 가맹점 변경 시 페이지·드래프트를 초기화한다.
  useLayoutEffect(() => {
    draftPageKeyRef.current = null;
    setCurrentPageIndex(0);
    setPageItems([]);
    setDraftByPageKey({});
    setCarpHydrationEpoch(0);
  }, [franchiseId]);

  // 페인트 전에 목록을 맞춰 빈 목록 문구가 한 프레임이라도 뜨지 않게 한다.
  useLayoutEffect(() => {
    if (!pendingListQuery.data) {
      return;
    }
    const items = buildPageItems(pendingListQuery.data);
    setPageItems(items);
    setCurrentPageIndex((prev) =>
      items.length === 0 ? 0 : Math.min(prev, items.length - 1),
    );
  }, [pendingListQuery.data]);

  // useLayoutEffect: 자식 CARP 폼 effect보다 먼저 draft를 맞춰 스테일 state로 reset 되지 않게 한다.
  useLayoutEffect(() => {
    if (!currentPage || !currentDetailQuery.data) {
      return;
    }
    if (draftPageKeyRef.current !== currentPage.key) {
      draftPageKeyRef.current = currentPage.key;
      setCarpHydrationEpoch(0);
    }
    let bumpHydration = false;
    setDraftByPageKey((prev) => {
      const key = currentPage.key;
      const built = buildDraftState(
        currentDetailQuery.data,
        franchiseId,
        franchiseName,
        managerId,
        managerName,
      );
      if (!prev[key]) {
        return { ...prev, [key]: built };
      }
      const existing = prev[key];
      if (
        carpFieldsVisuallyEmpty(existing.consultationDraft) &&
        !carpFieldsVisuallyEmpty(built.consultationDraft)
      ) {
        bumpHydration = true;
        return {
          ...prev,
          [key]: {
            ...existing,
            consultationDraft: {
              ...existing.consultationDraft,
              ...built.consultationDraft,
            },
            callAiFullTranscript: built.callAiFullTranscript,
          },
        };
      }
      return prev;
    });
    if (bumpHydration) {
      setCarpHydrationEpoch((e) => e + 1);
    }
  }, [
    currentDetailQuery.data,
    currentPage,
    franchiseId,
    franchiseName,
    managerId,
    managerName,
  ]);

  const currentState = currentPage ? draftByPageKey[currentPage.key] : null;

  const updateCurrentState = useCallback(
    (updater: (prev: AICallPageDraftState) => AICallPageDraftState) => {
      if (!currentPage) {
        return;
      }
      setDraftByPageKey((prev) => {
        const base = prev[currentPage.key];
        if (!base) {
          return prev;
        }
        return {
          ...prev,
          [currentPage.key]: updater(base),
        };
      });
    },
    [currentPage],
  );

  const applySelectedCustomer = useCallback(
    (customer: GetSmsCustomerListFranchiseIdFormItem, appendOption = false) => {
      // 후보/검색 선택을 하나의 순수 함수 규칙으로 통일한다.
      updateCurrentState((prev) =>
        applySelectedCustomerToState(prev, customer, { appendOption }),
      );
    },
    [updateCurrentState],
  );

  const addHearingAids = useCallback(
    (data: CustomerMiddleCardOwnedHearingAidInfoType[]) => {
      updateCurrentState((prev) => {
        // 기존 리스트와 병합할 때 customerHearingAidId 기준으로 중복을 제거한다.
        const merged = [...(prev.reserveDraft.hearingAidInfoList ?? [])];
        data.forEach((item) => {
          const exists = merged.some(
            (el) => el.customerHearingAidId === item.customerHearingAidId,
          );
          if (!exists) {
            merged.push(item);
          }
        });
        return ensureHearingAidIds({
          ...prev,
          reserveDraft: {
            ...prev.reserveDraft,
            hearingAidInfoList: merged,
          },
        });
      });
    },
    [updateCurrentState],
  );

  const removeHearingAid = useCallback(
    (idx: number) => {
      updateCurrentState((prev) => {
        const nextList = (prev.reserveDraft.hearingAidInfoList ?? []).filter(
          (_, i) => i !== idx,
        );
        // 삭제 후 reserve/consultation 양쪽 보청기 식별자 필드를 다시 동기화한다.
        return ensureHearingAidIds({
          ...prev,
          reserveDraft: {
            ...prev.reserveDraft,
            hearingAidInfoList: nextList,
          },
        });
      });
    },
    [updateCurrentState],
  );

  const patchReserve = useCallback(
    (partial: Partial<CustomerMiddleReserveType>) => {
      // 예약 폼의 부분 변경만 받아 draft를 불변 업데이트한다.
      updateCurrentState((prev) => ({
        ...prev,
        reserveDraft: {
          ...prev.reserveDraft,
          ...partial,
        },
      }));
    },
    [updateCurrentState],
  );

  const patchConsultation = useCallback(
    (partial: Partial<CustomerMiddleConsultationType>) => {
      // 상담 폼의 부분 변경만 받아 draft를 불변 업데이트한다.
      updateCurrentState((prev) => ({
        ...prev,
        consultationDraft: {
          ...prev.consultationDraft,
          ...partial,
        },
      }));
    },
    [updateCurrentState],
  );

  const goPrevPage = useCallback(() => {
    setCurrentPageIndex((prev) => (prev <= 0 ? 0 : prev - 1));
  }, []);

  const goNextPage = useCallback(() => {
    setCurrentPageIndex((prev) =>
      prev >= pageItems.length - 1 ? pageItems.length - 1 : prev + 1,
    );
  }, [pageItems.length]);

  /** 거절 후 목록에서 현재 항목이 빠질 때: 다음 슬롯 유지, 마지막이면 이전으로 */
  const navigateAfterReject = useCallback(() => {
    setCurrentPageIndex((idx) => {
      const len = pageItems.length;
      if (len <= 1) {
        return 0;
      }
      if (idx < len - 1) {
        return idx;
      }
      return Math.max(0, idx - 1);
    });
  }, [pageItems.length]);

  return {
    pendingListQuery,
    currentDetailQuery,
    carpHydrationEpoch,
    pageItems,
    currentPageIndex,
    currentPage,
    currentState,
    goPrevPage,
    goNextPage,
    navigateAfterReject,
    applySelectedCustomer,
    addHearingAids,
    removeHearingAid,
    patchReserve,
    patchConsultation,
  };
};
