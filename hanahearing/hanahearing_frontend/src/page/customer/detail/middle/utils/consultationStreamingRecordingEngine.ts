/** 상담 STT 스트리밍 녹음 엔진 — React 언마운트 후에도 마이크·WebSocket 유지 */
import { getDefaultStore } from 'jotai';
import { getSttWebSocketUrl } from '../../../../../common/utils/getSttWebSocketUrl';
import {
  consultationRecordingUiAtom,
  CONSULTATION_RECORDING_BAR_COUNT,
  CONSULTATION_RECORDING_IDLE_BAR_LEVEL,
  createIdleAudioBarLevels,
} from '../state/consultationRecordingUiAtom';
import {
  appendAudioChunk,
  appendPcm16Chunk,
  clearAudioChunks,
  resumeConsultationDraftPersist,
  saveSttTextDraft,
} from './consultationRecordingDraft';
import { consultationRecordingSession } from './consultationRecordingSession';

const MEDIA_RECORDER_TIMESLICE_MS = 10_000;
const STT_TARGET_SAMPLE_RATE = 16_000;
const STT_PCM_SEND_CHUNK_SAMPLES = 800;
const STT_PCM_SEND_INTERVAL_MS = 80;
const STT_TRANSCRIPT_UI_THROTTLE_MS = 80;
const STT_PCM_PRESTART_MAX_CHUNKS = 200;

type SttServerMessage = {
  type: 'started' | 'interim' | 'final' | 'error' | 'closed';
  text?: string;
  displayText?: string;
  message?: string;
};

export type ConsultationStreamingBridge = {
  onRecordingTextChange: (text: string) => void;
  onStreamingChange: (streaming: boolean) => void;
  onRecordBusyChange: (busy: boolean) => void;
  onStreamReady: () => void;
  showError: (message: string) => void;
  getDraftFields: () => {
    complain: string;
    action: string;
    record: string;
    plan: string;
    reportPreviewText: string;
    hasConsultationId: boolean;
  };
  /** 현재 URL 고객 ID — 임시저장 키·엔진 customerId 대조용 */
  getUrlCustomerId?: () => string | undefined;
  getDraftSessionId?: () => string | undefined;
  setFormTranscript: (text: string) => void;
  onStopFinalize?: (state: {
    recordingText: string;
    finalText: string;
    customerId?: string;
    skipGenerateRecordedFile: boolean;
  }) => Promise<void>;
};

const jotaiStore = getDefaultStore();

let bridge: ConsultationStreamingBridge | null = null;
let cachedDraftFields = {
  complain: '',
  action: '',
  record: '',
  plan: '',
  reportPreviewText: '',
  hasConsultationId: false,
};
let pendingStopFinalize: {
  skipGenerateRecordedFile: boolean;
} | null = null;
let running = false;
let streaming = false;
let recordBusy = false;
let elapsedSec = 0;
let elapsedTimer: ReturnType<typeof setInterval> | null = null;

let customerId: string | undefined;
let recordingSessionBase = '';
const recordingTextRef = { current: '' };
const finalTextRef = { current: '' };

const wsRef = { current: null as WebSocket | null };
const streamRef = { current: null as MediaStream | null };
const audioContextRef = { current: null as AudioContext | null };
const processorRef = {
  current: null as ScriptProcessorNode | AudioWorkletNode | null,
};
const mediaRecorderRef = { current: null as MediaRecorder | null };
const mediaChunksRef = { current: [] as Blob[] };
let audioKeepAliveTimer: ReturnType<typeof setInterval> | null = null;
let stopInProgress = false;
let workletFlushResolve: (() => void) | null = null;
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
const recordingChunkSeqRef = { current: 0 };
const pcmPendingChunksRef = { current: [] as Int16Array[] };
const pcmFlushInFlightRef = { current: false };
const totalPcmSamplesCapturedRef = { current: 0 };
const pcmFlushTimerRef = {
  current: null as ReturnType<typeof setInterval> | null,
};
const readyToStreamRef = { current: false };
let visibilityChangeHandler: (() => void) | null = null;

const analyserRef = { current: null as AnalyserNode | null };
const freqDataRef = { current: null as Uint8Array | null };
let audioLevelRafId: number | null = null;
let audioBarLevels = createIdleAudioBarLevels();
const smoothedBarLevels = [...audioBarLevels];

