/** EMA 자유기술 실시간 STT — hanahearing consultationStreamingRecordingEngine 축소 이식 */
import { getSttWebSocketUrl } from '@/common/utils/getSttWebSocketUrl';
import { requestNativeMicrophonePermission } from '@/common/utils/nativeBridge';
import { buildWavBlobFromPcm16 } from './buildWavBlobFromPcm16';

const STT_TARGET_SAMPLE_RATE = 16_000;
const STT_PCM_SEND_CHUNK_SAMPLES = 800;
const STT_PCM_SEND_INTERVAL_MS = 80;
const STT_TRANSCRIPT_UI_THROTTLE_MS = 80;
const STT_PCM_PRESTART_MAX_CHUNKS = 200;
const STT_FIRST_AUDIO_FRAME_TIMEOUT_MS = 6_000;

/** STT용 마이크 — PC·WebView 공통. WebView는 미지원 시 `{ audio: true }` 폴백 */
const STT_PREFERRED_AUDIO_CONSTRAINTS: MediaTrackConstraints = {
  channelCount: 1,
  echoCancellation: false,
  noiseSuppression: false,
  autoGainControl: false,
};

class EmaSttStartCancelledError extends Error {
  constructor() {
    super('STT start cancelled');
    this.name = 'EmaSttStartCancelledError';
  }
}

type SttServerMessage = {
  type: 'started' | 'interim' | 'final' | 'error' | 'closed';
  text?: string;
  displayText?: string;
  message?: string;
};

export type EmaStreamingSttBridge = {
  onTranscriptChange: (text: string) => void;
  onRecordingChange: (recording: boolean) => void;
  onConnectingChange: (connecting: boolean) => void;
  onMicActiveChange?: (active: boolean) => void;
  onElapsedSecondsChange: (seconds: number) => void;
  onError: (message: string) => void;
  /** STT final 구간 확정 시 — 실시간 Haiku 보정 debounce 트리거용 */
  onFinalSegment?: () => void;
};

let bridge: EmaStreamingSttBridge | null = null;
let running = false;
let streaming = false;
let connecting = false;
let micActive = false;
let startGeneration = 0;
let elapsedSec = 0;
let elapsedTimer: ReturnType<typeof setInterval> | null = null;

let sessionBase = '';
const recordingTextRef = { current: '' };
const finalTextRef = { current: '' };

const wsRef = { current: null as WebSocket | null };
const streamRef = { current: null as MediaStream | null };
const audioContextRef = { current: null as AudioContext | null };
const processorRef = { current: null as ScriptProcessorNode | null };
const inputRef = { current: null as MediaStreamAudioSourceNode | null };
const muteGainRef = { current: null as GainNode | null };
const pcmSendBufferRef = { current: null as Int16Array | null };
const pcmSendBufferLenRef = { current: 0 };
const pcmSendTimerRef = {
  current: null as ReturnType<typeof setInterval> | null,
};
const transcriptUiTimerRef = {
  current: null as ReturnType<typeof setTimeout> | null,
};
const pendingTranscriptUiRef = { current: null as string | null };
const pcmBeforeStartRef = { current: [] as Int16Array[] };
const pcmRecordedChunksRef = { current: [] as Int16Array[] };
const readyToStreamRef = { current: false };
/** stop() 호출 후 서버 gRPC 타임아웃 등 — 의도적 종료 오류는 UI에 노출하지 않음 */
const intentionalStopRef = { current: false };

function hasSessionTranscript() {
  if (finalTextRef.current.trim()) {
    return true;
  }
  const session = recordingTextRef.current.trim();
  const base = sessionBase.trim();
  if (!session) {
    return false;
  }
  if (base && session.startsWith(base)) {
    return session.slice(base.length).trim().length > 0;
  }
  return true;
}

/** gRPC 스트림 타임아웃 등 — 전사 있으면 무시, 없으면 짧은 안내 */
function resolveSttStreamError(rawMessage: string): string | null {
  const message = rawMessage.trim();
  if (!message) {
    return null;
  }

  const isBenignStreamClose =
    message === 'STT_STREAM_TIMEOUT' ||
    /Stream timed out|no more client requests|StatusRuntimeException|ABORTED/i.test(
      message,
    );

  if (intentionalStopRef.current || (isBenignStreamClose && hasSessionTranscript())) {
    return null;
  }

  if (isBenignStreamClose) {
    return '음성 인식 연결이 종료되었습니다. 다시 녹음해 주세요.';
  }

  return message;
}

