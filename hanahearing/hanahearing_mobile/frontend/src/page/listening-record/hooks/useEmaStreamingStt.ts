import { useCallback, useEffect, useRef, useState } from 'react';
import { postEmaCommentRefineApi } from '@/api/ema';
import {
  emaStreamingSttEngine,
  type EmaStreamingSttBridge,
} from '../utils/emaStreamingSttEngine';
import { COMMENT_MAX_LENGTH } from '../utils/mergeSttIntoComment';

/** final STT 후 Haiku debounce — 말 멈춤 감지용 */
const LIVE_REFINE_DEBOUNCE_MS = 1_500;
const MIN_TRANSCRIPT_CHARS_FOR_REFINE = 5;

type UseEmaStreamingSttOptions = {
  onTranscriptChange: (text: string) => void;
};

/** EMA 자유기술 — 실시간 STT + 녹음 중·종료 후 Haiku 보정 */
export function useEmaStreamingStt({
  onTranscriptChange,
}: UseEmaStreamingSttOptions) {
  const [isRecording, setIsRecording] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isMicActive, setIsMicActive] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isRefining, setIsRefining] = useState(false);

  const onTranscriptChangeRef = useRef(onTranscriptChange);
  onTranscriptChangeRef.current = onTranscriptChange;
  const audioUrlRef = useRef<string | null>(null);
  const isRecordingRef = useRef(false);
  const refineSeqRef = useRef(0);
  const liveRefineTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  /** 마지막으로 Haiku에 보낸 STT 원문 — 중복 호출 방지 */
  const lastRefinedSourceRef = useRef('');
  const refineInFlightRef = useRef(false);
  const queuedRefineRef = useRef(false);
  const activeRefineCountRef = useRef(0);

  const revokeAudioUrl = useCallback(() => {
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }
    setAudioUrl(null);
  }, []);

  const setRefiningUi = useCallback((active: boolean) => {
    if (active) {
      activeRefineCountRef.current += 1;
      setIsRefining(true);
      return;
    }
    activeRefineCountRef.current = Math.max(
      0,
      activeRefineCountRef.current - 1,
    );
    if (activeRefineCountRef.current === 0) {
      setIsRefining(false);
    }
  }, []);

  const cancelLiveRefineSchedule = useCallback(() => {
    if (liveRefineTimerRef.current) {
      clearTimeout(liveRefineTimerRef.current);
      liveRefineTimerRef.current = null;
    }
  }, []);

  const invalidateRefineRequests = useCallback(() => {
    refineSeqRef.current += 1;
    cancelLiveRefineSchedule();
    queuedRefineRef.current = false;
  }, [cancelLiveRefineSchedule]);

  const applyRefinedTranscript = useCallback((refined: string) => {
    emaStreamingSttEngine.applyRefinedSessionTranscript(refined);
    onTranscriptChangeRef.current(
      emaStreamingSttEngine.getRecordingText().slice(0, COMMENT_MAX_LENGTH),
    );
    lastRefinedSourceRef.current = emaStreamingSttEngine
      .extractSessionTranscript()
      .trim();
  }, []);

  const runRefine = useCallback(
    async (options?: { force?: boolean }) => {
      if (refineInFlightRef.current) {
        queuedRefineRef.current = true;
        return;
      }

      const transcript = emaStreamingSttEngine.extractSessionTranscript().trim();
      if (
        !transcript ||
        transcript.length < MIN_TRANSCRIPT_CHARS_FOR_REFINE
      ) {
        return;
      }
      if (!options?.force && transcript === lastRefinedSourceRef.current) {
        return;
      }

      refineInFlightRef.current = true;
      const seq = ++refineSeqRef.current;
      const sourceTranscript = transcript;
      setRefiningUi(true);

      try {
        const { text } = await postEmaCommentRefineApi(sourceTranscript);
        if (seq !== refineSeqRef.current) {
          return;
        }
        const refined = text?.trim() || sourceTranscript;
        lastRefinedSourceRef.current = sourceTranscript;
        if (refined !== sourceTranscript) {
          applyRefinedTranscript(refined);
        }
      } catch {
        // 보정 실패 — STT 원문 유지, 사용자 알림 없음
        if (seq === refineSeqRef.current) {
          lastRefinedSourceRef.current = sourceTranscript;
        }
      } finally {
        refineInFlightRef.current = false;
        if (seq === refineSeqRef.current) {
          setRefiningUi(false);
        }
        if (queuedRefineRef.current) {
          queuedRefineRef.current = false;
          void runRefine(options);
        }
      }
    },
    [applyRefinedTranscript, setRefiningUi],
  );

  const scheduleLiveRefine = useCallback(() => {
    cancelLiveRefineSchedule();
    liveRefineTimerRef.current = setTimeout(() => {
      liveRefineTimerRef.current = null;
      void runRefine();
    }, LIVE_REFINE_DEBOUNCE_MS);
  }, [cancelLiveRefineSchedule, runRefine]);

  useEffect(() => {
    const bridge: EmaStreamingSttBridge = {
      onTranscriptChange: (text) => {
        onTranscriptChangeRef.current(text);
      },
      onRecordingChange: (recording) => {
        isRecordingRef.current = recording;
        setIsRecording(recording);
        if (!recording) {
          cancelLiveRefineSchedule();
        }
      },
      onConnectingChange: (connecting) => {
        setIsConnecting(connecting);
      },
      onMicActiveChange: (active) => {
        setIsMicActive(active);
      },
      onElapsedSecondsChange: (seconds) => {
        setElapsedSeconds(seconds);
      },
      onError: (message) => {
        setError(message);
        setIsConnecting(false);
        if (!emaStreamingSttEngine.isRunning()) {
          setIsMicActive(false);
          setIsRecording(false);
          isRecordingRef.current = false;
          invalidateRefineRequests();
        }
      },
      onFinalSegment: () => {
        if (isRecordingRef.current) {
          scheduleLiveRefine();
        }
      },
    };

    emaStreamingSttEngine.attachBridge(bridge);
    return () => {
      emaStreamingSttEngine.detachBridge();
      invalidateRefineRequests();
      void emaStreamingSttEngine.stop();
      revokeAudioUrl();
    };
  }, [
    cancelLiveRefineSchedule,
    invalidateRefineRequests,
    revokeAudioUrl,
    scheduleLiveRefine,
  ]);

  const clearRecording = useCallback((options?: { keepTranscript?: boolean }) => {
    invalidateRefineRequests();
    lastRefinedSourceRef.current = '';
    activeRefineCountRef.current = 0;
    setIsRefining(false);
    revokeAudioUrl();
    setAudioBlob(null);
    setError(null);
    setElapsedSeconds(0);
    if (
      !options?.keepTranscript &&
      !emaStreamingSttEngine.isRunning() &&
      !emaStreamingSttEngine.isConnecting()
    ) {
      emaStreamingSttEngine.resetIdleTranscript('');
    }
  }, [invalidateRefineRequests, revokeAudioUrl]);

  const startRecording = useCallback(
    async (sessionBase: string, options?: { keepTranscript?: boolean }) => {
      if (emaStreamingSttEngine.isRunning()) {
        return;
      }
      clearRecording({ keepTranscript: options?.keepTranscript ?? Boolean(sessionBase) });
      setError(null);
      await emaStreamingSttEngine.start({ sessionBase });
    },
    [clearRecording],
  );

  const cancelRecording = useCallback(async () => {
    emaStreamingSttEngine.cancelStart();
    invalidateRefineRequests();
    lastRefinedSourceRef.current = '';
    await emaStreamingSttEngine.stop();
    setIsConnecting(false);
    setIsMicActive(false);
    setIsRecording(false);
    isRecordingRef.current = false;
    setElapsedSeconds(0);
    activeRefineCountRef.current = 0;
    setIsRefining(false);
  }, [invalidateRefineRequests]);

  const stopRecording = useCallback(async () => {
    cancelLiveRefineSchedule();
    isRecordingRef.current = false;

    const { audioBlob: blob } = await emaStreamingSttEngine.stop();
    if (blob) {
      revokeAudioUrl();
      const url = URL.createObjectURL(blob);
      audioUrlRef.current = url;
      setAudioUrl(url);
      setAudioBlob(blob);
    }

    const sessionTranscript = emaStreamingSttEngine
      .extractSessionTranscript()
      .trim();
    if (!sessionTranscript) {
      return;
    }

    // debounce 대기 중이거나 실시간 보정 직후 — 변경분만 최종 보정
    await runRefine();
    while (refineInFlightRef.current) {
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    if (queuedRefineRef.current) {
      queuedRefineRef.current = false;
      await runRefine();
    }
  }, [cancelLiveRefineSchedule, revokeAudioUrl, runRefine]);

  const applyManualText = useCallback((text: string) => {
    emaStreamingSttEngine.applyManualText(text);
  }, []);

  const isLiveRefining = isRefining && isRecording;

  return {
    isRecording,
    isConnecting,
    isMicActive,
    isRefining,
    isLiveRefining,
    elapsedSeconds,
    audioBlob,
    audioUrl,
    error,
    startRecording,
    stopRecording,
    cancelRecording,
    clearRecording,
    applyManualText,
  };
}
