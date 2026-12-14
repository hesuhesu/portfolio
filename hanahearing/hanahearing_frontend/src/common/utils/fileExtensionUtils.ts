import { isPdfFile } from './pdfUtils';

/** 브라우저 img 미리보기 허용 확장자 — order 모달(InnerEar/EarMold)과 동일 목록 */
export const IMAGE_FILE_EXTENSIONS = [
  'jpg',
  'jpeg',
  'png',
  'gif',
  'bmp',
  'webp',
] as const;

/** 파일명에서 확장자 추출(소문자) */
export function getFileExtension(fileName: string): string {
  return fileName.split('.').pop()?.toLowerCase() ?? '';
}

/** 이미지 파일 여부 */
export function isImageFile(fileName: string): boolean {
  const extension = getFileExtension(fileName);
  return (IMAGE_FILE_EXTENSIONS as readonly string[]).includes(extension);
}

/** PDF·이미지 미리보기 가능 여부 */
export function isPreviewableFile(fileName: string): boolean {
  return isPdfFile(fileName) || isImageFile(fileName);
}
