/** `public/` 루트에 두는 정적 파일을 브라우저에서 저장 다운로드합니다. */
export function downloadPublicStaticFile(filename: string) {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const url = new URL(filename, window.location.origin + base).href;
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