function stopAudioLevelLoop() {
  if (audioLevelRafId != null) {
    cancelAnimationFrame(audioLevelRafId);
    audioLevelRafId = null;
  }
}

function resetAudioBarLevels() {
  audioBarLevels = createIdleAudioBarLevels();
  for (let i = 0; i < CONSULTATION_RECORDING_BAR_COUNT; i += 1) {
    smoothedBarLevels[i] = CONSULTATION_RECORDING_IDLE_BAR_LEVEL;
  }
}

function pushAudioBarLevelsToAtom() {
  const prev = jotaiStore.get(consultationRecordingUiAtom);
  jotaiStore.set(consultationRecordingUiAtom, {
    ...prev,
    audioBarLevels: [...audioBarLevels],
  });
}

function tickAudioLevels() {
  const analyser = analyserRef.current;
  if (!running || !analyser) {
    stopAudioLevelLoop();
    return;
  }

  if (
    !freqDataRef.current ||
    freqDataRef.current.length !== analyser.frequencyBinCount
  ) {
    freqDataRef.current = new Uint8Array(analyser.frequencyBinCount);
  }
  analyser.getByteFrequencyData(freqDataRef.current);
  const data = freqDataRef.current;
  const binCount = data.length;
  const startBin = 2;
  const endBin = Math.max(startBin + 1, Math.floor(binCount * 0.35));
  const range = endBin - startBin;

  for (let i = 0; i < CONSULTATION_RECORDING_BAR_COUNT; i += 1) {
    const bandStart =
      startBin + Math.floor((range * i) / CONSULTATION_RECORDING_BAR_COUNT);
    const bandEnd =
      startBin +
      Math.floor((range * (i + 1)) / CONSULTATION_RECORDING_BAR_COUNT);
    let sum = 0;
    let count = 0;
    for (let j = bandStart; j < bandEnd; j += 1) {
      sum += data[j];
      count += 1;
    }
    const avg = count > 0 ? sum / count : 0;
    const normalized = Math.min(
      1,
      Math.max(
        CONSULTATION_RECORDING_IDLE_BAR_LEVEL,
        CONSULTATION_RECORDING_IDLE_BAR_LEVEL + (avg / 255) * 0.88,
      ),
    );
    smoothedBarLevels[i] = smoothedBarLevels[i] * 0.5 + normalized * 0.5;
    audioBarLevels[i] = smoothedBarLevels[i];
  }

  pushAudioBarLevelsToAtom();
  audioLevelRafId = requestAnimationFrame(tickAudioLevels);
}

function startAudioLevelLoop() {
  stopAudioLevelLoop();
  audioLevelRafId = requestAnimationFrame(tickAudioLevels);
}

function syncUiAtom() {
  const active = streaming || recordBusy;
  if (!active) {
    consultationRecordingSession.setPipOpen(false);
  }
  const visible = active || consultationRecordingSession.isPipOpen();
  consultationRecordingSession.setRecordingActive(active);
  const prev = jotaiStore.get(consultationRecordingUiAtom);
  jotaiStore.set(consultationRecordingUiAtom, {
    visible,
    isActive: active,
    isConnecting: recordBusy && !streaming,
    elapsedSec,
    customerName: prev.customerName,
    audioBarLevels: visible ? [...audioBarLevels] : createIdleAudioBarLevels(),
  });
}

function startElapsedTimer() {
  stopElapsedTimer();
  elapsedTimer = setInterval(() => {
    elapsedSec += 1;
    syncUiAtom();
  }, 1000);
}

function stopElapsedTimer() {
  if (elapsedTimer != null) {
    clearInterval(elapsedTimer);
    elapsedTimer = null;
  }
}

function formatRecordingTextWithSession(sessionText: string) {
  return `${recordingSessionBase}${sessionText}`;
}

function notifyRecordingText(text: string) {
  recordingTextRef.current = text;
  bridge?.onRecordingTextChange(text);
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
      notifyRecordingText(next);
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
  notifyRecordingText(display);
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
  ws.send(buf.buffer.slice(buf.byteOffset, buf.byteOffset + len * 2));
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
      ),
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

function persistDraftFromBridge() {
  const urlCustomerId = bridge?.getUrlCustomerId?.() ?? customerId;
  if (!urlCustomerId) {
    return;
  }
  if (customerId && customerId !== urlCustomerId) {
    return;
  }
  const fields = bridge?.getDraftFields() ?? cachedDraftFields;
  if (fields.hasConsultationId) {
    return;
  }
  saveSttTextDraft(urlCustomerId, {
    text: recordingTextRef.current,
    finalText: finalTextRef.current,
    draftSessionId: bridge?.getDraftSessionId?.(),
    complain: fields.complain,
    action: fields.action,
    record: fields.record,
    plan: fields.plan,
    reportPreviewText: fields.reportPreviewText,
  });
}