function notifySttError(rawMessage: string) {
  const resolved = resolveSttStreamError(rawMessage);
  if (resolved == null) {
    return;
  }
  bridge?.onError(resolved);
}

function startElapsedTimer() {
  stopElapsedTimer();
  elapsedTimer = setInterval(() => {
    elapsedSec += 1;
    bridge?.onElapsedSecondsChange(elapsedSec);
  }, 1000);
}

function stopElapsedTimer() {
  if (elapsedTimer != null) {
    clearInterval(elapsedTimer);
    elapsedTimer = null;
  }
}

function formatRecordingTextWithSession(sessionText: string) {
  return `${sessionBase}${sessionText}`;
}

function notifyTranscript(text: string) {
  const clipped = text.slice(0, 10_000);
  recordingTextRef.current = clipped;
  bridge?.onTranscriptChange(clipped);
}

function scheduleTranscriptUiUpdate(sessionPart: string) {
  const display = formatRecordingTextWithSession(sessionPart);
  pendingTranscriptUiRef.current = display;
  recordingTextRef.current = display;
  if (transcriptUiTimerRef.current != null) {
    return;
  }
  transcriptUiTimerRef.current = setTimeout(() => {
    transcriptUiTimerRef.current = null;
    const next = pendingTranscriptUiRef.current;
    if (next != null) {
      notifyTranscript(next);
    }
  }, STT_TRANSCRIPT_UI_THROTTLE_MS);
}

function flushTranscriptUiNow(sessionPart: string) {
  if (transcriptUiTimerRef.current != null) {
    clearTimeout(transcriptUiTimerRef.current);
    transcriptUiTimerRef.current = null;
  }
  const display = formatRecordingTextWithSession(sessionPart);
  pendingTranscriptUiRef.current = display;
  notifyTranscript(display);
}

function resetPcmSendBuffer() {
  pcmSendBufferRef.current = null;
  pcmSendBufferLenRef.current = 0;
}

function stopPcmSendTimer() {
  if (pcmSendTimerRef.current != null) {
    clearInterval(pcmSendTimerRef.current);
    pcmSendTimerRef.current = null;
  }
}

function flushPcmSendBufferToWs(ws: WebSocket, forcePartial = false) {
  if (
    !readyToStreamRef.current ||
    ws.readyState !== WebSocket.OPEN ||
    pcmSendBufferLenRef.current <= 0 ||
    !pcmSendBufferRef.current
  ) {
    return;
  }
  const buf = pcmSendBufferRef.current;
  const len = pcmSendBufferLenRef.current;
  if (!forcePartial && len < STT_PCM_SEND_CHUNK_SAMPLES) {
    return;
  }
  ws.send(
    buf.buffer.slice(buf.byteOffset, buf.byteOffset + len * 2) as ArrayBuffer,
  );
  resetPcmSendBuffer();
}

function appendPcmToSendBuffer(ws: WebSocket, chunk: Int16Array) {
  if (chunk.length === 0) {
    return;
  }
  const prevLen = pcmSendBufferLenRef.current;
  const nextLen = prevLen + chunk.length;
  const merged = new Int16Array(nextLen);
  if (prevLen > 0 && pcmSendBufferRef.current) {
    merged.set(pcmSendBufferRef.current.subarray(0, prevLen), 0);
  }
  merged.set(chunk, prevLen);
  pcmSendBufferRef.current = merged;
  pcmSendBufferLenRef.current = nextLen;

  while (pcmSendBufferLenRef.current >= STT_PCM_SEND_CHUNK_SAMPLES) {
    const toSend = pcmSendBufferRef.current.subarray(
      0,
      STT_PCM_SEND_CHUNK_SAMPLES,
    );
    ws.send(
      toSend.buffer.slice(
        toSend.byteOffset,
        toSend.byteOffset + toSend.byteLength,
      ) as ArrayBuffer,
    );
    const remain = pcmSendBufferLenRef.current - STT_PCM_SEND_CHUNK_SAMPLES;
    if (remain > 0) {
      pcmSendBufferRef.current = pcmSendBufferRef.current.subarray(
        STT_PCM_SEND_CHUNK_SAMPLES,
      );
      pcmSendBufferLenRef.current = remain;
    } else {
      resetPcmSendBuffer();
    }
  }
}

