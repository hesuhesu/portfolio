import { useFileDownload } from '@/common/hooks/useFileDownloadFeedback';
import { resolveMyCareDocumentFileUrl } from './resolveMyCareDocumentFileUrl';
import type { MyCareDocumentItem } from '../model/mycareDocumentTypes';

function buildMyCareDocumentFileName(document: MyCareDocumentItem): string {
  return (
    document.fileOrgName?.trim() || `${document.title || 'document'}.pdf`
  );
}

/** 서류 파일 다운로드 — 전역 로딩·결과 모달(useFileDownload) */
export function useDownloadMyCareDocument() {
  const { downloadFile, isDownloading } = useFileDownload();

  const downloadDocument = async (document: MyCareDocumentItem) => {
    const url = resolveMyCareDocumentFileUrl(document.fileUrl);
    await downloadFile(url ?? '', buildMyCareDocumentFileName(document));
  };

  return {
    downloadDocument,
    isDownloading,
  };
}
