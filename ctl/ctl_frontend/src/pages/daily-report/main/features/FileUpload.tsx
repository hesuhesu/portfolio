/**
 * @file 데일리 리포트 — 엑셀 단일 파일 선택·업로드
 * @description .xlsx/.xls 1건 선택 후 업로드 시 즉시 저장(전송) API 호출
 * @see FileUploadResult.tsx — 업로드 안내 패널
 * @apis POST /api/daily/upload
 */
import { useCallback, useRef, useState } from 'react';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import { useModal } from '../../../../common/hooks/useModal';
import { EXCEL_ACCEPT, isExcelFile } from '../../../../common/utils/excelFile';

const INVALID_EXCEL_MESSAGE = '엑셀 파일(.xls, .xlsx)만 업로드할 수 있습니다.';
const MODAL_DEPTH = 1;

const FileUpload = ({
  onUpload,
  isUploading = false,
}: {
  /** 선택 파일 → 즉시 저장(전송) */
  onUpload: (file: File) => void;
  isUploading?: boolean;
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { handleModal, errorModal } = useModal();

  const [file, setFile] = useState<File | null>(null);

  const showInvalidFileAlert = useCallback(() => {
    handleModal({
      isOpen: true,
      type: 'alert',
      contents: INVALID_EXCEL_MESSAGE,
      depth: MODAL_DEPTH + 1,
    });
  }, [handleModal]);

  /** FileList 첫 항목만 반영 — 다중 선택·드롭 시에도 1건만 유지 */
  const applySelectedFile = useCallback(
    (fileList: FileList | null) => {
      if (!fileList?.length) return;

      const picked = fileList[0];
      if (!isExcelFile(picked)) {
        showInvalidFileAlert();
        return;
      }

      setFile(picked);
    },
    [showInvalidFileAlert],
  );

  const handleSelectClick = () => {
    fileInputRef.current?.click();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    applySelectedFile(e.target.files);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    applySelectedFile(e.dataTransfer.files);
  };

  const handleRemoveFile = () => {
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  /** 업로드 = 즉시 저장(전송). 성공 시 부모 onUploaded에서 선택 파일 초기화 */
  const handleUpload = () => {
    if (!file) {
      errorModal('업로드할 파일을 선택해 주세요.', MODAL_DEPTH + 1);
      return;
    }

    onUpload(file);
  };

  /* ——— 기존 3단계(preview → 전송)용 mode 연동 — 보관
  const FileUpload = ({
    mode,
    onUpload,
  }: {
    mode: 1 | 2 | 3;
    onUpload: (file: File) => void;
  }) => {
    // ...
    // mode 3 포함 — 부모에서 previewSession 증가·mode 2 전환 처리
    onUpload(file);
    // disabled={!file || mode === 2}
  };
  ——— */

  return (
    <section className='contents_sec maxw-628px h-stretch'>
      <div className='contents_header'>
        <p className='c_header_title'>파일 업로드</p>
      </div>
      <div className='contents_sec_main'>
        <article
          className='file_upload_wrap mb-19px'
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
        >
          <span>파일을 업로드하세요.</span>
          <TotalBtn
            btnText='파일 선택'
            className='line h-26px ml-16px'
            onClick={handleSelectClick}
            disabled={isUploading}
          />
          <input
            ref={fileInputRef}
            type='file'
            accept={EXCEL_ACCEPT}
            aria-hidden
            style={{ display: 'none' }}
            onChange={handleInputChange}
          />
        </article>
        <div className='flex_row_between'>
          <ul className='flex_row_center_wrap g-10px flex-1 w-100'>
            {file && (
              <li className='upload_file_item w-fit'>
                <span className='file_name'>{file.name}</span>
                <button
                  type='button'
                  className='file_del_btn'
                  aria-label='첨부파일 제거'
                  onClick={handleRemoveFile}
                  disabled={isUploading}
                />
              </li>
            )}
          </ul>
          <div className='flex_end'>
            <TotalBtn
              btnText={isUploading ? '업로드 중…' : '업로드'}
              className='color1'
              disabled={!file || isUploading}
              onClick={handleUpload}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FileUpload;