function flushPcmBeforeStartToWs(ws: WebSocket) {
  const queued = pcmBeforeStartRef.current;
  pcmBeforeStartRef.current = [];
  for (const chunk of queued) {
    appendPcmToSendBuffer(ws, chunk);
  }
  flushPcmSendBufferToWs(ws, true);
}

function startPcmSendTimer(ws: WebSocket) {
  stopPcmSendTimer();
  pcmSendTimerRef.current = setInterval(() => {
    flushPcmSendBufferToWs(ws, true);
  }, STT_PCM_SEND_INTERVAL_MS);
}

function downsampleBuffer(
  buffer: Float32Array,
  inputSampleRate: number,
  outputSampleRate: number,
) {
  if (inputSampleRate === outputSampleRate) {
    return buffer;
  }
  const sampleRateRatio = inputSampleRate / outputSampleRate;
  const newLength = Math.round(buffer.length / sampleRateRatio);
  const result = new Float32Array(newLength);
  let offsetResult = 0;
  let offsetBuffer = 0;
  while (offsetResult < result.length) {
    const nextOffsetBuffer = Math.round((offsetResult + 1) * sampleRateRatio);
    let accum = 0;
    let count = 0;
    for (
      let i = offsetBuffer;
      i < nextOffsetBuffer && i < buffer.length;
      i += 1
    ) {
      accum += buffer[i];
      count += 1;
    }
    result[offsetResult] = count > 0 ? accum / count : 0;
    offsetResult += 1;
    offsetBuffer = nextOffsetBuffer;
  }
  return result;
}

function convertFloat32ToInt16(buffer: Float32Array) {
  const pcm16 = new Int16Array(buffer.length);
  for (let i = 0; i < buffer.length; i += 1) {
    const sample = Math.max(-1, Math.min(1, buffer[i]));
    pcm16[i] = sample < 0 ? sample * 0x8000 : sample * 0x7fff;
  }
  return pcm16;
}