async function flushPcmChunksToIndexedDb() {
  if (
    !customerId ||
    pcmPendingChunksRef.current.length === 0 ||
    pcmFlushInFlightRef.current
  ) {
    return;
  }
  pcmFlushInFlightRef.current = true;
  const pending = pcmPendingChunksRef.current;
  pcmPendingChunksRef.current = [];
  try {
    const totalSamples = pending.reduce((sum, chunk) => sum + chunk.length, 0);
    const merged = new Int16Array(totalSamples);
    let offset = 0;
    for (const chunk of pending) {
      merged.set(chunk, offset);
      offset += chunk.length;
    }
    const seq = recordingChunkSeqRef.current;
    recordingChunkSeqRef.current += 1;
    await appendPcm16Chunk(customerId, merged, seq);
  } catch (e) {
    console.warn('PCM chunk IndexedDB save failed', e);
    pcmPendingChunksRef.current = pending.concat(pcmPendingChunksRef.current);
  } finally {
    pcmFlushInFlightRef.current = false;
  }
}

function stopPcmFlushTimer() {
  if (pcmFlushTimerRef.current != null) {
    clearInterval(pcmFlushTimerRef.current);
    pcmFlushTimerRef.current = null;
  }
}

async function awaitPcmFlushIdle() {
  while (pcmFlushInFlightRef.current) {
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 50);
    });
  }
}

function startPcmFlushTimer() {
  stopPcmFlushTimer();
  pcmFlushTimerRef.current = setInterval(() => {
    void flushPcmChunksToIndexedDb();
    persistDraftFromBridge();
  }, MEDIA_RECORDER_TIMESLICE_MS);
}

