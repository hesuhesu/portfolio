/**
 * @file 세번 파일 업로드 (더미)
 * @description 세번 유형 단일 파일 업로드 · 더미 목록
 * @see features/SebonFileUploadList.tsx
 * @see ShippingDocumentManagement.tsx — 선적서류 관리 하위 라우트
 */
import { MotionExclude, MotionPage } from '../../../common/animation-kit';
import SebonFileUploadList from './features/SebonFileUploadList';
import { useSebonFileUploadPage } from './hooks/useSebonFileUploadPage';

const SebonFileUpload = () => {
  const { rows, fileInputRef, handleUploadClick, handleFileChange } =
    useSebonFileUploadPage();

  return (
    <MotionPage>
      <MotionExclude>
        <h3 className='title mb-26px'>세번 파일 업로드</h3>
      </MotionExclude>

      <SebonFileUploadList
        rows={rows}
        fileInputRef={fileInputRef}
        onUploadClick={handleUploadClick}
        onFileChange={handleFileChange}
      />
    </MotionPage>
  );
};

export default SebonFileUpload;
