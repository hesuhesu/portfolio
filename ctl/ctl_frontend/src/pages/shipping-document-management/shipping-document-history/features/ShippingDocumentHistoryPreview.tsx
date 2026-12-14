/**
 * @file 선적서류 내역 — 서버 파일 미리보기
 * @description fileUrl 기준 PDF(iframe) · 이미지(img) 렌더
 * @see shipping-document-upload/features/ShippingDocumentPreview.tsx
 */
import {
  getShippingDocumentPreviewModeByFileName,
  resolveStorageFileUrl,
} from '../../../../common/utils/documentUploadFile';
import '../../shipping-document-upload/styles/shipping-document-upload-features.scss';

interface ShippingDocumentHistoryPreviewProps {
  fileName?: string;
  fileUrl?: string;
  pageCount?: number;
}

/** 상세 API fileUrl 미리보기 */
const ShippingDocumentHistoryPreview = ({
  fileName,
  fileUrl,
  pageCount,
}: ShippingDocumentHistoryPreviewProps) => {
  const previewUrl = resolveStorageFileUrl(fileUrl);
  const previewMode = getShippingDocumentPreviewModeByFileName(fileName);

  if (!previewUrl || !previewMode) {
    return <p className='grey_guide'>미리보기를 불러올 수 없습니다.</p>;
  }

  const pageLabel =
    pageCount != null && pageCount > 0 ? `1/${pageCount}` : '1/1';

  return (
    <div className='preview_wrap maxw-460px'>
      <article
        className={`doc_preview shipdoc-doc-preview shipdoc-doc-preview--${previewMode}`}
      >
        {previewMode === 'pdf' ? (
          <iframe title={fileName ?? '문서 미리보기'} src={previewUrl} />
        ) : (
          <img alt={fileName ?? '문서 미리보기'} src={previewUrl} />
        )}
      </article>
      <div className='preview_bottom'>
        <span className='f-14px t-grey2'>{fileName ?? '-'}</span>
        <span className='f-14px t-grey2 t-right'>{pageLabel}</span>
      </div>
    </div>
  );
};

export default ShippingDocumentHistoryPreview;
