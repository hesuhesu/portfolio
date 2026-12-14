import Modal from 'react-bootstrap/Modal';
import { useState } from 'react';
import { LoadingWrapper } from '../../../../../../common/wrapper/LoadingWrapper';
import generateFile from '../../../../../../common/utils/generateFile';

interface Props {
  /** 페이지별 PNG base64 (data: 접두사 없음) — 구매계약서 미리보기와 동일 */
  pages: string[];
  /** 미리보기에 쓴 동일 PDF Blob — 출력(다운로드)용 */
  pdfBlob: Blob;
  /** 선택동의 수정 모달로 전환 */
  onEdit?: () => void;
}

/** 개인정보 동의서 PDF 미리보기 (페이지 img + 이전장/다음장 + 수정/출력) */
export default function PrivacyConsentPdfPreviewModalInner({
  pages,
  pdfBlob,
  onEdit,
}: Props) {
  const [page, setPage] = useState(0);

  const btnPage = (offset: number) => {
    setPage((prev) => prev + offset);
  };

  const handleDownload = () => {
    generateFile(pdfBlob, '개인정보수집동의서.pdf');
  };

  return (
    <>
      <div className="overflow-y-scroll">
        <Modal.Body>
          <div className="card card_bill card_bill_mh_0">
            <LoadingWrapper isLoading={pages.length === 0}>
              <div className="card-body">
                <img
                  src={`data:image/png;base64, ${pages.at(page) ?? ''}`}
                  alt=""
                  width="100%"
                />
              </div>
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
              onClick={() => btnPage(-1)}
              disabled={page === 0}
            >
              이전장
            </button>
            <button
              type="button"
              className="btn btn-primary btn_sm w-60px ms-5px"
              onClick={() => btnPage(1)}
              disabled={page >= pages.length - 1}
            >
              다음장
            </button>
          </div>
          <div className="d-flex">
            {onEdit && (
              <button
                type="button"
                className="btn btn-primary btn_sm w-60px"
                onClick={onEdit}
              >
                수정
              </button>
            )}
            <button
              type="button"
              className={`btn btn-primary btn_sm w-60px${onEdit ? ' ms-5px' : ''}`}
              onClick={handleDownload}
              disabled={!pdfBlob || pages.length === 0}
            >
              출력
            </button>
          </div>
        </div>
      </Modal.Footer>
    </>
  );
}
