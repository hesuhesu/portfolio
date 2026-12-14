/**
 * @file 세번 파일 업로드 더미 목록 데이터
 * @description API 연동 전 화면 검증용 — 파일 유형은 세번(단일 파일)
 */

export type SebonFileUploadRow = {
  id: string;
  fileName: string;
  /** 파일 유형 고정값 */
  fileType: '세번';
  uploadedAt: string;
  status: '대기' | '완료';
};

/** 더미 테이블 초기 행 */
export const INITIAL_SEBON_FILE_UPLOAD_ROWS: SebonFileUploadRow[] = [
  {
    id: '1',
    fileName: 'SEBON_260301.xlsx',
    fileType: '세번',
    uploadedAt: '2026-03-18 14:22',
    status: '완료',
  },
  {
    id: '2',
    fileName: 'SEBON_260302.xlsx',
    fileType: '세번',
    uploadedAt: '2026-03-19 09:10',
    status: '완료',
  },
];
