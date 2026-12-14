/** RN WebView 등 앱 내 브라우저 여부 */
export function isInAppWebView(): boolean {
  const ua = navigator.userAgent;
  return (
    /webview-ua/i.test(ua) ||
    /ReactNativeWebView/i.test(ua) ||
    (/\bwv\b/i.test(ua) && /Android/i.test(ua))
  );
}

function readVisualViewportInsets(): { top: number; bottom: number } {
  const vv = window.visualViewport;
  if (!vv) {
    return { top: 0, bottom: 0 };
  }

  const top = Math.max(0, Math.round(vv.offsetTop));
  const bottom = Math.max(
    0,
    Math.round(window.innerHeight - vv.height - vv.offsetTop),
  );

  return { top, bottom };
}

/** Android WebView — env(safe-area-inset-*) 미지원 시 CSS 변수 주입 */
export function applyWebViewSafeArea(): void {
  if (!isInAppWebView()) return;

  const root = document.documentElement;
  root.classList.add('in-app-webview');

  // RN WebView inject가 이미 넣은 inset은 visualViewport 추정으로 덮지 않음
  if (root.dataset.appSafeAreaSource === 'rn') {
    return;
  }

  const { top, bottom } = readVisualViewportInsets();
  root.style.setProperty('--app-safe-top', `${top}px`);
  root.style.setProperty('--app-safe-bottom', `${bottom}px`);
}

/** 앱 기동 시·회전·뷰포트 변경 시 safe area 갱신 */
export function initWebViewSafeArea(): void {
  applyWebViewSafeArea();

  window.addEventListener('resize', applyWebViewSafeArea);
  window.addEventListener('orientationchange', applyWebViewSafeArea);

  const vv = window.visualViewport;
  if (!vv) return;

  vv.addEventListener('resize', applyWebViewSafeArea);
  vv.addEventListener('scroll', applyWebViewSafeArea);
}
