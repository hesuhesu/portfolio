/** PiP 녹음 세션 — 탭/페이지 이동 시 언마운트로 녹음 중단 방지 판단 */

type ConsultationSttInputTab = 'manual' | 'file' | 'record';

let pipOpen = false;
let recordingActive = false;
let sttInputTab: ConsultationSttInputTab = 'record';
let stopRecordingFn: (() => void) | null = null;
let toggleRecordingFn: (() => void) | null = null;

export const consultationRecordingSession = {
  setSttInputTab(tab: ConsultationSttInputTab) {
    sttInputTab = tab;
  },
  /** 현장상담 탭에서만 스트리밍 녹음 허용 */
  canStartStreamingRecording() {
    return sttInputTab === 'record';
  },
  setPipOpen(open: boolean) {
    pipOpen = open;
  },
  isPipOpen() {
    return pipOpen;
  },
  setRecordingActive(active: boolean) {
    recordingActive = active;
  },
  isRecordingActive() {
    return recordingActive;
  },
  registerStop(fn: (() => void) | null) {
    stopRecordingFn = fn;
  },
  requestStop() {
    stopRecordingFn?.();
  },
  registerToggle(fn: (() => void) | null) {
    toggleRecordingFn = fn;
  },
  requestToggle() {
    toggleRecordingFn?.();
  },
  /** 녹음 엔진 가동 중 Consultation 언마운트 시 stop 호출 생략 (탭·페이지 이동) */
  shouldPreserveOnUnmount() {
    return recordingActive;
  },
};
