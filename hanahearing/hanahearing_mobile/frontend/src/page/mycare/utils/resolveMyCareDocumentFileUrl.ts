/** 문서함 첨부 파일 URL — /hanahearingFile/{domain}/{fileKey} */
export function resolveMyCareDocumentFileUrl(
  fileUrl: string | null | undefined,
): string | null {
  if (!fileUrl?.trim()) {
    return null;
  }
  if (fileUrl.startsWith('blob:') || fileUrl.startsWith('http')) {
    return fileUrl;
  }

  const base = (
    import.meta.env.VITE_FILE_SERVER_URL as string | undefined
  )?.replace(/\/$/, '');
  const path = fileUrl.replace(/^\//, '');
  return base ? `${base}/${path}` : fileUrl;
}

/** 원본 파일명 확장자 기준 미리보기 가능 여부 (fileKey URL에는 확장자 없음) */
export function isEmbeddableMyCareDocument(
  fileOrgName: string | null | undefined,
): boolean {
  const extension = fileOrgName?.split('.').pop()?.toLowerCase();
  if (!extension) {
    return false;
  }
  return ['pdf', 'png', 'jpg', 'jpeg', 'webp', 'gif'].includes(extension);
}
