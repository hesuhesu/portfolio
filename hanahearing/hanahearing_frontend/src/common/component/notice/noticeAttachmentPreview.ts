import { isPreviewableFile } from '../../utils/fileExtensionUtils';

/** 공지 첨부파일 미리보기 대상 여부(PDF·이미지) */
export function isPreviewableNoticeAttachment(fileName: string): boolean {
  return isPreviewableFile(fileName);
}

/** 공지 첨부파일 공개 URL */
export function buildNoticeAttachmentFileUrl(fileKey: string): string {
  return `${process.env.REACT_APP_FILE_SERVER_URL}/notices/${fileKey}`;
}
