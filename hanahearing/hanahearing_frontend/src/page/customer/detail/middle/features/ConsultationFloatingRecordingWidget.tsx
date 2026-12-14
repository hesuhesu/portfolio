/** 상담 자동녹음 — Chrome Document PiP(Tiro형) 위젯 */
import { useCallback, useEffect, useRef } from 'react';
import type { MutableRefObject } from 'react';
import { consultationRecordingSession } from '../utils/consultationRecordingSession';
import { CONSULTATION_RECORDING_IDLE_BAR_LEVEL } from '../state/consultationRecordingUiAtom';

const WIDGET_WIDTH = 140;
const WIDGET_HEIGHT = 48;
const PIP_WINDOW_WIDTH = 152;
const PIP_WINDOW_HEIGHT = 182;
const WIDGET_RADIUS = 14;
const PIP_BARS_HTML = `
  <span class="tiro-bar"></span>
  <span class="tiro-bar"></span>
  <span class="tiro-bar"></span>
  <span class="tiro-bar"></span>
  <span class="tiro-bar"></span>
`;

function getAnosLogoUrl() {
  const base = process.env.PUBLIC_URL ?? '';
  return `${window.location.origin}${base}/logo_anos.svg`;
}

function buildPipWidgetHtml(logoUrl: string) {
  return `
  <div class="pip-shell">
    <p class="pip-customer-name" id="pipCustomerName"></p>
    <div class="pip-status-row">
      <span class="pip-rec-dot" id="pipRecDot" aria-hidden="true"></span>
      <span class="pip-status-label" id="pipStatusLabel">전사중</span>
      <span class="pip-meta-time" id="pipElapsed">00:00</span>
    </div>
    <div class="tiro-root">
      <button type="button" class="tiro-widget pip-return-btn" id="pipReturnBtn" title="상담 화면으로 돌아가기" aria-label="상담 화면으로 돌아가기">
        <span class="tiro-body pip-body">
          <span class="tiro-logo"><img class="tiro-logo-img" src="${logoUrl}" alt="" /></span>
          <span class="tiro-bars is-live" id="pipBars" aria-hidden="true">${PIP_BARS_HTML}</span>
        </span>
      </button>
    </div>
    <p class="pip-hint">클릭하면 상담 화면으로</p>
    <button type="button" class="tiro-stop-btn pip-stop-btn" id="pipToggleBtn">정지</button>
  </div>
`;
}