async function openSttMicrophoneStream(options?: {
  nativePermissionGranted?: boolean;
}) {
  const constraints = { audio: STT_PREFERRED_AUDIO_CONSTRAINTS };
  try {
    return await navigator.mediaDevices.getUserMedia(constraints);
  } catch (firstErr: unknown) {
    const overconstrained =
      firstErr instanceof Error &&
      (firstErr.name === 'OverconstrainedError' ||
        firstErr.name === 'ConstraintNotSatisfiedError');
    if (!overconstrained) {
      throw firstErr;
    }
    try {
      return await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (fallbackErr: unknown) {
      if (options?.nativePermissionGranted === false) {
        throw new Error(
          '마이크 권한 확인 응답이 지연되었습니다. 앱 설정에서 마이크 권한을 다시 확인해 주세요.',
        );
      }
      if (
        fallbackErr instanceof Error &&
        fallbackErr.name === 'NotAllowedError'
      ) {
        throw new Error(
          '마이크 권한이 차단되어 있습니다. 앱 설정에서 마이크 권한을 허용해 주세요.',
        );
      }
      throw fallbackErr;
    }
  }
}

async function createSttAudioContext(
  AudioContextClass: typeof AudioContext,
) {
  try {
    return new AudioContextClass({ sampleRate: STT_TARGET_SAMPLE_RATE });
  } catch {
    return new AudioContextClass();
  }
}

async function setupMicrophoneCapture(options?: {
  nativePermissionGranted?: boolean;
  onFirstFrame?: () => void;
  isCancelled?: () => boolean;
}) {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error('이 환경에서는 마이크 녹음을 지원하지 않습니다.');
  }

  let stream: MediaStream;
  try {
    stream = await openSttMicrophoneStream({
      nativePermissionGranted: options?.nativePermissionGranted,
    });
  } catch (err: unknown) {
    if (options?.nativePermissionGranted === false) {
      throw new Error(
        '마이크 권한 확인 응답이 지연되었습니다. 앱 설정에서 마이크 권한을 다시 확인해 주세요.',
      );
    }
    if (err instanceof Error && err.name === 'NotAllowedError') {
      throw new Error(
        '마이크 권한이 차단되어 있습니다. 앱 설정에서 마이크 권한을 허용해 주세요.',
      );
    }
    throw err;
  }
  const audioTrack = stream.getAudioTracks()[0];
  if (!audioTrack || audioTrack.readyState !== 'live') {
    throw new Error('마이크 스트림을 시작하지 못했습니다.');
  }
  streamRef.current = stream;

  const AudioContextClass =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioContextClass) {
    throw new Error('AudioContext unavailable');
  }

  const audioContext = await createSttAudioContext(AudioContextClass);
  audioContextRef.current = audioContext;
  if (audioContext.state === 'suspended') {
    await audioContext.resume();
  }

  const input = audioContext.createMediaStreamSource(stream);
  inputRef.current = input;
  const processor = audioContext.createScriptProcessor(4096, 1, 1);
  processorRef.current = processor;

  let resolveFirstFrame: (() => void) | null = null;
  let rejectFirstFrame: ((err: Error) => void) | null = null;
  const firstFrameTimer = window.setTimeout(() => {
    rejectFirstFrame?.(
      new Error(
        '마이크 입력을 받지 못했습니다. 앱 설정에서 마이크 권한을 확인해 주세요.',
      ),
    );
  }, STT_FIRST_AUDIO_FRAME_TIMEOUT_MS);
  const firstFramePromise = new Promise<void>((resolve, reject) => {
    resolveFirstFrame = () => {
      window.clearTimeout(firstFrameTimer);
      resolve();
    };
    rejectFirstFrame = (err: Error) => {
      window.clearTimeout(firstFrameTimer);
      reject(err);
    };
  });

  processor.onaudioprocess = (event: AudioProcessingEvent) => {
    if (options?.isCancelled?.()) {
      return;
    }
    if (resolveFirstFrame) {
      resolveFirstFrame();
      resolveFirstFrame = null;
      rejectFirstFrame = null;
      options?.onFirstFrame?.();
    }

    const inputData = event.inputBuffer.getChannelData(0);
    const downsampled = downsampleBuffer(
      inputData,
      audioContext.sampleRate,
      STT_TARGET_SAMPLE_RATE,
    );
    const pcm16 = convertFloat32ToInt16(downsampled);
    if (pcm16.length === 0) {
      return;
    }

    const pcmCopy = pcm16.slice();
    pcmRecordedChunksRef.current.push(pcmCopy);

    const ws = wsRef.current;
    if (!ws || ws.readyState !== WebSocket.OPEN) {
      if (pcmBeforeStartRef.current.length < STT_PCM_PRESTART_MAX_CHUNKS) {
        pcmBeforeStartRef.current.push(pcmCopy);
      }
      return;
    }
    if (!readyToStreamRef.current) {
      if (pcmBeforeStartRef.current.length < STT_PCM_PRESTART_MAX_CHUNKS) {
        pcmBeforeStartRef.current.push(pcmCopy);
      }
      return;
    }
    appendPcmToSendBuffer(ws, pcmCopy);
  };

  const muteGain = audioContext.createGain();
  muteGain.gain.value = 0;
  muteGainRef.current = muteGain;
  input.connect(processor);
  processor.connect(muteGain);
  muteGain.connect(audioContext.destination);
  return firstFramePromise;
}

async function cleanupStreamingResources() {
  stopPcmSendTimer();
  resetPcmSendBuffer();
  pcmBeforeStartRef.current = [];
  if (transcriptUiTimerRef.current != null) {
    clearTimeout(transcriptUiTimerRef.current);
    transcriptUiTimerRef.current = null;
  }
  processorRef.current?.disconnect();
  processorRef.current = null;
  muteGainRef.current?.disconnect();
  muteGainRef.current = null;
  inputRef.current?.disconnect();
  inputRef.current = null;
  streamRef.current?.getTracks().forEach((track) => track.stop());
  streamRef.current = null;
  if (audioContextRef.current) {
    await audioContextRef.current.close();
    audioContextRef.current = null;
  }
}

function notifyRecordingUi() {
  bridge?.onRecordingChange(running || streaming || connecting || micActive);
}

