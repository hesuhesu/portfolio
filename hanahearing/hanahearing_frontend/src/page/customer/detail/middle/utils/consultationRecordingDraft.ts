/** 현장녹음 STT 텍스트(localStorage) · 오디오 청크(IndexedDB) 임시 보관 */

const TEXT_DRAFT_PREFIX = 'hanahearing:consultation-stt-draft:';
const AUDIO_DB_NAME = 'hanahearing-consultation-recording';
const AUDIO_DB_VERSION = 1;
const AUDIO_STORE = 'audioChunks';

/** 현장녹음 STT·WAV 파일 공통 샘플레이트 */
export const STREAMING_RECORDING_SAMPLE_RATE = 16000;

type AudioChunkRecord = {
  id: string;
  customerId: string;
  seq: number;
  blob: Blob;
  kind?: 'pcm16' | 'webm';
  sampleRate?: number;
  createdAt: number;
};

/** 저장 API 성공 직후 recordingText useEffect가 draft를 다시 쓰는 것 방지 */
let draftPersistSuppressedCustomerId: string | null = null;

export const CONSULTATION_DRAFT_CLEARED_EVENT =
  'hanahearing:consultation-draft-cleared';

export type ConsultationDraftClearedDetail = {
  customerId: string;
  /** true일 때만 폼 UI(원문·CARP) 초기화 — 저장 성공 시에는 false */
  clearFormUi?: boolean;
};

export type ClearConsultationDraftOptions = {
  clearFormUi?: boolean;
};

export type SttTextDraft = {
  customerId: string;
  /** 고객별 신규 상담 임시저장 세션 식별자 */
  draftSessionId?: string;
  text: string;
  finalText: string;
  complain?: string;
  action?: string;
  record?: string;
  plan?: string;
  /** 내부공유메모 에디터 HTML */
  reportPreviewText?: string;
  updatedAt: number;
};

export type ConsultationDraftSavePayload = {
  text: string;
  finalText: string;
  draftSessionId?: string;
  complain?: string;
  action?: string;
  record?: string;
  plan?: string;
  reportPreviewText?: string;
};

