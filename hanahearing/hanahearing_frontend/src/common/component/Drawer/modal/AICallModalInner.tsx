import { useAtomValue } from 'jotai';
import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import {
  franchiseIdAtom,
  franchiseNameAtom,
  jwtInfo,
} from '../../../../common/state';
import ConsultationSelectOwnedHearingAidInner from '../../../../page/customer/detail/middle/features/modal/consultation/ConsultationSelectOwnedHearingAidInner';
import ScheduleCustomerSearch from '../../../../page/schedule/mod/ScheduleCustomerSearch';
import { useModal } from '../../../hooks/useModal';
import { ConsultationFormRows } from './aiCall/features/ConsultationFormRows';
import { CustomerRow } from './aiCall/features/CustomerRow';
import { PaginationFooter } from './aiCall/features/PaginationFooter';
import { ReservationFormRows } from './aiCall/features/ReservationFormRows';
import { useAiCallModalCloseInterceptor } from './aiCall/hooks/useAiCallModalCloseInterceptor';
import { useAiCallPaging } from './aiCall/hooks/useAiCallPaging';
import { useConfirmAiCallMutation } from './aiCall/hooks/useConfirmAiCallMutation';
import { buildPageItems } from './aiCall/utils/pageItems';

/** Drawer에서 여는 AI 통화 예약/상담 pending 입력 본문(CustomModal 껍데기 없음). */
export const AICallModalInner = ({
  modalDepth = 1,
}: {
  modalDepth?: number;
}) => {
  // 1) 전역 컨텍스트(가맹점/담당자/모달 제어)를 먼저 확정한다.
  const { resetModal, handleModal, patchModal } = useModal();
  const jwt = useAtomValue(jwtInfo);
  const franchiseId = Number(useAtomValue(franchiseIdAtom) ?? 0);
  const franchiseName = useAtomValue(franchiseNameAtom) ?? '';
  const managerId = Number(jwt?.userId ?? 0);
  const managerName = jwt?.name ?? '';

  // 2) 페이지네이션/드래프트 상태는 전용 훅에서 관리하고, 본 컴포넌트는 조립만 담당한다.
  const {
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
  } = useAiCallPaging({
    franchiseId,
    franchiseName,
    managerId,
    managerName,
  });

  // 3) 저장 검증/뮤테이션/성공·실패 모달은 뮤테이션 훅으로 위임한다.
  const { save, isPending: confirmPending } = useConfirmAiCallMutation({
    modalDepth,
    handleModal,
  });

  const { onRequestClose } = useAiCallModalCloseInterceptor({
    modalDepth,
    pageItemsLength: pageItems.length,
    requestId: currentPage?.requestId,
    pageType: currentPage?.type,
    handleModal,
    resetModal,
    navigateAfterReject,
  });

  /** 상담 폼 CARP/보고서 탭 — 보고서일 때도 상위 모달을 lg·넓은 클래스로 유지 */
  const [consultationCarpReportTab, setConsultationCarpReportTab] = useState<
    'carp' | 'report'
  >('carp');

  useEffect(() => {
    if (currentPage?.type !== 'consultation') {
      setConsultationCarpReportTab('carp');
    }
  }, [currentPage?.type, currentPage?.requestId]);

  /** 서버 pending 상세 CARP 내용 해시 — refetch로 텍스트가 바뀌면 CARP 폼 syncKey가 바뀐다. */
  const serverCarpContentHash = useMemo(() => {
    const cd = currentDetailQuery.data?.consultationDraft as
      | { complain?: string; action?: string; record?: string; plan?: string }
      | undefined;
    if (!cd) {
      return '0';
    }
    const snip = (v: unknown) => String(v ?? '').slice(0, 120);
    const sig = [
      snip(cd.complain),
      snip(cd.action),
      snip(cd.record),
      snip(cd.plan),
    ].join('\u001f');
    let h = 5381;
    for (let i = 0; i < sig.length; i++) {
      h = Math.imul(33, h) ^ sig.charCodeAt(i);
    }
    return (h >>> 0).toString(36);
  }, [currentDetailQuery.data]);

  // 예약/상담·CARP/보고서 탭에 맞춰 제목·모달 크기 동기화(보고서 탭에서도 lg 유지)
  useEffect(() => {
    if (!currentPage) {
      return;
    }
    const isConsultation = currentPage.type === 'consultation';
    if (!isConsultation) {
      patchModal(modalDepth, {
        title: 'AI 전화 예약 등록',
        className: 'my_modal modal_bill w-498px',
        modalSize: 'md',
      });
      return;
    }
    const isReportTab = consultationCarpReportTab === 'report';
    // 상담은 CARP 2열·에디터 폭이 필요해 `modal_bill`(477px 고정)을 쓰지 않음 — common.css의 modal_ai_call_*만 적용
    patchModal(modalDepth, {
      title: 'AI 전화 상담 등록',
      className: [
        'my_modal',
        'modal_bill_spec',
        'modal_ai_call_pending',
        ...(isReportTab ? ['modal_ai_call_report_tab'] : []),
      ].join(' '),
      modalSize: 'lg',
    });
  }, [
    currentPage?.type,
    currentPage?.requestId,
    consultationCarpReportTab,
    modalDepth,
    patchModal,
  ]);

  const openCustomerSearchModal = () => {
    // 현재 선택 고객을 넘겨 검색 모달에서 이어서 선택 가능하게 한다.
    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'my_modal',
      modalSize: 'md',
      type: '',
      depth: modalDepth + 1,
      contents: (
        <ScheduleCustomerSearch
          franchiseId={franchiseId}
          selectCustomerId={Number(currentState?.resolvedCustomerId ?? 0)}
          setSelectCustomer={(customer) => {
            if (!customer) {
              return;
            }
            applySelectedCustomer(customer, true);
          }}
        />
      ),
    });
  };

  const openSelectOwnedHearingAid = () => {
    const customerId = Number(currentState?.resolvedCustomerId ?? 0);
    if (!customerId) {
      handleModal({
        isOpen: true,
        type: 'alert',
        depth: modalDepth + 1,
        contents: '고객을 먼저 선택해주세요.',
      });
      return;
    }

    handleModal({
      isOpen: true,
      type: '',
      depth: modalDepth + 1,
      title: '보청기 선택',
      className: 'my_modal modal_600',
      modalSize: 'md',
      contents: (
        <ConsultationSelectOwnedHearingAidInner
          customerId={String(customerId)}
          depth={modalDepth + 2}
          btnSelect={(data) => {
            if (data.length === 0) {
              handleModal({
                isOpen: true,
                contents: '보청기를 선택해주세요.',
                type: 'alert',
                depth: modalDepth + 1,
              });
              return;
            }
            // 선택한 보청기를 현재 draft에 병합(중복 제거 + id 동기화)한다.
            addHearingAids(data);
            resetModal(modalDepth + 1);
          }}
        />
      ),
    });
  };

  const handleSaveCurrentPage = () => {
    // 저장에 필요한 페이지/상태/상세/운영 컨텍스트를 한 번에 전달한다.
    save({
      page: currentPage,
      state: currentState,
      detail: currentDetailQuery.data,
      franchiseId,
      franchiseName,
      managerId,
      managerName,
    });
  };

  const customerOptions = (currentState?.customerOptions ?? []).filter(
    (customer) => Number(customer?.customerId ?? 0) > 0,
  );

  const currentTypeLabel =
    currentPage?.type === 'reservation' ? '예약' : '상담';

  const pageTitle = useMemo(() => {
    if (!currentPage) {
      return 'AI 전화 기록';
    }
    return `${currentTypeLabel} 입력`;
  }, [currentPage, currentTypeLabel]);

  const isSaving = false;

  const derivedListLength = useMemo(() => {
    if (!pendingListQuery.data) {
      return null;
    }
    return buildPageItems(pendingListQuery.data).length;
  }, [pendingListQuery.data]);

  const awaitingPageSync =
    derivedListLength != null &&
    derivedListLength > 0 &&
    pageItems.length === 0;

  const listLoading =
    pendingListQuery.isPending ||
    awaitingPageSync ||
    (pendingListQuery.isFetching && pageItems.length === 0);

  /** 표시할 pending 페이지가 없으면 빈 모달을 그리지 않고 바로 닫는다. */
  useLayoutEffect(() => {
    if (listLoading || derivedListLength === null || derivedListLength > 0) {
      return;
    }
    resetModal(modalDepth);
  }, [listLoading, derivedListLength, modalDepth, resetModal]);

  // 재조회 실패 등으로 isError여도 캐시된 목록이 있으면 본문은 유지한다.
  if (pendingListQuery.isError && pendingListQuery.data == null) {
    return (
      <>
        <Modal.Body>
          <div className="table_stats f-15">AI 전화 기록</div>
          <div className="p-20px">
            목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.
          </div>
        </Modal.Body>
        <Modal.Footer className="flex-center-end py-0">
          <button
            type="button"
            className="btn btn-light color-4 btn_sm w-60px ms-5px"
            onClick={() => resetModal(modalDepth)}
          >
            닫기
          </button>
        </Modal.Footer>
      </>
    );
  }

  if (listLoading) {
    return (
      <Modal.Body>
        <div className="table_stats f-15">AI 전화 기록</div>
        <div className="p-20px">목록을 불러오는 중입니다.</div>
      </Modal.Body>
    );
  }

  if (pageItems.length === 0) {
    return null;
  }

  // 렌더 순서: 고객 행 -> 타입별 폼(예약/상담) -> 공통 푸터
  return (
    <>
      <Modal.Body>
        <div className="table_stats f-15">{pageTitle}</div>
        <div className="table_scroll">
          {currentDetailQuery.isLoading || !currentState ? (
            <div className="p-20px">페이지 데이터를 불러오는 중입니다.</div>
          ) : (
            <table className="table table-bordered my_table mw-unset w-100">
              <colgroup>
                <col style={{ width: '110px' }} />
                <col />
              </colgroup>
              <tbody>
                <CustomerRow
                  selectedCustomerName={
                    currentState.selectedCustomer?.name ?? ''
                  }
                  customerOptions={customerOptions}
                  requestId={currentPage?.requestId}
                  resolvedCustomerId={currentState.resolvedCustomerId}
                  onOpenSearch={openCustomerSearchModal}
                  onSelectCustomer={(customer) =>
                    applySelectedCustomer(customer)
                  }
                />
                {currentPage?.type === 'reservation' && (
                  <ReservationFormRows
                    state={currentState}
                    patchReserve={patchReserve}
                    onOpenHearingAid={openSelectOwnedHearingAid}
                    onRemoveHearingAid={removeHearingAid}
                  />
                )}
                {currentPage?.type === 'consultation' && (
                  <ConsultationFormRows
                    state={currentState}
                    patchConsultation={patchConsultation}
                    onOpenHearingAid={openSelectOwnedHearingAid}
                    onRemoveHearingAid={removeHearingAid}
                    franchiseName={franchiseName}
                    managerName={managerName}
                    alertDepth={modalDepth + 1}
                    carpFormSyncKey={`${currentPage.requestId}-${currentPage.type}-${currentDetailQuery.dataUpdatedAt ?? 0}-${carpHydrationEpoch}-${serverCarpContentHash}`}
                    carpReportTab={consultationCarpReportTab}
                    onCarpReportTabChange={setConsultationCarpReportTab}
                  />
                )}
              </tbody>
            </table>
          )}
        </div>
      </Modal.Body>
      <PaginationFooter
        currentPageIndex={currentPageIndex}
        pageItemsLength={pageItems.length}
        isSaving={isSaving}
        confirmPending={confirmPending}
        detailLoading={currentDetailQuery.isLoading}
        onPrev={goPrevPage}
        onNext={goNextPage}
        onSave={handleSaveCurrentPage}
        onCancel={() => {
          void onRequestClose();
        }}
      />
    </>
  );
};