async function runStopFinalize(skipGenerateRecordedFile: boolean) {
  const finalize = bridge?.onStopFinalize;
  if (finalize) {
    await finalize({
      recordingText: recordingTextRef.current,
      finalText: finalTextRef.current,
      customerId,
      skipGenerateRecordedFile,
    });
    pendingStopFinalize = null;
    return;
  }
  pendingStopFinalize = { skipGenerateRecordedFile };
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

/** 메인 스레드가 바빠도 마이크 캡처가 끊기지 않도록 오디오 스레드에서 16k PCM을 만든다. */
const PCM_WORKLET_SOURCE = `
class ConsultationPcmProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.targetRate = 16000;
    this.step = sampleRate / this.targetRate;
    this.acc = 0;
    this.accCount = 0;
    this.out = new Int16Array(1600);
    this.outLen = 0;
    this.port.onmessage = (event) => {
      if (event.data && event.data.type === 'flush') {
        this.emit();
        this.port.postMessage({ type: 'flushed' });
      }
    };
  }
  emit() {
    if (this.outLen <= 0) return;
    const slice = this.out.slice(0, this.outLen);
    this.outLen = 0;
    this.port.postMessage(slice, [slice.buffer]);
  }
  pushSample(sample) {
    const clamped = Math.max(-1, Math.min(1, sample));
    this.out[this.outLen++] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
    if (this.outLen === this.out.length) this.emit();
  }
  process(inputs) {
    const channel = inputs[0] && inputs[0][0];
    if (!channel) return true;
    if (this.step <= 1.01) {
      for (let i = 0; i < channel.length; i += 1) this.pushSample(channel[i]);
      return true;
    }
    for (let i = 0; i < channel.length; i += 1) {
      this.acc += channel[i];
      this.accCount += 1;
      if (this.accCount >= this.step) {
        this.pushSample(this.acc / this.accCount);
        this.acc = 0;
        this.accCount = 0;
      }
    }
    return true;
  }
}
registerProcessor('consultation-pcm', ConsultationPcmProcessor);
`;

function ingestPcm16(pcm16: Int16Array) {
  if (pcm16.length === 0) {
    return;
  }
  try {
    const pcmCopy = pcm16.slice();
    if (customerId) {
      pcmPendingChunksRef.current.push(pcmCopy);
      totalPcmSamplesCapturedRef.current += pcmCopy.length;
    }
    const ws = wsRef.current;
    if (!ws || ws.readyState !== WebSocket.OPEN) {
      return;
    }
    if (!readyToStreamRef.current) {
      if (pcmBeforeStartRef.current.length < STT_PCM_PRESTART_MAX_CHUNKS) {
        pcmBeforeStartRef.current.push(pcmCopy);
      }
      return;
    }
    appendPcmToSendBuffer(ws, pcmCopy);
  } catch (e) {
    console.warn('PCM ingest failed', e);
  }
}

function onWorkletMessage(event: MessageEvent) {
  const data = event.data as Int16Array | { type?: string } | undefined;
  if (
    data &&
    typeof data === 'object' &&
    'type' in data &&
    data.type === 'flushed'
  ) {
    workletFlushResolve?.();
    workletFlushResolve = null;
    return;
  }
  if (data instanceof Int16Array) {
    ingestPcm16(data);
  }
}

async function flushWorkletPcm() {
  const node = processorRef.current;
  if (!node || !('port' in node)) {
    return;
  }
  await new Promise<void>((resolve) => {
    const timer = setTimeout(() => {
      workletFlushResolve = null;
      resolve();
    }, 500);
    workletFlushResolve = () => {
      clearTimeout(timer);
      resolve();
    };
    node.port.postMessage({ type: 'flush' });
  });
}

function stopAudioKeepAlive() {
  if (audioKeepAliveTimer != null) {
    clearInterval(audioKeepAliveTimer);
    audioKeepAliveTimer = null;
  }
}

function startAudioKeepAlive() {
  stopAudioKeepAlive();
  audioKeepAliveTimer = setInterval(() => {
    const ctx = audioContextRef.current;
    if (running && ctx && ctx.state === 'suspended') {
      void ctx.resume();
    }
  }, 2000);
}

function pickRecorderMimeType() {
  if (typeof MediaRecorder === 'undefined') {
    return '';
  }
  const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'];
  return candidates.find((mime) => MediaRecorder.isTypeSupported(mime)) ?? '';
}

function startMediaRecorder(stream: MediaStream) {
  if (typeof MediaRecorder === 'undefined') {
    return;
  }
  const mimeType = pickRecorderMimeType();
  const recorder = mimeType
    ? new MediaRecorder(stream, { mimeType })
    : new MediaRecorder(stream);
  mediaRecorderRef.current = recorder;
  mediaChunksRef.current = [];
  recorder.ondataavailable = (event: BlobEvent) => {
    if (!event.data || event.data.size === 0 || !customerId) {
      return;
    }
    mediaChunksRef.current.push(event.data);
    const seq = recordingChunkSeqRef.current;
    recordingChunkSeqRef.current += 1;
    void appendAudioChunk(customerId, event.data, seq, { kind: 'webm' }).catch(
      (e) => {
        console.warn('MediaRecorder chunk save failed', e);
      },
    );
  };
  const track = stream.getAudioTracks()[0];
  if (track) {
    track.onended = () => {
      if (!running || stopInProgress) {
        return;
      }
      bridge?.showError(
        '마이크 연결이 끊겨 녹음이 중단되었습니다. 지금까지의 내용을 저장합니다.',
      );
      void consultationStreamingRecordingEngine.stop();
    };
  }
  recorder.start(MEDIA_RECORDER_TIMESLICE_MS);
}

function stopMediaRecorder(): Promise<void> {
  const recorder = mediaRecorderRef.current;
  if (!recorder || recorder.state === 'inactive') {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    recorder.addEventListener('stop', () => resolve(), { once: true });
    try {
      recorder.requestData();
    } catch {
      /* 마지막 청크는 stop 이벤트로도 들어온다 */
    }
    recorder.stop();
  });
}

function convertFloat32ToInt16(buffer: Float32Array) {
  const pcm16 = new Int16Array(buffer.length);
  for (let i = 0; i < buffer.length; i += 1) {
    const sample = Math.max(-1, Math.min(1, buffer[i]));
    pcm16[i] = sample < 0 ? sample * 0x8000 : sample * 0x7fff;
  }
  return pcm16;
}

function bindVisibilityResumeForAudioContext() {
  if (visibilityChangeHandler || typeof document === 'undefined') {
    return;
  }
  visibilityChangeHandler = () => {
    const ctx = audioContextRef.current;
    if (document.visibilityState === 'visible' && ctx?.state === 'suspended') {
      void ctx.resume();
    }
  };
  document.addEventListener('visibilitychange', visibilityChangeHandler);
}