const WIDGET_STYLES = `
  .tiro-widget {
    width: ${WIDGET_WIDTH}px;
    height: ${WIDGET_HEIGHT}px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: ${WIDGET_RADIUS}px;
    background: linear-gradient(145deg, #343a46 0%, #252932 100%);
    color: #fff;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    cursor: pointer;
    padding: 0;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.32);
    transition: transform 0.15s ease, box-shadow 0.15s ease;
  }
  .tiro-widget:hover {
    transform: translateY(-1px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.36);
  }
  .tiro-widget:focus-visible {
    outline: 2px solid rgba(255, 255, 255, 0.45);
    outline-offset: 2px;
  }
  .tiro-handle {
    width: 24px;
    height: 3px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.22);
    margin: 4px auto 1px;
    flex-shrink: 0;
  }
  .tiro-body {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 12px 7px;
  }
  .tiro-body.pip-body {
    padding: 0 12px;
    justify-content: center;
  }
  .tiro-logo {
    width: 26px;
    height: 26px;
    border-radius: 9px;
    background: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.18);
    overflow: hidden;
  }
  .tiro-logo-img {
    width: 18px;
    height: 18px;
    display: block;
    object-fit: contain;
  }
  .tiro-bars {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 3px;
    height: 20px;
    min-width: 0;
    flex: 1;
  }
  .tiro-bar {
    width: 3px;
    height: 14px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.88);
    transform-origin: center bottom;
    animation: tiro-bar-wave 0.85s ease-in-out infinite;
  }
  .tiro-bars.is-live .tiro-bar {
    animation: none;
    transition: transform 0.07s ease-out, opacity 0.07s ease-out;
  }
  .tiro-bar:nth-child(1) { animation-delay: 0s; }
  .tiro-bar:nth-child(2) { animation-delay: 0.12s; }
  .tiro-bar:nth-child(3) { animation-delay: 0.24s; }
  .tiro-bar:nth-child(4) { animation-delay: 0.16s; }
  .tiro-bar:nth-child(5) { animation-delay: 0.08s; }
  @keyframes tiro-bar-wave {
    0%, 100% { transform: scaleY(0.35); opacity: 0.55; }
    50% { transform: scaleY(1); opacity: 1; }
  }
  .tiro-dots {
    display: flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
  }
  .tiro-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.92);
    transform: scale(1);
    transition: transform 0.12s ease, opacity 0.12s ease;
  }
  .tiro-panel {
    position: absolute;
    right: 0;
    bottom: calc(100% + 8px);
    min-width: 220px;
    padding: 14px 16px;
    border-radius: 14px;
    background: #fff;
    border: 1px solid #e5e8ed;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.14);
    z-index: 2;
    color: #222;
    cursor: default;
  }
  .tiro-panel-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .tiro-panel-row + .tiro-panel-row {
    margin-top: 10px;
  }
  .tiro-panel-title {
    font-size: 14px;
    font-weight: 600;
  }
  .tiro-panel-label {
    font-size: 12px;
    color: #666;
  }
  .tiro-panel-time {
    font-size: 14px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .tiro-badge {
    font-size: 11px;
    font-weight: 700;
    color: #1d2e5d;
    background: #e8edf7;
    border-radius: 999px;
    padding: 2px 8px;
  }
  .tiro-stop-btn {
    width: 100%;
    border: 1px solid rgba(255, 255, 255, 0.22);
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.95);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: -0.01em;
    padding: 9px 12px;
    cursor: pointer;
    transition: background 0.15s ease, transform 0.12s ease;
  }
  .tiro-stop-btn:hover {
    background: rgba(255, 255, 255, 0.16);
  }
  .tiro-stop-btn:active {
    transform: scale(0.98);
  }
  .tiro-panel .tiro-stop-btn {
    margin-top: 12px;
    border: 1px solid #1d2e5d;
    background: #1d2e5d;
    color: #fff;
  }
  .tiro-panel .tiro-stop-btn:hover {
    background: #2a4078;
  }
  .pip-stop-btn {
    border-color: rgba(255, 255, 255, 0.28);
    background: rgba(255, 255, 255, 0.14);
  }
  .pip-stop-btn:hover {
    background: rgba(255, 255, 255, 0.22);
  }
  .tiro-root {
    position: relative;
    display: inline-flex;
    align-items: flex-end;
    justify-content: flex-end;
    overflow: visible;
  }
`;

/** PiP 창 전용 — 메인 <style>에 주입 금지 */
const PIP_SHELL_STYLES = `
  html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: #16181d;
  }
  body {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: flex-start;
    gap: 0;
    padding: 8px 10px 10px;
    box-sizing: border-box;
    font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
  }
  .pip-shell {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 5px;
    flex: 1;
    min-height: 0;
  }
  .pip-customer-name {
    margin: 0;
    padding: 0 2px;
    color: rgba(255, 255, 255, 0.92);
    font-size: 12px;
    font-weight: 600;
    line-height: 1.2;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .pip-status-row {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 6px;
    padding: 0 2px;
    min-height: 16px;
  }
  .pip-rec-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #0fa76b;
    flex-shrink: 0;
    animation: pip-rec-pulse 1.5s ease infinite;
  }
  .pip-status-label {
    color: rgba(255, 255, 255, 0.86);
    font-size: 11px;
    font-weight: 500;
    margin-right: auto;
  }
  .pip-rec-dot.is-connecting {
    background: #94a3b8;
    animation: pip-rec-blink 0.9s ease infinite;
  }
  .pip-rec-dot.is-paused {
    background: #f7c948;
    animation: none;
    box-shadow: none;
  }
  @keyframes pip-rec-pulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(15, 167, 107, 0.45); }
    50% { box-shadow: 0 0 0 4px rgba(15, 167, 107, 0); }
  }
  @keyframes pip-rec-blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.35; }
  }
  .pip-meta-time {
    font-weight: 700;
    font-size: 13px;
    font-variant-numeric: tabular-nums;
    color: rgba(255, 255, 255, 0.95);
  }
  .pip-return-btn {
    width: 100%;
    height: 44px;
  }
  .pip-hint {
    margin: 0;
    padding: 0;
    line-height: 1.2;
    text-align: center;
    font-size: 10px;
    color: rgba(255, 255, 255, 0.42);
    letter-spacing: -0.01em;
  }
  .pip-stop-btn {
    width: 100%;
    flex-shrink: 0;
    margin-top: 1px;
  }
`;

