import { useRef } from 'react';

type VoiceRecordingPhase = 'idle' | 'recording' | 'complete';

type ListeningRecordVoiceRecordingProps = {
  isRecording: boolean;
  hasRecording: boolean;
  elapsedSeconds: number;
  disabled?: boolean;
  /** STT·마이크 준비 중 — 정지 버튼으로 취소 가능 */
  isPreparing?: boolean;
  onStartRecording: () => void;
  onStopRecording: () => void;
  onRestartRecording: () => void;
  audioUrl?: string | null;
  /** true면 녹음 컨트롤만 렌더 (상위에서 라벨·타이머 처리) */
  embedded?: boolean;
  /** true면 더 크고 컬러가 강조된 박스로 렌더 */
  accent?: boolean;
};

function formatRecordingTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function getVoiceRecordingPhase(
  isRecording: boolean,
  hasRecording: boolean,
): VoiceRecordingPhase {
  if (isRecording) return 'recording';
  if (hasRecording) return 'complete';
  return 'idle';
}

/** 자유기술 음성 녹음 — listening_record7 퍼블 3단계 UI */
function ListeningRecordVoiceRecording({
  isRecording,
  hasRecording,
  elapsedSeconds,
  disabled = false,
  isPreparing = false,
  onStartRecording,
  onStopRecording,
  onRestartRecording,
  audioUrl,
  embedded = false,
  accent = false,
}: ListeningRecordVoiceRecordingProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const phase = getVoiceRecordingPhase(isRecording, hasRecording);
  const timerLabel = formatRecordingTime(elapsedSeconds);
  // accent: 컬러 강조된 큰 녹음 박스 클래스
  const boxClassName = accent ? 'voice_recording voice_recording--accent' : 'voice_recording';

  const handleReplay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    void audio.play();
  };

  const controls = (
    <>
      {phase === 'idle' ? (
        <button
          type="button"
          className={boxClassName}
          aria-label="녹음 시작"
          onClick={onStartRecording}
          disabled={disabled}
        >
          <span className="recording" aria-hidden="true" />
          <span className="placeholder">
            버튼을 눌러 음성을 녹음할 수 있습니다.
          </span>
        </button>
      ) : null}

      {phase === 'recording' ? (
        <button
          type="button"
          className={boxClassName}
          aria-label={isPreparing ? '녹음 준비 취소' : '녹음 종료'}
          onClick={onStopRecording}
          disabled={disabled}
        >
          <span className="recording stop" aria-hidden="true" />
          <span>{isPreparing ? '준비 중… (탭하면 취소)' : '녹음중'}</span>
        </button>
      ) : null}

      {phase === 'complete' ? (
        <article className={boxClassName}>
          <div className="flex_row_center g-11px">
            <button
              type="button"
              className="recording replay"
              aria-label="녹음 재생"
              onClick={handleReplay}
              disabled={!audioUrl}
            />
            <span>✓ 녹음 완료</span>
          </div>
          <button
            type="button"
            className="h-30px plr-14px br-4px fw-500 f-15px color1"
            onClick={onRestartRecording}
            disabled={disabled}
          >
            다시 녹음
          </button>
        </article>
      ) : null}

      {audioUrl ? (
        <audio ref={audioRef} src={audioUrl} hidden preload="metadata" />
      ) : null}
    </>
  );

  if (embedded) {
    return controls;
  }

  return (
    <label className="flex_col w-100 g-9px">
      <div className="flex_row_between_center">
        <span className="fw-600 lh-140 t-grey3">음성으로 남기기</span>
        <b
          className={`f-14px lh-140${phase === 'recording' ? ' t-red' : ''}`}
        >
          {timerLabel}
        </b>
      </div>

      {controls}
    </label>
  );
}

export default ListeningRecordVoiceRecording;
