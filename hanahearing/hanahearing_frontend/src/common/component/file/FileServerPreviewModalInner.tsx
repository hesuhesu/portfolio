import Modal from 'react-bootstrap/Modal';
import { usePdfNavigation } from '../../hooks/usePdfNavigation';
import { LoadingWrapper } from '../../wrapper/LoadingWrapper';
import { isImageFile } from '../../utils/fileExtensionUtils';
import { isPdfFile } from '../../utils/pdfUtils';

interface Props {
  fileUrl: string;
  fileOrgName: string;
}

/**
 * 파일 서버 URL 기반 미리보기 모달 본문.
 * useFileUploaderDnd 미리보기(PDF embed / 이미지 img) + modal_bill_spec 셸 패턴.
 */
export default function FileServerPreviewModalInner({
  fileUrl,
  fileOrgName,
}: Props) {
  if (isPdfFile(fileOrgName)) {
    return <PdfPreviewBody fileUrl={fileUrl} />;
  }

  if (isImageFile(fileOrgName)) {
    return <ImagePreviewBody fileUrl={fileUrl} />;
  }

  return (
    <Modal.Body>
      <p className="mb-0 text-muted">
        미리보기를 지원하지 않는 파일 형식입니다.
      </p>
    </Modal.Body>
  );
}

// usePdfNavigation은 훅 규칙상 PDF 전용 하위 컴포넌트에서만 호출
function PdfPreviewBody({ fileUrl }: { fileUrl: string }) {
  const {
    embedUrl,
    isLoading,
    canGoPrevious,
    canGoNext,
    goToPrevious,
    goToNext,
    error,
  } = usePdfNavigation({
    pdfUrl: fileUrl,
    embedOptions: {
      view: 'FitH',
      zoom: 100,
      toolbar: false,
      navpanes: false,
    },
  });

  return (
    <>
      <div className="overflow-y-scroll">
        <Modal.Body>
          <div className="card card_bill card_bill_mh_0">
            <LoadingWrapper isLoading={isLoading}>
              {error ? (
                <div className="card-body color-555">{error}</div>
              ) : (
                <div className="card-body" style={{ minHeight: '70vh' }}>
                  <embed
                    src={embedUrl}
                    type="application/pdf"
                    width="100%"
                    height="100%"
                    style={{ display: 'block', minHeight: '70vh' }}
                  />
                </div>
              )}
            </LoadingWrapper>
          </div>
        </Modal.Body>
      </div>
      <Modal.Footer>
        <div className="d-flex justify-content-between w-100">
          <div className="d-flex">
            <button
              type="button"
              className="btn btn-primary btn_sm w-60px"
              onClick={() => goToPrevious()}
              disabled={!canGoPrevious}
            >
              이전장
            </button>
            <button
              type="button"
              className="btn btn-primary btn_sm w-60px ms-5px"
              onClick={() => goToNext()}
              disabled={!canGoNext}
            >
              다음장
            </button>
          </div>
        </div>
      </Modal.Footer>
    </>
  );
}

function ImagePreviewBody({ fileUrl }: { fileUrl: string }) {
  return (
    <div className="overflow-y-scroll">
      <Modal.Body>
        <div className="card card_bill card_bill_mh_0">
          <div className="card-body">
            <img src={fileUrl} alt="" width="100%" />
          </div>
        </div>
      </Modal.Body>
    </div>
  );
}
