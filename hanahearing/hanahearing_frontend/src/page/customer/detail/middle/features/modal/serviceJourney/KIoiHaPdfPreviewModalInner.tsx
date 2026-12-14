import { Modal } from 'react-bootstrap';
import { LoadingWrapper } from '../../../../../../../common/wrapper/LoadingWrapper';
import useKIoiHaPdfPreview from './hooks/useKIoiHaPdfPreview';

// K-IOI-HA PDF 미리보기/다운로드 모달
export default function KIoiHaPdfPreviewModalInner({
  customerId,
}: {
  customerId: number;
}) {
  const { isPreparing, previewUrl, errorMessage, preparePreview, downloadPdf } =
    useKIoiHaPdfPreview(customerId);
  const normalizedPreviewUrl = previewUrl.trim();
  // data:image 접두사 중복이나 blob 혼입 문자열을 방지해 img src를 안전하게 만든다.
  const previewImageSrc = normalizedPreviewUrl.startsWith('data:')
    ? normalizedPreviewUrl
    : normalizedPreviewUrl.startsWith('blob:')
      ? normalizedPreviewUrl
      : `data:image/png;base64,${normalizedPreviewUrl}`;

  return (
    <>
      <div className="overflow-y-scroll">
        <Modal.Body>
          <div className="card card_bill card_bill_mh_0">
            <LoadingWrapper isLoading={isPreparing}>
              {errorMessage ? (
                <div className="card-body color-555">
                  <p className="mb-10px">{errorMessage}</p>
                  <button
                    type="button"
                    className="btn btn-default btn_sm"
                    onClick={() => void preparePreview()}
                  >
                    다시 시도
                  </button>
                </div>
              ) : previewUrl ? (
                <div className="card-body">
                  <img
                    title="K-IOI-HA PDF Preview"
                    src={previewImageSrc}
                    alt=""
                    width={'100%'}
                  />
                </div>
              ) : (
                <div className="card-body color-555">
                  표시할 PDF가 없습니다.
                </div>
              )}
            </LoadingWrapper>
          </div>
        </Modal.Body>
      </div>
      <Modal.Footer className="justify-content-end">
        <button
          type="button"
          className="btn btn-primary"
          onClick={downloadPdf}
          disabled={!previewUrl || isPreparing}
        >
          다운로드
        </button>
      </Modal.Footer>
    </>
  );
}