function setMicActive(next: boolean) {
  micActive = next;
  bridge?.onMicActiveChange?.(next);
  notifyRecordingUi();
}

function setConnecting(next: boolean) {
  connecting = next;
  bridge?.onConnectingChange(next);
  if (next || streaming) {
    startElapsedTimer();
  }
  notifyRecordingUi();
}

function setStreaming(next: boolean) {
  streaming = next;
  notifyRecordingUi();
}

function setRunning(next: boolean) {
  running = next;
  notifyRecordingUi();
}

function attachWebSocketHandlers(ws: WebSocket) {
  ws.onopen = () => {
    ws.send(
      JSON.stringify({
        type: 'start',
        languageCode: 'ko-KR',
      }),
    );
  };

  ws.onmessage = (event: MessageEvent) => {
    const msg = JSON.parse(event.data as string) as SttServerMessage;
    if (msg.type === 'started') {
      readyToStreamRef.current = true;
      setStreaming(true);
      setConnecting(false);
      flushPcmBeforeStartToWs(ws);
      startPcmSendTimer(ws);
      return;
    }
    if (msg.type === 'interim' || msg.type === 'final') {
      const segment = (msg.text ?? '').trim();
      const sessionPart = (msg.displayText ?? '').trim()
        ? (msg.displayText ?? '').trim()
        : msg.type === 'final'
          ? `${finalTextRef.current}${segment} `.trim()
          : `${finalTextRef.current}${segment}`.trim();
      if (!sessionPart && !segment) {
        return;
      }
      const effective = sessionPart || segment;
      if (msg.type === 'final') {
        finalTextRef.current = effective.endsWith(' ')
          ? effective
          : `${effective} `;
        flushTranscriptUiNow(finalTextRef.current.trimEnd());
        bridge?.onFinalSegment?.();
      } else {
        scheduleTranscriptUiUpdate(effective);
      }
      return;
    }
    if (msg.type === 'error') {
      setConnecting(false);
      notifySttError(
        msg.message ?? '실시간 STT 처리 중 오류가 발생했습니다.',
      );
    }
  };

  ws.onerror = () => {
    setConnecting(false);
    if (intentionalStopRef.current) {
      return;
    }
    notifySttError('실시간 STT WebSocket 연결에 실패했습니다.');
  };

  ws.onclose = async () => {
    if (!running) {
      return;
    }
    readyToStreamRef.current = false;
    stopPcmSendTimer();
    resetPcmSendBuffer();
    flushTranscriptUiNow(finalTextRef.current.trim());
    await cleanupStreamingResources();
    running = false;
    setMicActive(false);
    setStreaming(false);
    setConnecting(false);
    setRunning(false);
    stopElapsedTimer();
  };
}

async function resetAfterStartFailure() {
  readyToStreamRef.current = false;
  stopPcmSendTimer();
  resetPcmSendBuffer();
  pcmBeforeStartRef.current = [];
  running = false;
  setMicActive(false);
  setStreaming(false);
  setConnecting(false);
  setRunning(false);
  stopElapsedTimer();

  if (wsRef.current) {
    wsRef.current.onclose = null;
    wsRef.current.onerror = null;
    wsRef.current.onmessage = null;
    wsRef.current.close();
    wsRef.current = null;
  }
  await cleanupStreamingResources();
}

