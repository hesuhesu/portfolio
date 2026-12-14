import { useQueryClient } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { useRef, useState } from 'react';
import ModalBtn from '../../../../../common/components/basic/ModalBtn';
import DisplayNumber from '../../../../../common/components/fields/number/DisplayNumber';
import { useFileUpload } from '../../../../../common/hooks/useFileUpload';
import { useModal } from '../../../../../common/hooks/useModal';
import { siteInfo } from '../../../../../common/state';

const ExcelUploadModal = () => {
  const site = useAtomValue(siteInfo);
  const qc = useQueryClient();

  const { handleModal, resetModal } = useModal();

  const [exFile, setExFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const { mutate: excelUpload } = useFileUpload({
    api: 'postMaterialExcelListApi',
  });
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleExcelUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleExcelFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (!file) return;

    setExFile(file);

    // 같은 파일 다시 선택 가능하도록 초기화
    e.target.value = '';
  };

  const downloadFileFromResponse = (res: any) => {
    const blob = new Blob([res.data], {
      type: res.headers['content-type'],
    });

    const url = window.URL.createObjectURL(blob);

    const disposition = res.headers['content-disposition'];
    let fileName = '업로드 결과.xlsx';

    if (disposition) {
      const match = disposition.match(/filename\*=UTF-8''(.+)/);
      if (match?.[1]) {
        fileName = decodeURIComponent(match[1]);
      }
    }

    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();

    window.URL.revokeObjectURL(url);
  };

  const handleExcelUpload = () => {
    if (!exFile) {
      handleModal({
        isOpen: true,
        contents: '업로드할 파일을 선택해주세요.',
        type: 'alert',
        depth: 2,
      });
      return;
    }
    excelUpload(
      {
        file: exFile,
        siteIds: [Number(site?.siteId)],
      },
      {
        onSuccess: (res) => {
          if (res?.status === 200) {
            // 실패 건수 (헤더)
            const failCount = Number(res.headers['x-fail-upload-count'] ?? 0);

            // 파일 다운로드
            downloadFileFromResponse(res);

            handleModal({
              isOpen: true,
              className: 'title_pr15',
              title: (
                <>
                  <span className='excel' />
                  업로드가 완료되었습니다.
                </>
              ),
              contents: (
                <>
                  결과지를 확인하세요.
                  <br />
                  업로드에 실패한 행은 <strong>'실패사유'</strong> 열에서
                  확인해주세요.
                  <br />
                  (등록실패 : <DisplayNumber value={failCount} /> 건)
                </>
              ),
              type: 'alert',
              depth: 2,
            });

            resetModal(1);
            qc.invalidateQueries({ queryKey: ['getMaterial'] });
            qc.invalidateQueries({ queryKey: ['getMaterialLatestUpdateList'] });
          }
        },
      },
    );
  };

  const uploadFile = (file: File) => {
    if (!file.name.match(/\.(xlsx|xls|xlsb)$/i)) {
      handleModal({
        isOpen: true,
        contents: '엑셀 파일(.xlsx, .xls, .xlsb)만 업로드 가능합니다.',
        type: 'alert',
        depth: 2,
      });
      return;
    }
    setExFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    uploadFile(file);
  };

  const handleClose = () => resetModal(1);

  const [num, setNum] = useState<number | null>(null);

  return (
    <>
      <section className='modal_body'>
        <span className='t-left flex_row lh-160 mb-16px'>
          1. 파일을 업로드 양식에 맞게 작성해주세요!
          <br />
          2. 카테고리1·2·3이 같으면 기존 품목 정보가 수정돼요!
          (카테고리·지급수량은 유지)
          <br />
          3. 업로드 완료 후 결과지를 확인하세요!
        </span>

        <span
          className={`file_upload_wrap ${isDragging ? 'dragging' : ''}`}
          onClick={handleExcelUploadClick}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <span>{exFile ? exFile.name : '업로드할 파일을 끌어오세요.'}</span>
        </span>
      </section>
      <footer className='modal_footer'>
        <div className='modal_bottom_btns_wrap'>
          <ModalBtn btnText={'취소'} className='line' onClick={handleClose} />
          <input
            ref={fileInputRef}
            type='file'
            accept='.xlsx,.xls,.xlsb'
            hidden
            onChange={handleExcelFileChange}
          />
          <ModalBtn
            btnText={'업로드'}
            className='color1'
            onClick={handleExcelUpload}
          />
        </div>
      </footer>
    </>
  );
};

export default ExcelUploadModal;
