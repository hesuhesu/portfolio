/** WebView에 safe-area CSS 변수 주입 스크립트 */
export function buildSafeAreaInjectScript(insets: {
  top: number;
  bottom: number;
  left: number;
  right: number;
}): string {
  const { top, bottom, left, right } = insets;
  return `
    (function () {
      var root = document.documentElement;
      root.style.setProperty('--app-safe-top', '${top}px');
      root.style.setProperty('--app-safe-bottom', '${bottom}px');
      root.style.setProperty('--safe-area-inset-top', '${top}px');
      root.style.setProperty('--safe-area-inset-bottom', '${bottom}px');
      root.style.setProperty('--safe-area-inset-left', '${left}px');
      root.style.setProperty('--safe-area-inset-right', '${right}px');
      root.dataset.appSafeAreaSource = 'rn';
      root.classList.add('in-app-webview');
    })();
    true;
  `;
}
