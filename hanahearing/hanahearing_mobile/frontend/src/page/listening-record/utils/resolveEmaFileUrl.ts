/** EMA 첨부 파일 URL — CommonFileController(mo_ema/{fileKey}) 기준으로 변환 */
export function resolveEmaFileUrl(
  fileUrl: string | null | undefined,
): string | null {
  if (!fileUrl?.trim()) {
    return null;
  }

  const trimmed = fileUrl.trim();
  if (trimmed.startsWith('blob:') || trimmed.startsWith('http')) {
    return trimmed;
  }

  // 서버 절대 경로·file:// — file_key 추출 후 hanahearingFile/mo_ema 로 변환
  const absolutePath = trimmed
    .replace(/^file:\/\//, '')
    .replace(/^\//, '');
  if (absolutePath.startsWith('data/') || absolutePath.includes('/ema/')) {
    const lastSegment = absolutePath.split('/').pop()?.trim() ?? '';
    const fileKey = lastSegment.replace(/\.[^.]+$/, '');
    if (fileKey) {
      const base = (
        import.meta.env.VITE_FILE_SERVER_URL as string | undefined
      )?.replace(/\/$/, '');
      return base ? `${base}/mo_ema/${fileKey}` : trimmed;
    }
  }

  const base = (
    import.meta.env.VITE_FILE_SERVER_URL as string | undefined
  )?.replace(/\/$/, '');
  if (!base) {
    return trimmed;
  }

  const withoutHanahearingFilePrefix = trimmed
    .replace(/^\/?hanahearingFile\/?/, '')
    .replace(/^\//, '');

  if (withoutHanahearingFilePrefix.startsWith('mo_ema/')) {
    return `${base}/${withoutHanahearingFilePrefix}`;
  }

  // 레거시: file_url + file_key + ext (예: ema/20260709/센터/1/파일명.wav)
  if (withoutHanahearingFilePrefix.startsWith('ema/')) {
    const lastSegment =
      withoutHanahearingFilePrefix.split('/').pop()?.trim() ?? '';
    const fileKey = lastSegment.replace(/\.[^.]+$/, '');
    if (fileKey) {
      return `${base}/mo_ema/${fileKey}`;
    }
  }

  if (!withoutHanahearingFilePrefix.includes('/')) {
    return `${base}/mo_ema/${withoutHanahearingFilePrefix}`;
  }

  return `${base}/${withoutHanahearingFilePrefix}`;
}
