type DownloadPublicFileOptions = {
  /**
   * 기본 다운로드 파일명. 미지정 시 `fileName` 사용
   */
  downloadAs?: string;
  /**
   * fetch가 실패할 경우 새 탭으로 여는 fallback 사용 여부
   */
  openInNewTabFallback?: boolean;
};

/**
 * Vite의 `public/`에 있는 파일을 다운로드한다.
 *
 * - 배포 base 경로(`import.meta.env.BASE_URL`, 예: `/straumann/`)를 자동 반영한다.
 * - fetch → blob → a[download] 방식이라 현재 접속 프로토콜(http/https)과 무관하게 동작한다.
 * - fetch 실패 시 새 탭으로 여는 fallback을 제공한다.
 */
export async function downloadPublicFile(
  fileName: string,
  options: DownloadPublicFileOptions = {},
) {
  const { downloadAs = fileName, openInNewTabFallback = true } = options;

  const base = (import.meta as any).env?.BASE_URL ?? '/';
  const baseWithSlash = String(base).endsWith('/') ? String(base) : `${base}/`;

  // public 하위 파일은 base 경로 아래에 그대로 노출됨 (파일명에 공백/한글이 있을 수 있어 인코딩)
  const fileUrl = new URL(
    `${baseWithSlash}${encodeURIComponent(fileName)}`,
    window.location.origin,
  ).toString();

  try {
    const res = await fetch(fileUrl, { cache: 'no-store' });
    if (!res.ok) throw new Error(`Failed to fetch public file: ${res.status}`);

    const blob = await res.blob();
    const blobUrl = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = downloadAs;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(blobUrl);
  } catch (e) {
    if (openInNewTabFallback) {
      window.open(fileUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    throw e;
  }
}

