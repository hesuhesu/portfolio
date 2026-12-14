import { Modal } from 'react-bootstrap';
import { LoadingWrapper } from '../../../../../../../common/wrapper/LoadingWrapper';
import useKAphabPdfPreview from './hooks/useKAphabPdfPreview';

// K-APHAB PDF 미리보기/다운로드 모달
export default function KAphabPdfPreviewModalInner({
  customerId,
}: {
  customerId: number;
}) {
  const {
    isPreparing,
    pages,
    page,
    canMovePrev,
    canMoveNext,
    errorMessage,
    preparePreview,
    movePage,
    downloadPdf,
  } = useKAphabPdfPreview(customerId);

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
              ) : pages.length > 0 ? (
                <div className="card-body">
                  <img
                    src={`data:image/png;base64, ${pages.at(page) ?? ''}`}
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
      <Modal.Footer>
        <div className="d-flex justify-content-between w-100">
          <div className="d-flex">
            <button
              type="button"
              className="btn btn-primary btn_sm w-60px"
              onClick={() => movePage(-1)}
              disabled={!canMovePrev}
            >
              이전장
            </button>
            <button
              type="button"
              className="btn btn-primary btn_sm w-60px ms-5px"
              onClick={() => movePage(1)}
              disabled={!canMoveNext}
            >
              다음장
            </button>
          </div>
          <div className="d-flex align-items-center">
            <button
              type="button"
              className="btn btn-primary btn_sm w-90px"
              onClick={() => void downloadPdf()}
              disabled={isPreparing || pages.length === 0}
            >
              다운로드
            </button>
          </div>
        </div>
      </Modal.Footer>
    </>
  );
}