function formatElapsed(sec: number) {
  const mm = Math.floor(sec / 60)
    .toString()
    .padStart(2, '0');
  const ss = Math.floor(sec % 60)
    .toString()
    .padStart(2, '0');
  return `${mm}:${ss}`;
}

function isDocumentPipSupported() {
  return typeof window.documentPictureInPicture?.requestWindow === 'function';
}

function mountPipShell(pipWindow: Window) {
  const doc = pipWindow.document;
  doc.open();
  doc.write(`<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="utf-8" />
  <title>ANOS</title>
  <style>${WIDGET_STYLES}${PIP_SHELL_STYLES}</style>
</head>
<body>${buildPipWidgetHtml(getAnosLogoUrl())}</body>
</html>`);
  doc.close();
}

function syncPipAudioBars(pipWindow: Window, levels: number[]) {
  const bars = pipWindow.document.querySelectorAll(
    '.tiro-bars.is-live .tiro-bar',
  );
  bars.forEach((bar, index) => {
    const level = levels[index] ?? CONSULTATION_RECORDING_IDLE_BAR_LEVEL;
    const el = bar as HTMLElement;
    el.style.transform = `scaleY(${level})`;
    el.style.opacity = String(0.45 + level * 0.55);
  });
}

function syncPipContent(
  pipWindow: Window,
  customerName: string,
  isActive: boolean,
  elapsedSec: number,
  isConnecting: boolean,
  audioBarLevels: number[],
) {
  const nameEl = pipWindow.document.getElementById('pipCustomerName');
  const statusEl = pipWindow.document.getElementById('pipStatusLabel');
  const elapsedEl = pipWindow.document.getElementById('pipElapsed');
  const recDotEl = pipWindow.document.getElementById('pipRecDot');
  const toggleEl = pipWindow.document.getElementById(
    'pipToggleBtn',
  ) as HTMLButtonElement | null;
  if (nameEl) {
    nameEl.textContent = customerName || '-';
  }
  if (statusEl) {
    statusEl.textContent = isActive ? '전사중' : '전사중지';
  }
  if (elapsedEl) {
    elapsedEl.textContent = formatElapsed(elapsedSec);
  }
  if (recDotEl) {
    recDotEl.classList.toggle('is-connecting', isConnecting);
    recDotEl.classList.toggle('is-paused', !isActive && !isConnecting);
  }
  if (toggleEl) {
    toggleEl.textContent = isActive ? '정지' : '시작';
  }
  syncPipAudioBars(pipWindow, audioBarLevels);
}

function wirePipActions(
  pipWindow: Window,
  onReturn: () => void,
  onToggle: () => void,
) {
  pipWindow.document
    .getElementById('pipReturnBtn')
    ?.addEventListener('click', onReturn);
  pipWindow.document
    .getElementById('pipToggleBtn')
    ?.addEventListener('click', (event) => {
      event.stopPropagation();
      onToggle();
    });
}

function closePipWindow(pipRef: MutableRefObject<Window | null>) {
  if (pipRef.current && !pipRef.current.closed) {
    pipRef.current.close();
  }
  pipRef.current = null;
}

function closeDocumentPipIfAny() {
  try {
    window.documentPictureInPicture?.window?.close();
  } catch {
    // ignore
  }
}

export type ConsultationFloatingRecordingWidgetProps = {
  visible: boolean;
  isActive: boolean;
  isConnecting: boolean;
  elapsedSec: number;
  customerName: string;
  audioBarLevels: number[];
  onToggle: () => void;
};

