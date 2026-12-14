import { atom } from 'jotai';

export const CONSULTATION_RECORDING_BAR_COUNT = 5;
export const CONSULTATION_RECORDING_IDLE_BAR_LEVEL = 0.12;

/** PiP·인라인 위젯 막대 — 조용할 때 최소 높이 */
export function createIdleAudioBarLevels(): number[] {
  return Array(CONSULTATION_RECORDING_BAR_COUNT).fill(
    CONSULTATION_RECORDING_IDLE_BAR_LEVEL,
  );
}

/** 상담 스트리밍 녹음 PiP UI — App 레벨 위젯과 Consultation 간 공유 */
export type ConsultationRecordingUiState = {
  visible: boolean;
  isActive: boolean;
  isConnecting: boolean;
  elapsedSec: number;
  customerName: string;
  /** 0~1, 마이크 AnalyserNode 기반 실시간 레벨 */
  audioBarLevels: number[];
};

export const consultationRecordingUiAtom = atom<ConsultationRecordingUiState>({
  visible: false,
  isActive: false,
  isConnecting: false,
  elapsedSec: 0,
  customerName: '',
  audioBarLevels: createIdleAudioBarLevels(),
});

/** DetailMiddle 등 — 오디오 막대(60fps) 갱신과 분리해 visible만 구독 */
export const consultationRecordingVisibleAtom = atom(
  (get) => get(consultationRecordingUiAtom).visible,
);