function unbindVisibilityResumeForAudioContext() {
  if (visibilityChangeHandler && typeof document !== 'undefined') {
    document.removeEventListener('visibilitychange', visibilityChangeHandler);
  }
  visibilityChangeHandler = null;
}

async function cleanupStreamingResources() {
  stopAudioLevelLoop();
  stopAudioKeepAlive();
  resetAudioBarLevels();
  stopPcmSendTimer();
  resetPcmSendBuffer();
  pcmBeforeStartRef.current = [];
  unbindVisibilityResumeForAudioContext();
  mediaRecorderRef.current = null;
  if (transcriptUiTimerRef.current != null) {
    clearTimeout(transcriptUiTimerRef.current);
    transcriptUiTimerRef.current = null;
  }
  analyserRef.current?.disconnect();
  analyserRef.current = null;
  freqDataRef.current = null;
  if (processorRef.current && 'port' in processorRef.current) {
    processorRef.current.port.onmessage = null;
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

function setRecordBusy(next: boolean) {
  recordBusy = next;
  bridge?.onRecordBusyChange(next);
  syncUiAtom();
  if (next || streaming) {
    startElapsedTimer();
  }
}

function setStreaming(next: boolean) {
  streaming = next;
  bridge?.onStreamingChange(next);
  syncUiAtom();
}

export const consultationStreamingRecordingEngine = {
  isRunning() {
    return running;
  },
  isStreaming() {
    return streaming;
  },
  isRecordBusy() {
    return recordBusy;
  },
  getElapsedSec() {
    return elapsedSec;
  },
  /** 실제 캡처된 PCM 샘플 기준 재생 시간(초) — 벽시계 타이머와 비교 */
  getCapturedAudioDurationSec() {
    return totalPcmSamplesCapturedRef.current / STT_TARGET_SAMPLE_RATE;
  },
  /**
   * MediaRecorder가 모은 원본 음성.
   * ScriptProcessor/AudioContext가 중간에 멈춰도 이 파일이 저장 원본이 된다.
   */
  consumeMediaRecorderFile(baseName: string): File | null {
    const chunks = mediaChunksRef.current;
    mediaChunksRef.current = [];
    if (chunks.length === 0) {
      return null;
    }
    const mime = chunks[0].type || 'audio/webm';
    const blob = new Blob(chunks, { type: mime });
    if (blob.size < 32_000) {
      return null;
    }
    const ext = mime.includes('mp4') ? 'm4a' : 'webm';
    return new File([blob], `${baseName}.${ext}`, { type: mime });
  },
  getRecordingText() {
    return recordingTextRef.current;
  },
  getFinalText() {
    return finalTextRef.current;
  },
  getSessionBase() {
    return recordingSessionBase;
  },
  getCustomerId() {
    return customerId;
  },
  /** 녹음 중이 아닐 때 전사·세션 상태 초기화 (고객 전환·저장 후 잔존 방지) */
  resetTranscriptState() {
    if (running) {
      return;
    }
    customerId = undefined;
    recordingSessionBase = '';
    recordingTextRef.current = '';
    finalTextRef.current = '';
    pendingTranscriptUiRef.current = null;
  },
  /** 사용자가 textarea를 직접 수정한 내용을 엔진 상태와 동기화 */
  applyManualRecordingText(text: string) {
    recordingTextRef.current = text;
    if (running) {
      // 녹음 중 수동 편집 시 이후 전사는 편집된 텍스트 뒤로 이어붙인다.
      recordingSessionBase = text;
      finalTextRef.current = '';
      pendingTranscriptUiRef.current = text;
      return;
    }
    // 비녹음 수동 편집: 표시 원문과 finalText를 맞춰 보정/세션 동기화 불일치 방지
    recordingSessionBase = '';
    finalTextRef.current = text;
    pendingTranscriptUiRef.current = text;
  },
  attachBridge(nextBridge: ConsultationStreamingBridge) {
    bridge = nextBridge;
    cachedDraftFields = nextBridge.getDraftFields();
    bridge.onRecordingTextChange(recordingTextRef.current);
    bridge.onStreamingChange(streaming);
    bridge.onRecordBusyChange(recordBusy);
    if (pendingStopFinalize && nextBridge.onStopFinalize) {
      const pending = pendingStopFinalize;
      pendingStopFinalize = null;
      void nextBridge.onStopFinalize({
        recordingText: recordingTextRef.current,
        finalText: finalTextRef.current,
        customerId,
        skipGenerateRecordedFile: pending.skipGenerateRecordedFile,
      });
    }
  },
  detachBridge() {
    if (bridge) {
      cachedDraftFields = bridge.getDraftFields();
    }
    bridge = null;
  },
  /** Haiku 보정 결과 — 이번 녹음 세션 구간만 교체 */
  updateSessionTranscript(refinedSessionText: string) {
    const trimmed = refinedSessionText.trim();
    if (!trimmed) {
      return;
    }
    finalTextRef.current = trimmed.endsWith(' ') ? trimmed : `${trimmed} `;
    flushTranscriptUiNow(finalTextRef.current.trimEnd());
  },
  async start(options: {
    customerId: string | undefined;
    sessionBase: string;
    discardExistingContent?: boolean;
    onDiscardReset?: () => void;
  }) {
    if (running) {
      return;
    }
    if (!consultationRecordingSession.canStartStreamingRecording()) {
      return;
    }

    customerId = options.customerId;
    recordingSessionBase = options.discardExistingContent
      ? ''
      : options.sessionBase;

    if (options.discardExistingContent) {
      recordingTextRef.current = '';
      finalTextRef.current = '';
      options.onDiscardReset?.();
    } else {
      // 복구/이어쓰기 시작 직후 브리지 재연결이 와도 기존 텍스트가 유지되도록 동기화
      recordingTextRef.current = recordingSessionBase;
      finalTextRef.current = '';
    }

    try {
      if (customerId) {
        await clearAudioChunks(customerId);
        resumeConsultationDraftPersist(customerId);
      }
      recordingChunkSeqRef.current = 0;
      pcmPendingChunksRef.current = [];
      mediaChunksRef.current = [];
      totalPcmSamplesCapturedRef.current = 0;
      pcmFlushInFlightRef.current = false;
      stopInProgress = false;
      resetPcmSendBuffer();
      pcmBeforeStartRef.current = [];
      stopPcmSendTimer();
      stopPcmFlushTimer();

      running = true;
      elapsedSec = 0;
      resetAudioBarLevels();
      readyToStreamRef.current = false;
      setRecordBusy(true);
      syncUiAtom();

      const ws = new WebSocket(getSttWebSocketUrl());
      wsRef.current = ws;

      ws.onopen = async () => {
        ws.send(
          JSON.stringify({
            type: 'start',
            languageCode: 'ko-KR',
          }),
        );

        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            channelCount: 1,
            echoCancellation: false,
            noiseSuppression: false,
            autoGainControl: false,
          },
        });
        streamRef.current = stream;

        const AudioContextClass =
          window.AudioContext ||
          (window as Window & { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioContextClass) {
          throw new Error('AudioContext unavailable');
        }
        const audioContext = new AudioContextClass({
          sampleRate: STT_TARGET_SAMPLE_RATE,
        });
        audioContextRef.current = audioContext;
        if (audioContext.state === 'suspended') {
          await audioContext.resume();
        }

        const input = audioContext.createMediaStreamSource(stream);
        inputRef.current = input;
        const analyser = audioContext.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.72;
        analyserRef.current = analyser;

        const muteGain = audioContext.createGain();
        muteGain.gain.value = 0;
        muteGainRef.current = muteGain;

        let captureNode: AudioNode | null = null;
        if (audioContext.audioWorklet) {
          const workletUrl = URL.createObjectURL(
            new Blob([PCM_WORKLET_SOURCE], { type: 'application/javascript' }),
          );
          try {
            await audioContext.audioWorklet.addModule(workletUrl);
            const worklet = new AudioWorkletNode(
              audioContext,
              'consultation-pcm',
            );
            worklet.port.onmessage = onWorkletMessage;
            processorRef.current = worklet;
            captureNode = worklet;
          } catch (e) {
            console.warn('AudioWorklet unavailable, using ScriptProcessor', e);
          } finally {
            URL.revokeObjectURL(workletUrl);
          }
        }
        if (!captureNode) {
          const processor = audioContext.createScriptProcessor(4096, 1, 1);
          processorRef.current = processor;
          processor.onaudioprocess = (event: AudioProcessingEvent) => {
            const inputData = event.inputBuffer.getChannelData(0);
            const downsampled = downsampleBuffer(
              inputData,
              audioContext.sampleRate,
              STT_TARGET_SAMPLE_RATE,
            );
            ingestPcm16(convertFloat32ToInt16(downsampled));
          };
          captureNode = processor;
        }

        input.connect(analyser);
        analyser.connect(captureNode);
        captureNode.connect(muteGain);
        muteGain.connect(audioContext.destination);
        startMediaRecorder(stream);
        bindVisibilityResumeForAudioContext();
        startAudioKeepAlive();
        startAudioLevelLoop();
      };

      ws.onmessage = (event: MessageEvent) => {
        const msg = JSON.parse(event.data as string) as SttServerMessage;
        if (msg.type === 'started') {
          readyToStreamRef.current = true;
          setStreaming(true);
          flushPcmBeforeStartToWs(ws);
          startPcmSendTimer(ws);
          startPcmFlushTimer();
          bridge?.onStreamReady();
          setRecordBusy(false);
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
          } else {
            scheduleTranscriptUiUpdate(effective);
          }
          return;
        }
        if (msg.type === 'error') {
          setRecordBusy(false);
          bridge?.showError(
            msg.message ?? '실시간 STT 처리 중 오류가 발생했습니다.',
          );
        }
      };

      ws.onerror = () => {
        setRecordBusy(false);
        bridge?.showError('실시간 STT WebSocket 연결에 실패했습니다.');
      };

      ws.onclose = async () => {
        if (!running || stopInProgress) {
          return;
        }
        readyToStreamRef.current = false;
        stopPcmSendTimer();
        resetPcmSendBuffer();
        flushTranscriptUiNow(finalTextRef.current.trim());
        bridge?.setFormTranscript(recordingTextRef.current);
        stopPcmFlushTimer();
        await awaitPcmFlushIdle();
        await flushPcmChunksToIndexedDb();
        await cleanupStreamingResources();
        running = false;
        setStreaming(false);
        setRecordBusy(false);
        stopElapsedTimer();
        syncUiAtom();
      };
    } catch {
      running = false;
      setRecordBusy(false);
      setStreaming(false);
      stopElapsedTimer();
      syncUiAtom();
      bridge?.showError(
        '녹음 시작에 실패했습니다. 마이크/서버 상태를 확인해주세요.',
      );
      await consultationStreamingRecordingEngine.stop({
        skipGenerateRecordedFile: true,
      });
    }
  },
  async stop(options?: { skipGenerateRecordedFile?: boolean }) {
    const skipGenerateRecordedFile = options?.skipGenerateRecordedFile === true;
    if (stopInProgress) {
      return;
    }
    if (!running && !wsRef.current && !mediaRecorderRef.current) {
      return;
    }
    stopInProgress = true;

    readyToStreamRef.current = false;
    stopPcmSendTimer();
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      flushPcmSendBufferToWs(wsRef.current, true);
    }
    resetPcmSendBuffer();
    pcmBeforeStartRef.current = [];
    flushTranscriptUiNow(finalTextRef.current.trim());
    bridge?.setFormTranscript(recordingTextRef.current);
    persistDraftFromBridge();

    stopPcmFlushTimer();
    await stopMediaRecorder();
    await flushWorkletPcm();
    await awaitPcmFlushIdle();
    await flushPcmChunksToIndexedDb();

    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type: 'stop' }));
      wsRef.current.close();
    }
    wsRef.current = null;

    await cleanupStreamingResources();
    running = false;
    stopInProgress = false;
    setStreaming(false);
    setRecordBusy(false);
    stopElapsedTimer();
    syncUiAtom();

    await runStopFinalize(skipGenerateRecordedFile);
  },
  requestStopFromPip() {
    void consultationStreamingRecordingEngine.stop({
      skipGenerateRecordedFile: false,
    });
  },
  requestToggleFromPip() {
    if (running || wsRef.current) {
      void consultationStreamingRecordingEngine.stop({
        skipGenerateRecordedFile: false,
      });
      return;
    }
    if (!consultationRecordingSession.canStartStreamingRecording()) {
      return;
    }
    void consultationStreamingRecordingEngine.start({
      customerId,
      sessionBase: recordingTextRef.current,
      discardExistingContent: false,
    });
  },
};

consultationRecordingSession.registerStop(() => {
  consultationStreamingRecordingEngine.requestStopFromPip();
});
consultationRecordingSession.registerToggle(() => {
  consultationStreamingRecordingEngine.requestToggleFromPip();
});
