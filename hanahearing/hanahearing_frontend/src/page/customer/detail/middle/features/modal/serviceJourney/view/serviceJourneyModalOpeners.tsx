import type { ModalStateType } from '../../../../../../../../common/component/modal/interface';
import {
  BENEFIT_PROFILE_PDF_LAYOUT_KAPHAB_ONLY,
  BENEFIT_PROFILE_PDF_LAYOUT_STEP8_BUNDLE,
} from '../../../../../../../../api/customer/kAphabBenefitProfile';
import KIoiHaModalInner from '../KIoiHaModalInner';
import KIoiHaPdfPreviewModalInner from '../KIoiHaPdfPreviewModalInner';
import KAphabFormAModalInner from '../KAphabFormAModalInner';
import KAphabPdfPreviewModalInner from '../KAphabPdfPreviewModalInner';
import KAphabBenefitProfileModalInner from '../KAphabBenefitProfileModalInner';
import KAphabBenefitProfilePdfPreviewModalInner from '../KAphabBenefitProfilePdfPreviewModalInner';
import ServiceJourneyForceCompleteModalInner from '../ServiceJourneyForceCompleteModalInner';
import ServiceJourneyRollbackRequestModalInner from '../ServiceJourneyRollbackRequestModalInner';
import ServiceJourneyStep7DocsPreviewInner, {
  type DocsPreviewSaleOption,
} from '../ServiceJourneyStep7DocsPreviewInner';
import type { KAphabBenefitProfileModalMode } from '../hooks/useKAphabBenefitProfileState';

type HandleModal = (state: ModalStateType) => void;

/** 스텝7 계약서·완료증 전달 — 판매카드 셀렉트 + 계약서(→완료증) 미리보기 */
export function openServiceJourneyStep7DocsPreviewModal(
  handleModal: HandleModal,
  args: {
    docsPreviewSaleId?: number | null;
    docsPreviewSales?: DocsPreviewSaleOption[] | null;
  },
) {
  const sales = args.docsPreviewSales ?? [];
  if (
    sales.length === 0 &&
    !(args.docsPreviewSaleId != null && args.docsPreviewSaleId > 0)
  ) {
    return;
  }
  const fallbackSales: DocsPreviewSaleOption[] =
    sales.length > 0 ? sales : [{ saleId: Number(args.docsPreviewSaleId) }];
  handleModal({
    isOpen: true,
    type: '',
    className: 'my_modal modal_bill_spec',
    modalSize: 'xl',
    title: '구매계약서',
    contents: (
      <ServiceJourneyStep7DocsPreviewInner
        sales={fallbackSales}
        initialSaleId={args.docsPreviewSaleId}
      />
    ),
  });
}

// 서비스여정 체크리스트/아코디언에서 사용하는 모달 오프너를 한 곳으로 중앙화한다.
// K-APHAB 모달 payload를 공통화해 customerId 누락을 방지한다.
export function openServiceJourneyKAphabModal(
  handleModal: HandleModal,
  customerId: number,
) {
  handleModal({
    isOpen: true,
    type: '',
    title: 'K-APHAB Form A',
    modalSize: 'lg',
    className: 'my_modal',
    contents: <KAphabFormAModalInner customerId={customerId} />,
  });
}

// K-APHAB PDF 미리보기 모달을 공통 opener로 고정해 호출부 분기를 단순화한다.
export function openServiceJourneyKAphabPdfPreviewModal(
  handleModal: HandleModal,
  customerId: number,
) {
  handleModal({
    isOpen: true,
    type: '',
    title: 'K-APHAB Form A',
    modalSize: 'xl',
    className: 'my_modal modal_bill_spec',
    contents: <KAphabPdfPreviewModalInner customerId={customerId} />,
  });
}

// K-IOI-HA 모달 payload를 공통화해 customerId 누락을 방지한다.
export function openServiceJourneyKIoiHaModal(
  handleModal: HandleModal,
  customerId: number,
) {
  handleModal({
    isOpen: true,
    type: '',
    title: 'K-IOI-HA',
    modalSize: 'xl',
    className: 'my_modal',
    contents: <KIoiHaModalInner customerId={customerId} />,
  });
}

// K-IOI-HA PDF 미리보기 모달을 공통 opener로 고정해 호출부 분기를 단순화한다.
export function openServiceJourneyKIoiHaPdfPreviewModal(
  handleModal: HandleModal,
  customerId: number,
) {
  handleModal({
    isOpen: true,
    type: '',
    title: 'K-IOI-HA',
    modalSize: 'xl',
    className: 'my_modal modal_bill_spec',
    contents: <KIoiHaPdfPreviewModalInner customerId={customerId} />,
  });
}

export function openServiceJourneyKAphabBenefitProfileModal(
  handleModal: HandleModal,
  customerId: number,
  options?: { mode?: KAphabBenefitProfileModalMode; title?: string },
) {
  const mode = options?.mode ?? 'step8';
  const title = options?.title ?? 'K-APHAB';
  handleModal({
    isOpen: true,
    type: '',
    title,
    modalSize: 'xl',
    className: 'my_modal',
    contents: (
      <KAphabBenefitProfileModalInner customerId={customerId} mode={mode} />
    ),
  });
}

export function openServiceJourneyKAphabBenefitProfilePdfPreviewModal(
  handleModal: HandleModal,
  customerId: number,
  options?: { pdfLayout?: string; title?: string },
) {
  const pdfLayout =
    options?.pdfLayout ?? BENEFIT_PROFILE_PDF_LAYOUT_STEP8_BUNDLE;
  const title = options?.title ?? 'K-APHAB';
  handleModal({
    isOpen: true,
    type: '',
    title,
    modalSize: 'xl',
    className: 'my_modal modal_bill_spec',
    contents: (
      <KAphabBenefitProfilePdfPreviewModalInner
        customerId={customerId}
        pdfLayout={pdfLayout}
      />
    ),
  });
}

// 강제완료 모달 — 필수 미체크 시 사유 저장 후 완료(현재·과거 재수정 공통)
export function openServiceJourneyForceCompleteModal(
  handleModal: HandleModal,
  args: {
    activeStep: number;
    activeTitle: string;
    /** PATCH 대상 스텝(현재 진행 또는 재수정 중인 과거 스텝) */
    stepNo: number;
    customerId: number;
    onAfterComplete?: (completedStepNo: number) => void;
    submitReason?: (reason: string) => Promise<void>;
  },
) {
  handleModal({
    isOpen: true,
    type: '',
    title: `STEP ${args.stepNo} - ${args.activeTitle} 강제 완료`,
    modalSize: 'md',
    className: 'my_modal',
    contents: (
      <ServiceJourneyForceCompleteModalInner
        stepNo={args.stepNo}
        customerId={args.customerId}
        onAfterComplete={args.onAfterComplete}
        submitReason={args.submitReason}
      />
    ),
  });
}

/** 가맹 — 본부 롤백 요청 사유 입력 모달 */
export function openServiceJourneyRollbackRequestModal(
  handleModal: HandleModal,
  args: { stepNo: number; stepTitle: string; customerId: number },
) {
  handleModal({
    isOpen: true,
    type: '',
    title: `STEP ${args.stepNo} - ${args.stepTitle} 롤백 요청`,
    modalSize: 'md',
    className: 'my_modal',
    contents: (
      <ServiceJourneyRollbackRequestModalInner
        stepNo={args.stepNo}
        customerId={args.customerId}
      />
    ),
  });
}