function stripDraftHtml(value: string | undefined): string {
  return String(value ?? '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\u00a0/g, ' ')
    .trim();
}

export function hasRecoverableDraftContent(
  draft: SttTextDraft | null,
): boolean {
  if (!draft) {
    return false;
  }
  return (
    Boolean(draft.text?.trim()) ||
    stripDraftHtml(draft.complain).length > 0 ||
    stripDraftHtml(draft.action).length > 0 ||
    stripDraftHtml(draft.record).length > 0 ||
    stripDraftHtml(draft.plan).length > 0 ||
    stripDraftHtml(draft.reportPreviewText).length > 0
  );
}

export function getSttTextDraftKey(customerId: string): string {
  return `${TEXT_DRAFT_PREFIX}${normalizeDraftCustomerId(customerId)}`;
}

function normalizeDraftCustomerId(customerId: string): string {
  return String(customerId).trim();
}

export function createConsultationDraftSessionId(): string {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return crypto.randomUUID();
  }
  return `draft-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function isDraftOwnedByCustomer(
  draft: SttTextDraft | null,
  customerId: string,
): draft is SttTextDraft {
  if (!draft) {
    return false;
  }
  return (
    normalizeDraftCustomerId(draft.customerId) ===
    normalizeDraftCustomerId(customerId)
  );
}

/** 빈 문자열로 기존 백업을 덮어쓰지 않음(크래시 후 빈 state가 저장되는 것 방지) */
export function suppressConsultationDraftPersist(customerId: string): void {
  draftPersistSuppressedCustomerId = customerId;
}

export function resumeConsultationDraftPersist(customerId?: string): void {
  if (customerId == null || draftPersistSuppressedCustomerId === customerId) {
    draftPersistSuppressedCustomerId = null;
  }
}

export function saveSttTextDraft(
  customerId: string,
  payload: ConsultationDraftSavePayload,
): void {
  const normalizedCustomerId = normalizeDraftCustomerId(customerId);
  if (
    !normalizedCustomerId ||
    draftPersistSuppressedCustomerId === normalizedCustomerId
  ) {
    return;
  }
  const existing = loadSttTextDraft(normalizedCustomerId);
  const draft: SttTextDraft = {
    customerId: normalizedCustomerId,
    draftSessionId:
      payload.draftSessionId ??
      existing?.draftSessionId ??
      createConsultationDraftSessionId(),
    text: payload.text ?? existing?.text ?? '',
    finalText: payload.finalText ?? existing?.finalText ?? payload.text ?? '',
    complain:
      payload.complain !== undefined
        ? payload.complain
        : (existing?.complain ?? ''),
    action:
      payload.action !== undefined ? payload.action : (existing?.action ?? ''),
    record:
      payload.record !== undefined ? payload.record : (existing?.record ?? ''),
    plan: payload.plan !== undefined ? payload.plan : (existing?.plan ?? ''),
    reportPreviewText:
      payload.reportPreviewText !== undefined
        ? payload.reportPreviewText
        : (existing?.reportPreviewText ?? ''),
    updatedAt: Date.now(),
  };
  if (!hasRecoverableDraftContent(draft)) {
    return;
  }
  try {
    localStorage.setItem(
      getSttTextDraftKey(normalizedCustomerId),
      JSON.stringify(draft),
    );
  } catch (e) {
    console.warn('STT draft localStorage save failed', e);
  }
}

export function loadSttTextDraft(customerId: string): SttTextDraft | null {
  const normalizedCustomerId = normalizeDraftCustomerId(customerId);
  if (!normalizedCustomerId) {
    return null;
  }
  try {
    const key = getSttTextDraftKey(normalizedCustomerId);
    let raw = localStorage.getItem(key);
    if (!raw) {
      raw = sessionStorage.getItem(key);
      if (raw) {
        localStorage.setItem(key, raw);
        sessionStorage.removeItem(key);
      }
    }
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw) as SttTextDraft;
    if (!isDraftOwnedByCustomer(parsed, normalizedCustomerId)) {
      return null;
    }
    if (!hasRecoverableDraftContent(parsed)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearSttTextDraft(customerId: string): void {
  if (!customerId) {
    return;
  }
  try {
    const key = getSttTextDraftKey(customerId);
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}

/** 상담 저장 API 성공 후 STT 임시 저장·녹음 청크 일괄 삭제 */
export function clearConsultationRecordingDraft(
  customerId: string,
  options?: ClearConsultationDraftOptions,
): void {
  if (!customerId) {
    return;
  }
  suppressConsultationDraftPersist(customerId);
  clearSttTextDraft(customerId);
  void clearAudioChunks(customerId);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent<ConsultationDraftClearedDetail>(
        CONSULTATION_DRAFT_CLEARED_EVENT,
        {
          detail: {
            customerId,
            clearFormUi: options?.clearFormUi ?? false,
          },
        },
      ),
    );
  }
}

function openAudioDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(AUDIO_DB_NAME, AUDIO_DB_VERSION);
    req.onerror = () => reject(req.error ?? new Error('IndexedDB open failed'));
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(AUDIO_STORE)) {
        const store = db.createObjectStore(AUDIO_STORE, { keyPath: 'id' });
        store.createIndex('byCustomerId', 'customerId', { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
  });
}

export async function clearAudioChunks(customerId: string): Promise<void> {
  if (!customerId) {
    return;
  }
  const db = await openAudioDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(AUDIO_STORE, 'readwrite');
    const store = tx.objectStore(AUDIO_STORE);
    const index = store.index('byCustomerId');
    const range = IDBKeyRange.only(customerId);
    const cursorReq = index.openCursor(range);
    cursorReq.onsuccess = () => {
      const cursor = cursorReq.result;
      if (cursor) {
        cursor.delete();
        cursor.continue();
      }
    };
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

export async function appendAudioChunk(
  customerId: string,
  blob: Blob,
  seq: number,
  meta?: Pick<AudioChunkRecord, 'kind' | 'sampleRate'>,
): Promise<void> {
  if (!customerId || blob.size === 0) {
    return;
  }
  const db = await openAudioDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(AUDIO_STORE, 'readwrite');
    tx.objectStore(AUDIO_STORE).put({
      id: `${customerId}:${seq}`,
      customerId,
      seq,
      blob,
      kind: meta?.kind ?? 'webm',
      sampleRate: meta?.sampleRate,
      createdAt: Date.now(),
    });
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

export async function readAllAudioChunks(customerId: string): Promise<Blob[]> {
  const rows = await readAudioChunkRecords(customerId);
  return rows.map((r) => r.blob).filter((b) => b.size > 0);
}

export async function readAudioChunkRecords(
  customerId: string,
): Promise<AudioChunkRecord[]> {
  if (!customerId) {
    return [];
  }
  const db = await openAudioDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(AUDIO_STORE, 'readonly');
    const index = tx.objectStore(AUDIO_STORE).index('byCustomerId');
    const req = index.getAll(IDBKeyRange.only(customerId));
    req.onsuccess = () => {
      db.close();
      const rows = (req.result ?? []) as AudioChunkRecord[];
      resolve(rows.sort((a, b) => a.seq - b.seq));
    };
    req.onerror = () => {
      db.close();
      reject(req.error);
    };
  });
}

export async function appendPcm16Chunk(
  customerId: string,
  pcm16: Int16Array,
  seq: number,
): Promise<void> {
  if (!customerId || pcm16.length === 0) {
    return;
  }
  const blob = new Blob(
    [pcm16.buffer.slice(pcm16.byteOffset, pcm16.byteOffset + pcm16.byteLength)],
    { type: 'application/octet-stream' },
  );
  await appendAudioChunk(customerId, blob, seq, {
    kind: 'pcm16',
    sampleRate: STREAMING_RECORDING_SAMPLE_RATE,
  });
}

export function encodePcm16ToWav(
  pcmData: Int16Array,
  sampleRate: number,
): Blob {
  const numChannels = 1;
  const bitsPerSample = 16;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const byteRate = sampleRate * blockAlign;
  const dataSize = pcmData.length * 2;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  const writeString = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i += 1) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeString(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);
  writeString(36, 'data');
  view.setUint32(40, dataSize, true);

  new Int16Array(buffer, 44).set(pcmData);

  return new Blob([buffer], { type: 'audio/wav' });
}

async function mergePcm16ChunksFromRecords(
  rows: AudioChunkRecord[],
): Promise<Int16Array> {
  const pcmRows = rows.filter((r) => r.kind === 'pcm16' && r.blob.size > 0);
  let totalSamples = 0;
  const parts: Int16Array[] = [];

  for (const row of pcmRows) {
    const buf = await row.blob.arrayBuffer();
    const pcm = new Int16Array(buf);
    parts.push(pcm);
    totalSamples += pcm.length;
  }

  const merged = new Int16Array(totalSamples);
  let offset = 0;
  for (const part of parts) {
    merged.set(part, offset);
    offset += part.length;
  }
  return merged;
}

/** IndexedDB PCM 청크 합산 재생 시간(초) — 타이머(벽시계)와 불일치 시 누락 탐지용 */
export async function estimateRecordingPcmDurationSec(
  customerId: string,
): Promise<number> {
  const rows = await readAudioChunkRecords(customerId);
  const pcmRows = rows.filter((r) => r.kind === 'pcm16' && r.blob.size > 0);
  if (pcmRows.length === 0) {
    return 0;
  }
  let totalSamples = 0;
  for (const row of pcmRows) {
    totalSamples += Math.floor(row.blob.size / 2);
  }
  return totalSamples / STREAMING_RECORDING_SAMPLE_RATE;
}

export async function buildRecordingFileFromIndexedDb(
  customerId: string,
  baseName: string,
): Promise<File | null> {
  const rows = await readAudioChunkRecords(customerId);
  if (rows.length === 0) {
    return null;
  }

  const pcmRows = rows.filter((r) => r.kind === 'pcm16');
  const mediaRows = rows.filter((r) => r.kind !== 'pcm16' && r.blob.size > 0);
  const mediaBytes = mediaRows.reduce((sum, row) => sum + row.blob.size, 0);
  // MediaRecorder 원본이 있으면 PCM(메인 스레드)보다 우선 — 장시간 녹음 누락 방지
  if (mediaBytes >= 32_000) {
    const mime = mediaRows[0].blob.type || 'audio/webm';
    const blob = new Blob(
      mediaRows.map((row) => row.blob),
      { type: mime },
    );
    const ext = mime.includes('mp4')
      ? 'm4a'
      : mime.includes('ogg')
        ? 'ogg'
        : 'webm';
    return new File([blob], `${baseName}.${ext}`, { type: mime });
  }

  if (pcmRows.length > 0) {
    const merged = await mergePcm16ChunksFromRecords(rows);
    if (merged.length === 0) {
      return null;
    }
    const sampleRate =
      pcmRows.find((r) => r.sampleRate)?.sampleRate ??
      STREAMING_RECORDING_SAMPLE_RATE;
    const wavBlob = encodePcm16ToWav(merged, sampleRate);
    return new File([wavBlob], `${baseName}.wav`, { type: 'audio/wav' });
  }

  const webmBlobs = rows.map((r) => r.blob).filter((b) => b.size > 0);
  if (webmBlobs.length === 0) {
    return null;
  }
  const mime = webmBlobs[0].type || 'audio/webm';
  const blob = new Blob(webmBlobs, { type: mime });
  const ext = mime.includes('webm')
    ? 'webm'
    : mime.includes('ogg')
      ? 'ogg'
      : mime.includes('mp4')
        ? 'm4a'
        : 'webm';
  return new File([blob], `${baseName}.${ext}`, { type: mime });
}
