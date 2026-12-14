import { useQueryClient } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { useRef, useState } from 'react';
import ModalBtn from '../../../../../common/components/basic/ModalBtn';
import DisplayNumber from '../../../../../common/components/fields/number/DisplayNumber';
import { useModal } from '../../../../../common/hooks/useModal';
import { siteInfo } from '../../../../../common/state';
import { bumpExpDashboard } from '../../../experience-dashboard/_local/expDashboardSync';
import { upsertExperienceMaterialsFromExcelUpload } from '../../_local/materialRegisterExperienceStore';
import {
  downloadExperienceMaterialUploadResultXlsx,
  parseExperienceMaterialRegisterExcel,
} from '../../_local/parseExperienceMaterialRegisterExcel';

const Q = ['expMaterialRegister'] as const;

/** 처리 중… UI가 그려진 뒤 동기 파싱이 돌도록 한 틱 양보 */
const yieldToUi = () =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, 0);
  });

const ExcelUploadModal = () => {
  const site = useAtomValue(siteInfo);
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();

  const [exFile, setExFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [busy, setBusy] = useState(false);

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

  const handleExcelUpload = async () => {
    if (!exFile) {
      handleModal({
        isOpen: true,
        contents: '업로드할 파일을 선택해주세요.',
        type: 'alert',
        depth: 2,
      });
      return;
    }

    const siteId = Number(site?.siteId);
    if (!siteId) {
      handleModal({
        isOpen: true,
        contents: '현장 정보를 확인할 수 없습니다.',
        type: 'alert',
        depth: 2,
      });
      return;
    }

    setBusy(true);
    await yieldToUi();

    let failCount = 0;
    try {
      const buf = await exFile.arrayBuffer();
      const parsed = parseExperienceMaterialRegisterExcel(buf, siteId);

      if (parsed.errorMessage) {
        handleModal({
          isOpen: true,
          contents: parsed.errorMessage,
          type: 'alert',
          depth: 2,
        });
        return;
      }

      if (!parsed.rows.length) {
        handleModal({
          isOpen: true,
          contents:
            '등록할 데이터 행이 없습니다. 빈 행만 있거나 형식을 확인해 주세요.',
          type: 'alert',
          depth: 2,
        });
        return;
      }

      const payloads = parsed.rows
        .filter((r) => r.success && r.payload)
        .map((r) => ({ ...r.payload!, isUpdate: r.isUpdate }));

      upsertExperienceMaterialsFromExcelUpload(siteId, payloads);

      downloadExperienceMaterialUploadResultXlsx(parsed.rows, parsed.colOffset);

      failCount = parsed.rows.filter((r) => !r.success).length;
    } catch {
      handleModal({
        isOpen: true,
        contents: '파일 처리 중 오류가 발생했습니다.',
        type: 'alert',
        depth: 2,
      });
      return;
    } finally {
      setBusy(false);
    }

    // 업로드 모달(unmount) 전에 setState 하지 않도록 — 닫은 뒤 성공 알림·캐시 갱신
    resetModal(1);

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
          결과 파일을 확인하세요.
          <br />
          업로드에 실패한 행은 <strong>'실패사유'</strong> 열에서 확인해주세요.
          <br />
          (등록실패 : <DisplayNumber value={failCount} /> 건)
        </>
      ),
      type: 'alert',
      depth: 2,
    });

    // 대량 목록 리렌더를 성공 모달 표시 이후로 미룸
    window.setTimeout(() => {
      qc.invalidateQueries({ queryKey: [...Q] });
      qc.invalidateQueries({ queryKey: ['expMatSearch'] });
      bumpExpDashboard();
      qc.invalidateQueries({ queryKey: ['expMaterialRequest'] });
      qc.invalidateQueries({ queryKey: ['expPurchase'] });
    }, 0);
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
          <ModalBtn
            btnText={'취소'}
            className='line'
            onClick={handleClose}
            disabled={busy}
          />
          <input
            ref={fileInputRef}
            type='file'
            accept='.xlsx,.xls,.xlsb'
            hidden
            onChange={handleExcelFileChange}
          />
          <ModalBtn
            btnText={busy ? '처리 중…' : '업로드'}
            className='color1'
            onClick={handleExcelUpload}
            disabled={busy}
          />
        </div>
      </footer>
    </>
  );
};

export default ExcelUploadModal;