export const emaStreamingSttEngine = {
  isRunning() {
    return running;
  },
  isStreaming() {
    return streaming;
  },
  isConnecting() {
    return connecting;
  },
  getElapsedSec() {
    return elapsedSec;
  },
  getRecordingText() {
    return recordingTextRef.current;
  },
  /** 녹음 중이 아닐 때 세션 전사·기준 텍스트 초기화 */
  resetIdleTranscript(text = '') {
    if (running || connecting) {
      return;
    }
    sessionBase = text;
    recordingTextRef.current = text;
    finalTextRef.current = '';
    pendingTranscriptUiRef.current = text;
    bridge?.onTranscriptChange(text);
  },
  /** 이번 녹음 세션 구간 전사만 추출 — Haiku 보정 요청용 */
  extractSessionTranscript() {
    const sessionFromFinal = finalTextRef.current.trim();
    if (sessionFromFinal) {
      return sessionFromFinal;
    }
    const base = sessionBase;
    const full = recordingTextRef.current.trim();
    if (!full) {
      return '';
    }
    if (base && full.startsWith(base)) {
      return full.slice(base.length).trim();
    }
    return full;
  },
  /** Haiku 보정 결과로 이번 녹음 세션 구간만 교체 */
  applyRefinedSessionTranscript(refinedSessionText: string) {
    const trimmed = refinedSessionText.trim();
    if (!trimmed) {
      return;
    }
    finalTextRef.current = trimmed.endsWith(' ') ? trimmed : `${trimmed} `;
    const display = formatRecordingTextWithSession(trimmed);
    recordingTextRef.current = display;
    pendingTranscriptUiRef.current = display;
    bridge?.onTranscriptChange(display);
  },
  attachBridge(nextBridge: EmaStreamingSttBridge) {
    bridge = nextBridge;
    bridge.onTranscriptChange(recordingTextRef.current);
    notifyRecordingUi();
    bridge.onConnectingChange(connecting);
    bridge.onMicActiveChange?.(micActive);
    bridge.onElapsedSecondsChange(elapsedSec);
  },
  detachBridge() {
    bridge = null;
  },
  /** 녹음 중 textarea 직접 수정 시 세션 기준점 동기화 */
  applyManualText(text: string) {
    recordingTextRef.current = text;
    if (running) {
      sessionBase = text;
      finalTextRef.current = '';
      pendingTranscriptUiRef.current = text;
    }
  },
  cancelStart() {
    startGeneration += 1;
    if (!running && !connecting) {
      return;
    }
    void resetAfterStartFailure();
  },
  async start(options: { sessionBase: string }) {
    if (running) {
      return;
    }

    startGeneration += 1;
    const generation = startGeneration;
    const isCancelled = () => generation !== startGeneration;

    sessionBase = options.sessionBase;
    recordingTextRef.current = sessionBase;
    finalTextRef.current = '';
    pcmRecordedChunksRef.current = [];
    resetPcmSendBuffer();
    pcmBeforeStartRef.current = [];
    stopPcmSendTimer();
    readyToStreamRef.current = false;
    intentionalStopRef.current = false;
    elapsedSec = 0;
    bridge?.onElapsedSecondsChange(0);

    try {
      running = true;
      setConnecting(true);
      setRunning(true);

      const ws = new WebSocket(getSttWebSocketUrl());
      wsRef.current = ws;
      attachWebSocketHandlers(ws);

      const micGranted = await requestNativeMicrophonePermission();
      if (isCancelled()) {
        throw new EmaSttStartCancelledError();
      }

      await setupMicrophoneCapture({
        nativePermissionGranted: micGranted,
        onFirstFrame: () => {
          if (!isCancelled()) {
            setMicActive(true);
          }
        },
        isCancelled,
      });
      if (isCancelled()) {
        throw new EmaSttStartCancelledError();
      }
    } catch (err: unknown) {
      if (err instanceof EmaSttStartCancelledError) {
        await resetAfterStartFailure();
        return;
      }
      await resetAfterStartFailure();
      notifySttError(
        err instanceof Error
          ? err.message
          : '녹음 시작에 실패했습니다. 마이크·서버 상태를 확인해 주세요.',
      );
    }
  },
  async stop(): Promise<{ audioBlob: Blob | null }> {
    if (!running && !wsRef.current) {
      return {
        audioBlob: buildWavBlobFromPcm16(pcmRecordedChunksRef.current),
      };
    }

    intentionalStopRef.current = true;
    readyToStreamRef.current = false;
    stopPcmSendTimer();
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      flushPcmSendBufferToWs(wsRef.current, true);
    }
    resetPcmSendBuffer();
    pcmBeforeStartRef.current = [];
    flushTranscriptUiNow(finalTextRef.current.trim());

    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type: 'stop' }));
      wsRef.current.close();
    }
    wsRef.current = null;

    await cleanupStreamingResources();
    running = false;
    setMicActive(false);
    setStreaming(false);
    setConnecting(false);
    setRunning(false);
    stopElapsedTimer();
    intentionalStopRef.current = false;

    return {
      audioBlob: buildWavBlobFromPcm16(pcmRecordedChunksRef.current),
    };
  },
};