/** 녹음 시작 시 Document PiP — Chrome 전용 (우하단 인라인 폴백 미사용) */
export function ConsultationFloatingRecordingWidget({
  visible,
  isActive,
  isConnecting,
  elapsedSec,
  customerName,
  audioBarLevels,
  onToggle,
}: ConsultationFloatingRecordingWidgetProps) {
  const pipRef = useRef<Window | null>(null);
  const pipOpenRef = useRef(false);
  const pipDismissedRef = useRef(false);
  const onToggleRef = useRef(onToggle);
  const returnToMainRef = useRef<() => void>(() => {});
  const openPipRef = useRef<() => Promise<void>>(async () => {});

  onToggleRef.current = onToggle;

  const closePip = useCallback(() => {
    closePipWindow(pipRef);
    closeDocumentPipIfAny();
    pipOpenRef.current = false;
    consultationRecordingSession.setPipOpen(false);
  }, []);

  const focusMainWindow = useCallback(() => {
    const tryFocus = () => {
      try {
        window.focus();
      } catch {
        // ignore
      }
    };
    tryFocus();
    requestAnimationFrame(tryFocus);
    window.setTimeout(tryFocus, 0);
    window.setTimeout(tryFocus, 100);
  }, []);

  const returnToMainPage = useCallback(() => {
    pipDismissedRef.current = true;
    focusMainWindow();
    closePip();
  }, [closePip, focusMainWindow]);

  returnToMainRef.current = returnToMainPage;

  const openPipWidget = useCallback(async () => {
    if (!visible || !isDocumentPipSupported()) {
      return;
    }
    if (pipOpenRef.current) {
      return;
    }

    closePip();

    try {
      const pipWindow = await window.documentPictureInPicture!.requestWindow({
        width: PIP_WINDOW_WIDTH,
        height: PIP_WINDOW_HEIGHT,
        preferInitialWindowPlacement: false,
      });

      mountPipShell(pipWindow);
      syncPipContent(
        pipWindow,
        customerName,
        isActive,
        elapsedSec,
        isConnecting,
        audioBarLevels,
      );
      wirePipActions(
        pipWindow,
        () => returnToMainRef.current(),
        () => onToggleRef.current(),
      );

      pipWindow.addEventListener('pagehide', () => {
        if (pipRef.current !== pipWindow) {
          return;
        }
        pipRef.current = null;
        pipOpenRef.current = false;
        consultationRecordingSession.setPipOpen(false);
        if (visible && !pipDismissedRef.current) {
          void openPipRef.current();
        }
      });

      pipRef.current = pipWindow;
      pipOpenRef.current = true;
      consultationRecordingSession.setPipOpen(true);
      pipDismissedRef.current = false;
    } catch {
      pipOpenRef.current = false;
      consultationRecordingSession.setPipOpen(false);
    }
  }, [
    audioBarLevels,
    closePip,
    customerName,
    elapsedSec,
    isActive,
    isConnecting,
    visible,
  ]);

  openPipRef.current = openPipWidget;

  useEffect(() => {
    if (!visible) {
      pipDismissedRef.current = false;
      closePip();
      return;
    }

    pipDismissedRef.current = false;
    if (isDocumentPipSupported()) {
      void openPipRef.current();
    }
  }, [visible, closePip]);

  useEffect(() => {
    if (!visible || !pipOpenRef.current) {
      return;
    }
    const pipWindow = pipRef.current;
    if (!pipWindow || pipWindow.closed) {
      return;
    }
    syncPipContent(
      pipWindow,
      customerName,
      isActive,
      elapsedSec,
      isConnecting,
      audioBarLevels,
    );
  }, [
    visible,
    customerName,
    isActive,
    elapsedSec,
    isConnecting,
    audioBarLevels,
  ]);

  useEffect(() => {
    if (!visible) {
      return;
    }

    const onVisibilityChange = () => {
      if (document.hidden) {
        pipDismissedRef.current = false;
        void openPipRef.current();
        return;
      }
      if (pipOpenRef.current) {
        focusMainWindow();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () =>
      document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [visible, focusMainWindow]);

  useEffect(() => {
    return () => closePip();
  }, [closePip]);

  return null;
}
