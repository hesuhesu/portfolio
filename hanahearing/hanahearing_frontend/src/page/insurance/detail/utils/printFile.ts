// 단일/다중 출력에서 공통으로 사용하는 PDF 출력 유틸.
export const printFile = async (fileUrl: string) => {
  try {
    const res = await fetch(fileUrl);
    if (!res.ok) throw new Error('파일을 불러올 수 없습니다.');
    const blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);

    await new Promise<void>((resolve) => {
      const iframe = document.createElement('iframe');
      iframe.style.position = 'fixed';
      iframe.style.width = '0';
      iframe.style.height = '0';
      iframe.style.border = '0';
      iframe.src = blobUrl;

      document.body.appendChild(iframe);

      let resolved = false;
      const cleanupAndResolve = () => {
        if (resolved) return;
        resolved = true;
        window.removeEventListener('focus', handleWindowFocus);
        window.removeEventListener('visibilitychange', handleVisibilityChange);
        if (document.body.contains(iframe)) {
          document.body.removeChild(iframe);
        }
        URL.revokeObjectURL(blobUrl);
        resolve();
      };

      const handleWindowFocus = () => {
        window.setTimeout(cleanupAndResolve, 150);
      };
      const handleVisibilityChange = () => {
        if (document.visibilityState === 'visible') {
          window.setTimeout(cleanupAndResolve, 150);
        }
      };

      iframe.onload = () => {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
        window.addEventListener('focus', handleWindowFocus, { once: true });
        window.addEventListener('visibilitychange', handleVisibilityChange);
        iframe.contentWindow!.onafterprint = cleanupAndResolve;
        window.setTimeout(cleanupAndResolve, 60000);
      };
    });
  } catch {
    alert('문서를 불러오는 데 실패했습니다.');
  }
};
