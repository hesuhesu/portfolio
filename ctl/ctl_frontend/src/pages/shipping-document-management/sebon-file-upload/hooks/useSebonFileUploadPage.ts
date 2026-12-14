/**
 * @file 세번 파일 업로드 페이지 hook
 * @description 더미 목록 · 단일 파일 선택 업로드 (모달 없음)
 * @see pages/shipping-document-management/declaration-upload — 업로드 버튼 패턴
 * @see SebonFileUpload.tsx
 */
import { useCallback, useRef, useState } from 'react';
import { useModal } from '../../../../common/hooks/useModal';
import {
  INITIAL_SEBON_FILE_UPLOAD_ROWS,
  type SebonFileUploadRow,
} from './sebonFileUploadDummyData';

const MODAL_DEPTH = 1;

const formatUploadedAt = () => {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, '0');

  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
};

/** 더미 목록·단일 파일 업로드 */
export const useSebonFileUploadPage = () => {
  const { alertModal } = useModal();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [rows, setRows] = useState<SebonFileUploadRow[]>(
    INITIAL_SEBON_FILE_UPLOAD_ROWS,
  );

  const handleUploadClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file) return;

      const nextRow: SebonFileUploadRow = {
        id: String(Date.now()),
        fileName: file.name,
        fileType: '세번',
        uploadedAt: formatUploadedAt(),
        status: '완료',
      };

      setRows((prev) => [nextRow, ...prev]);
      alertModal('세번 파일이 업로드되었습니다.', MODAL_DEPTH);
    },
    [alertModal],
  );

  return {
    rows,
    fileInputRef,
    handleUploadClick,
    handleFileChange,
  };
};
