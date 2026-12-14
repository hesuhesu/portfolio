/**
 * @file 선적 서류 업로드 — 문서 미리보기
 * @description PDF(iframe) · JPG/PNG(img) — 목록에서 테두리 선택한 파일만 표시
 * @see documentUploadFile.ts — getShippingDocumentPreviewMode
 */
import { getShippingDocumentPreviewMode } from '../../../../common/utils/documentUploadFile';
import type { UploadedDocumentFile } from './useShippingDocumentUpload';
import '../styles/shipping-document-upload-features.scss';

interface ShippingDocumentPreviewProps {
  file: UploadedDocumentFile | null;
  previewUrl: string | null;
}

/** 미리보기 하단 페이지 표시 — PDF는 추정 페이지 수, 이미지는 1/1 */
const formatPreviewPageLabel = (file: UploadedDocumentFile) => {
  if (file.pageCount === null) {
    return '페이지 확인 중';
  }
  if (file.pageCount > 0) {
    return `1/${file.pageCount}`;
  }
  return '1/1';
};

/** 선택(테두리)된 업로드 파일 미리보기 */
const ShippingDocumentPreview = ({
  file,
  previewUrl,
}: ShippingDocumentPreviewProps) => {
  if (!file || !previewUrl) {
    return (
      <p className='grey_guide'>
        업로드한 파일을 목록에서 선택하면 미리보기가 표시됩니다.
      </p>
    );
  }

  const previewMode = getShippingDocumentPreviewMode(file.file);

  return (
    <div className='preview_wrap'>
      <article
        className={`doc_preview shipdoc-doc-preview shipdoc-doc-preview--${previewMode ?? 'image'}`}
      >
        {previewMode === 'pdf' ? (
          <iframe
            key={file.id}
            title={file.file.name}
            src={`${previewUrl}#page=1&view=FitH`}
          />
        ) : (
          <img key={file.id} alt={file.file.name} src={previewUrl} />
        )}
      </article>
      <div className='preview_bottom'>
        <span className='f-14px t-grey2'>{file.file.name}</span>
        <span className='f-14px t-grey2 t-right'>
          {formatPreviewPageLabel(file)}
        </span>
      </div>
    </div>
  );
};

export default ShippingDocumentPreview;
