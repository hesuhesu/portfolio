import { ModalStateType } from '../../../../../../common/component/modal/interface';
import PrivacyConsentPdfPreviewModalInner from '../mod/PrivacyConsentPdfPreviewModalInner';
import {
  AgreeChoice,
  buildCustomerSignFileUrl,
  createPrivacyConsentPdfBlob,
  fetchImageAsDataUrl,
  renderPdfBlobToPngBase64Pages,
  ynToAgreeChoice,
} from './privacyConsentPdf';

type HandleModal = (state: ModalStateType) => void;

export interface OpenPrivacyConsentPdfPreviewParams {
  customerName: string;
  phoneNumber: string;
  agreedAt: string;
  signatureFileKey?: string | null;
  requireAgreeYn?: string | null;
  optional1AgreeYn?: string | null;
  optional2AgreeYn?: string | null;
  /** 선택동의 수정 — 조회 모달 닫고 수정 모달 오픈 */
  onEdit?: () => void;
}

/** html2pdf(PrivacyModal CSS) → 페이지 PNG → 구매계약서형 미리보기 모달 */
export async function openPrivacyConsentPdfPreviewModal(
  handleModal: HandleModal,
  params: OpenPrivacyConsentPdfPreviewParams,
  depth = 1,
): Promise<void> {
  let signatureDataUrl: string | null = null;
  if (params.signatureFileKey) {
    try {
      const signUrl = buildCustomerSignFileUrl(params.signatureFileKey);
      signatureDataUrl = await fetchImageAsDataUrl(signUrl);
    } catch {
      signatureDataUrl = null;
    }
  }

  // 서명된 건 필수 동의는 Y. 선택동의 미저장(구데이터)은 N(동의하지 않음)으로 표시
  const requireAgree: AgreeChoice = ynToAgreeChoice(
    params.requireAgreeYn,
    'agree',
  );
  const optional1Agree: AgreeChoice = ynToAgreeChoice(
    params.optional1AgreeYn,
    'disagree',
  );
  const optional2Agree: AgreeChoice = ynToAgreeChoice(
    params.optional2AgreeYn,
    'disagree',
  );

  const pdfBlob = await createPrivacyConsentPdfBlob({
    customerName: params.customerName,
    phoneNumber: params.phoneNumber,
    agreedAt: params.agreedAt,
    signatureDataUrl,
    requireAgree,
    optional1Agree,
    optional2Agree,
  });

  const pages = await renderPdfBlobToPngBase64Pages(pdfBlob);
  if (pages.length === 0) {
    throw new Error('표시할 PDF 페이지가 없습니다.');
  }

  handleModal({
    isOpen: true,
    type: '',
    className: 'my_modal modal_bill_spec',
    modalSize: 'xl',
    title: '개인정보수집동의서',
    depth,
    contents: (
      <PrivacyConsentPdfPreviewModalInner
        pages={pages}
        pdfBlob={pdfBlob}
        onEdit={params.onEdit}
      />
    ),
  });
}
