import { useEffect, useState } from 'react';
import ModalBtnPublish from '@/publishing/common/components/button/ModalBtnPublish';
import CommonModalPublish from '@/publishing/common/components/modal/CommonModalPublish';
import type { MyCareDocumentItem } from '../model/mycareDocumentTypes';
import { isMyCarePdfDownloadOnlyInApp } from '../utils/mycareDocumentAppDownload';
import { useDownloadMyCareDocument } from '../utils/useDownloadMyCareDocument';
import {
  isEmbeddableMyCareDocument,
  resolveMyCareDocumentFileUrl,
} from '../utils/resolveMyCareDocumentFileUrl';

type MyCareDocumentPreviewModalProps = {
  isOpen: boolean;
  document: MyCareDocumentItem | null;
  onClose: () => void;
};

const PREVIEW_FAILED_MESSAGE = '미리보기가 실패하였습니다.';
const APP_PDF_DOWNLOAD_MESSAGE =
  '앱에서는 PDF 미리보기를 지원하지 않습니다.\n다운로드하여 확인해 주세요.';

/** 서류 미리보기 — 목록 API의 fileUrl(domain/fileKey)로 파일 서버 GET */
function MyCareDocumentPreviewModal({
  isOpen,
  document,
  onClose,
}: MyCareDocumentPreviewModalProps) {
  const [previewLoadFailed, setPreviewLoadFailed] = useState(false);
  const { downloadDocument, isDownloading } = useDownloadMyCareDocument();

  const resolvedUrl = document
    ? resolveMyCareDocumentFileUrl(document.fileUrl)
    : null;
  const canEmbed = document
    ? isEmbeddableMyCareDocument(document.fileOrgName)
    : false;
  const isPdf =
    document?.fileOrgName?.toLowerCase().endsWith('.pdf') ?? false;
  const isAppPdfDownloadOnly = document
    ? isMyCarePdfDownloadOnlyInApp(document.fileOrgName)
    : false;
  const canShowPreview = Boolean(
    resolvedUrl && canEmbed && !previewLoadFailed && !isAppPdfDownloadOnly,
  );

  useEffect(() => {
    setPreviewLoadFailed(false);
  }, [document?.id, resolvedUrl]);

  if (!document) {
    return null;
  }

  const handleDownload = async () => {
    if (isDownloading) {
      return;
    }

    await downloadDocument(document);
  };

  const handlePreviewError = () => {
    setPreviewLoadFailed(true);
  };

  const modalTitle = isAppPdfDownloadOnly ? '서류 다운로드' : '서류 미리보기';

  return (
    <CommonModalPublish
      isOpen={isOpen}
      onClose={onClose}
      title={modalTitle}
      children={
        <>
          <div
            className="document_sec minh-400px flex_col_center"
            aria-label={document.title}
          >
            {isDownloading ? (
              <div className="flex_col_center g-16px pd-16px" role="status">
                <span className="save_progress__spinner" aria-hidden="true" />
                <p className="f-16px lh-140 t-grey t-center">
                  다운로드 중입니다…
                </p>
              </div>
            ) : isAppPdfDownloadOnly ? (
              <p className="f-14px lh-140 t-grey t-center pd-16px">
                {APP_PDF_DOWNLOAD_MESSAGE}
              </p>
            ) : canShowPreview ? (
              isPdf ? (
                <object
                  data={resolvedUrl ?? undefined}
                  type="application/pdf"
                  className="w-100 minh-400px"
                  aria-label={document.title}
                >
                  <p className="f-14px lh-140 t-grey t-center pd-16px">
                    {PREVIEW_FAILED_MESSAGE}
                  </p>
                </object>
              ) : (
                <img
                  src={resolvedUrl ?? undefined}
                  alt={document.title}
                  className="w-100"
                  onError={handlePreviewError}
                />
              )
            ) : (
              <p className="f-14px lh-140 t-grey t-center pd-16px">
                {PREVIEW_FAILED_MESSAGE}
              </p>
            )}
          </div>
          <p className="f-14px lh-140 t-grey t-center mt-12px">
            {document.title} · {document.subtitle}
          </p>
        </>
      }
      footer={
        <div className="flex_row_center g-12px">
          <ModalBtnPublish
            btnText={isDownloading ? '다운로드 중…' : '다운로드'}
            className="line download minw-154px"
            onClick={() => {
              void handleDownload();
            }}
          />
          <ModalBtnPublish
            btnText="확인"
            className="color1"
            onClick={onClose}
          />
        </div>
      }
    />
  );
}

export default MyCareDocumentPreviewModal;
