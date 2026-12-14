/**
 * @file 선적서류 내역 — 상세 문서유형 탭 전환
 * @description GET /api/ocr/uploads/detail — BL·IP·PL 탭별 조회, 무데이터 시 모달 후 이전 탭 복귀
 * @see ShippingDocumentUploadDetail.tsx
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useModal } from '../../../../common/hooks/useModal';
import { GetOcrUploadsDetailForm } from '../../../../interfaces/OCR';
import { useGetOcrUploadsDetail } from '../../../../hooks/OCR/useGetOcrUploadsDetail';
import {
  detailTabHasContent,
  isDetailRequestReady,
  resolveDetailApiDocumentType,
  resolveInitialDetailTab,
  SelectedShippingDocumentUpload,
  ShippingDocumentHistoryDetailTab,
  shouldDisableLinkedDetailTabs,
} from './shippingDocumentHistoryUtils';

const MODAL_DEPTH = 1;
const MISSING_FILE_MESSAGE = '해당 파일이 존재하지 않습니다';

export const useShippingDocumentDetailTab = (
  selected: SelectedShippingDocumentUpload,
) => {
  const { handleModal } = useModal();
  const canFetch = isDetailRequestReady(selected);
  const areLinkedDetailTabsDisabled = shouldDisableLinkedDetailTabs(selected);
  const invoiceNo = canFetch ? selected.invoiceNo : '';

  const selectionKey = useMemo(
    () => (canFetch ? `${selected.id ?? ''}:${invoiceNo}` : ''),
    [canFetch, selected.id, invoiceNo],
  );

  const [activeDetailTab, setActiveDetailTab] =
    useState<ShippingDocumentHistoryDetailTab>(() =>
      resolveInitialDetailTab(selected.documentType),
    );
  const [detailCache, setDetailCache] = useState<
    Partial<Record<ShippingDocumentHistoryDetailTab, GetOcrUploadsDetailForm>>
  >({});

  const lastSuccessfulTabRef = useRef<ShippingDocumentHistoryDetailTab | null>(
    null,
  );
  // 사용자 탭 클릭 직전 탭 — 무데이터 모달 closeAction 복귀용
  const previousTabRef =
    useRef<ShippingDocumentHistoryDetailTab>(activeDetailTab);
  const isUserTabChangeRef = useRef(false);
  const hasShownMissingModalRef = useRef(false);

  // 목록 행 변경 시 탭·캐시 초기화
  useEffect(() => {
    if (!canFetch) return;

    const initialTab = resolveInitialDetailTab(selected.documentType);
    setActiveDetailTab(initialTab);
    setDetailCache({});
    lastSuccessfulTabRef.current = null;
    previousTabRef.current = initialTab;
    isUserTabChangeRef.current = false;
    hasShownMissingModalRef.current = false;
  }, [canFetch, selectionKey, selected.documentType]);

  const documentType = resolveDetailApiDocumentType(
    activeDetailTab,
    selected.documentType,
  );

  const {
    data: fetchedDetail,
    isFetched,
    isFetching,
    isError,
  } = useGetOcrUploadsDetail(
    canFetch ? { invoiceNo, documentType } : undefined,
  );

  const revertToPreviousTab = useCallback(() => {
    const revertTab =
      previousTabRef.current ??
      lastSuccessfulTabRef.current ??
      resolveInitialDetailTab(selected.documentType);

    setActiveDetailTab(revertTab);
    isUserTabChangeRef.current = false;
    hasShownMissingModalRef.current = false;
  }, [selected.documentType]);

  // 조회 성공 시 캐시 — 사용자 탭 전환 후 무데이터면 모달, closeAction 에서 이전 탭 복귀
  useEffect(() => {
    if (!canFetch || isFetching || !isFetched) return;

    const hasContent = detailTabHasContent(fetchedDetail, activeDetailTab);
    if (!isError && hasContent && fetchedDetail) {
      setDetailCache((prev) => ({
        ...prev,
        [activeDetailTab]: fetchedDetail,
      }));
      lastSuccessfulTabRef.current = activeDetailTab;
      isUserTabChangeRef.current = false;
      hasShownMissingModalRef.current = false;
      return;
    }

    if (!isUserTabChangeRef.current || hasShownMissingModalRef.current) {
      return;
    }

    hasShownMissingModalRef.current = true;

    handleModal({
      isOpen: true,
      type: 'alert',
      title: '알림',
      contents: MISSING_FILE_MESSAGE,
      btnText: '확인',
      depth: MODAL_DEPTH,
      closeAction: revertToPreviousTab,
    });
  }, [
    activeDetailTab,
    canFetch,
    fetchedDetail,
    handleModal,
    isError,
    isFetched,
    isFetching,
    revertToPreviousTab,
  ]);

  const displayDetail =
    fetchedDetail &&
    !isError &&
    detailTabHasContent(fetchedDetail, activeDetailTab)
      ? fetchedDetail
      : detailCache[activeDetailTab];

  const handleDetailTabChange = (tab: ShippingDocumentHistoryDetailTab) => {
    if (tab === activeDetailTab) return;
    if (areLinkedDetailTabsDisabled && tab !== 'tab1') return;

    previousTabRef.current = activeDetailTab;
    isUserTabChangeRef.current = true;
    hasShownMissingModalRef.current = false;
    setActiveDetailTab(tab);
  };

  const isDetailLoading =
    canFetch && isFetching && !displayDetail && !detailCache[activeDetailTab];

  return {
    canFetch,
    areLinkedDetailTabsDisabled,
    activeDetailTab,
    handleDetailTabChange,
    displayDetail,
    isDetailLoading,
    isFetched: Boolean(displayDetail) || (isFetched && !isFetching),
  };
};
