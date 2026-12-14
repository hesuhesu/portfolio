/* eslint-disable prettier/prettier */
import { useFormContext } from 'react-hook-form';
import { CustomerMiddleConsultationType } from '../interface';
import SingleDatepicker from '../../../../../common/component/datepicker/SingleDatepicker';
import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import InputSelectUc from '../../../../../common/component/fields/select/InputSelectUc';
import InputTextUc from '../../../../../common/component/fields/text/InputTextUc';
import { useModal } from '../../../../../common/hooks/useModal';
import ConsultationSelectOwnedHearingAidInner from './modal/consultation/ConsultationSelectOwnedHearingAidInner';
import { useParams } from 'react-router-dom';
import EditorUc from '../../../../../common/component/editor/EditorUc';
import dayjs from 'dayjs';
import { useMutation } from '@tanstack/react-query';
import { postConsultationSttAudioApi, postConsultationSttTranscriptRefineApi } from '../../../../../api/customer/consultationStt';
import { postConsultationCapClassifyApi } from '../../../../../api/customer/consultationCap';
import {
  ConsultationLlmProvider,
  ConsultationLlmProviderToggle,
} from '../../../../../common/component/consultation/ConsultationLlmProviderToggle';
import { useFranchiseLlmKeyGate } from '../../../../../common/component/consultation/useFranchiseLlmKeyGate';
import {
  postConsultationReportPreviewApi,
  postConsultationReportSlackApi,
} from '../../../../../api/customer/middleConsultation';
import { Tab, Tabs } from 'react-bootstrap';
import {
  caseReportPlainTextToEditorHtml,
  editorHtmlToSlackPlainText,
  prependCaseReportHeaderHtml,
} from '../utils/caseReportPlainToHtml';
import {
  franchiseCodeAtom,
  franchiseIdAtom,
  franchiseNameAtom,
  jwtInfo,
} from '../../../../../common/state';
import { useAtomValue } from 'jotai';
import { parseFranchiseIdsFromJwt } from '../../../../../common/utils/franchiseAuth';
import {
  buildRecordingFileFromIndexedDb,
  estimateRecordingPcmDurationSec,
  clearAudioChunks,
  clearSttTextDraft,
  createConsultationDraftSessionId,
  hasRecoverableDraftContent,
  loadSttTextDraft,
  readAllAudioChunks,
  CONSULTATION_DRAFT_CLEARED_EVENT,
  resumeConsultationDraftPersist,
  saveSttTextDraft,
  suppressConsultationDraftPersist,
  type ConsultationDraftClearedDetail,
} from '../utils/consultationRecordingDraft';
import {
  CONSULTATION_STT_MAX_FILE_BYTES,
  formatConsultationSttMaxFileSizeMb,
} from '../utils/consultationSttLimits';
import { consultationRecordingSession } from '../utils/consultationRecordingSession';
import {
  consultationStreamingRecordingEngine,
  type ConsultationStreamingBridge,
} from '../utils/consultationStreamingRecordingEngine';
import { getConsultationCustomerMismatchMessage, canPersistConsultationDraft } from '../utils/consultationCustomerContext';
import {
  CONSULTATION_TYPE1_OPTIONS,
  getConsultationType2Options,
  isConsultationType2Enabled,
  isConsultationType2ValidForType1,
} from '../utils/consultationTypeOptions';

type ReportGenerationPayload = {
  complain: string;
  action: string;
  record: string;
  plan: string;
  transcript: string;
};

/** 카드 API(content) · 저장 API(transcript) 공통 상담 원문 */
function resolveConsultationOriginText(
  values: Pick<CustomerMiddleConsultationType, 'transcript' | 'content'>,
): string {
  return (values.transcript ?? values.content ?? '').toString().trim();
}

/** ConsultationSttService(백엔드)와 동일한 업로드 STT 허용 확장자 */
const CONSULTATION_STT_AUDIO_EXTS = [
  'flac',
  'mp3',
  'mp4',
  'mpeg',
  'mpga',
  'm4a',
  'ogg',
  'wav',
  'webm',
] as const;

/** CARP 분류 카드 메타 — UI 라벨·배지용 */
const CONSULTATION_CARP_FIELDS = [
  {
    name: 'complain' as const,
    letter: 'C',
    title: 'Complain',
    subtitle: '고객 주호소·불편 사항',
    tone: 'complain',
  },
  {
    name: 'action' as const,
    letter: 'A',
    title: 'Action',
    subtitle: '상담 중 수행한 조치',
    tone: 'action',
  },
  {
    name: 'record' as const,
    letter: 'R',
    title: 'Record',
    subtitle: '검사·측정 기록',
    tone: 'record',
  },
  {
    name: 'plan' as const,
    letter: 'P',
    title: 'Plan',
    subtitle: '향후 계획·안내',
    tone: 'plan',
  },
] as const;

interface Props {
  btnSave: (extra?: { audiogramImageFile?: File | null }) => any;
  btnCancel: () => any;
}

export default function Consultation({ btnSave, btnCancel }: Props) {
  const { id: customerId } = useParams();
  const jwt = useAtomValue(jwtInfo);
  const franchiseCode = useAtomValue(franchiseCodeAtom);
  const franchiseId = useAtomValue(franchiseIdAtom);
  const loginFranchiseName = useAtomValue(franchiseNameAtom);
  const [isAudioOpen, setIsAudioOpen] = useState(true);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [audioFileName, setAudioFileName] = useState<string>('');
  const [fileBusy, setFileBusy] = useState(false);
  const [fileElapsedSec, setFileElapsedSec] = useState(0);
  const [fileLastElapsedSec, setFileLastElapsedSec] = useState(0);
  const [fileDoneVisible, setFileDoneVisible] = useState(false);
  const [recordBusy, setRecordBusy] = useState(false);
  const [recordElapsedSec, setRecordElapsedSec] = useState(0);
  const [recordLastElapsedSec, setRecordLastElapsedSec] = useState(0);
  const [recordDoneVisible, setRecordDoneVisible] = useState(false);
  const [hasTranscriptRefinedOnce, setHasTranscriptRefinedOnce] = useState(false);
  const [isFileDragOver, setIsFileDragOver] = useState(false);
  const [sttInputTab, setSttInputTab] = useState<'manual' | 'file' | 'record'>(
    'record',
  );
  const sttInputTabRef = useRef<'manual' | 'file' | 'record'>('record');
  const [capBusy, setCapBusy] = useState(false);
  const [llmProvider, setLlmProvider] =
    useState<ConsultationLlmProvider>('gemini');
  const {
    isProviderAvailable,
    onUnavailableSelect,
    canUseLlmClassify,
    guardLlmClassifyOrWarn,
  } = useFranchiseLlmKeyGate({
    franchiseId,
    llmProvider,
    setLlmProvider,
    // 상담 탭 진입만으로 키 없음 모달을 띄우지 않음 — 보정/원문분석 시 가드
    autoWarnOnEmptyKeys: false,
  });
  const [carpReportTab, setCarpReportTab] = useState<'carp' | 'report'>('carp');
  const [reportBusy, setReportBusy] = useState(false);
  const [isReportReady, setIsReportReady] = useState(false);
  const [isReportFailed, setIsReportFailed] = useState(false);
  const [generatedReportText, setGeneratedReportText] = useState('');
  const [generatedAudiogramImageFile, setGeneratedAudiogramImageFile] =
    useState<File | null>(null);
  const [lastReportPayload, setLastReportPayload] =
    useState<ReportGenerationPayload | null>(null);
  const [, setSpeakerListenerText] = useState({
    speakerText: '',
    listenerText: '',
  });
  const [isStreamingRecording, setIsStreamingRecording] = useState(false);
  const [localRecordedWavFile, setLocalRecordedWavFile] = useState<File | null>(
    null,
  );
  const [isDraftRestored, setIsDraftRestored] = useState(false);
  const [isFinalizingRecordingFile, setIsFinalizingRecordingFile] =
    useState(false);

  const finalTextRef = useRef('');
  /** 현장녹음 세션 시작 시점의 상담 내용(이후 전사분은 여기에 이어 붙임) */
  const recordingSessionBaseRef = useRef('');
  const recordingTextRef = useRef('');
  const restoredDraftCustomerIdRef = useRef<string | null>(null);
  const loadedConsultationIdRef = useRef<number | null>(null);
  const draftOwnerCustomerIdRef = useRef<string | null>(customerId ?? null);
  const draftSessionIdRef = useRef<string>(createConsultationDraftSessionId());
  const autoRecordingStartedRef = useRef(false);
  const isStreamingRecordingRef = useRef(false);
  const stopStreamingRecordingRef = useRef<
    (options?: { skipGenerateRecordedFile?: boolean }) => Promise<void>
  >(() => Promise.resolve());

  const { handleModal, resetModal } = useModal();
  const { watch, control, getValues, setValue } =
    useFormContext<CustomerMiddleConsultationType>();

  const [recordingText, setRecordingText] = useState(() => {
    const initial = resolveConsultationOriginText(getValues());
    recordingTextRef.current = initial;
    return initial;
  });
  const [showConsultationStartChoice, setShowConsultationStartChoice] =
    useState(false);

  const watchConsultationId = watch('consultationId');
  const watchFormTranscript = watch('transcript');
  const watchFormContent = watch('content');
  const isNewConsultationRegistration = !watchConsultationId;

  const hasRecoverableDraftAtSession = useMemo(() => {
    if (!customerId || !isNewConsultationRegistration) {
      return false;
    }
    return hasRecoverableDraftContent(loadSttTextDraft(customerId));
  }, [customerId, isNewConsultationRegistration]);

  /** 상담 내용 textarea에 텍스트를 기존 내용 바로 뒤에 이어 붙인다. */
  const appendToRecordingText = (newText: string) => {
    if (!newText) {
      return;
    }
    const next = `${recordingTextRef.current}${newText}`;
    recordingTextRef.current = next;
    if (!isStreamingRecordingRef.current) {
      recordingSessionBaseRef.current = '';
      finalTextRef.current = next;
      consultationStreamingRecordingEngine.applyManualRecordingText(next);
    }
    setRecordingText(next);
  };

  /** 배치 STT 복구 — 실시간 전사를 녹음 파일 전사 결과로 교체 */
  const replaceRecordingTranscript = (transcript: string) => {
    const trimmed = transcript.trim();
    if (!trimmed) {
      return;
    }
    recordingSessionBaseRef.current = '';
    finalTextRef.current = trimmed.endsWith(' ') ? trimmed : `${trimmed} `;
    recordingTextRef.current = trimmed;
    consultationStreamingRecordingEngine.applyManualRecordingText(trimmed);
    setRecordingText(trimmed);
    setValue('transcript', trimmed, { shouldDirty: true });
  };

  const formatRecordingTextWithSession = (sessionText: string) => {
    return `${recordingSessionBaseRef.current}${sessionText}`;
  };

  const applyDraftToConsultationForm = (draft: ReturnType<typeof loadSttTextDraft>) => {
    if (!draft) {
      return;
    }
    // text가 비고 finalText만 있는 draft도 원문 textarea에 반영
    const restoredOriginText = draft.text?.trim()
      ? draft.text
      : draft.finalText?.trim()
        ? draft.finalText
        : '';
    if (restoredOriginText) {
      setRecordingText(restoredOriginText);
      recordingTextRef.current = restoredOriginText;
      // 복구 직후 보정·임시저장 기준을 표시 원문과 동일하게 맞춤
      finalTextRef.current = restoredOriginText;
      recordingSessionBaseRef.current = '';
      consultationStreamingRecordingEngine.applyManualRecordingText(
        restoredOriginText,
      );
      setValue('transcript', restoredOriginText, { shouldDirty: true });
    }
    if (draft.complain != null) {
      setValue('complain', draft.complain);
    }
    if (draft.action != null) {
      setValue('action', draft.action);
    }
    if (draft.record != null) {
      setValue('record', draft.record);
    }
    if (draft.plan != null) {
      setValue('plan', draft.plan);
    }
    if (draft.reportPreviewText != null) {
      setValue('reportPreviewText', draft.reportPreviewText);
      setGeneratedReportText(draft.reportPreviewText);
      setIsReportReady(stripEditorHtml(draft.reportPreviewText).length > 0);
    }
    if (draft.draftSessionId) {
      draftSessionIdRef.current = draft.draftSessionId;
    }
    draftOwnerCustomerIdRef.current = customerId ?? null;
    setIsDraftRestored(true);
  };

  const restoreSavedConsultationData = () => {
    if (!customerId || !isNewConsultationRegistration) {
      return recordingText.trim().length > 0;
    }
    const draft = loadSttTextDraft(customerId);
    if (draft && hasRecoverableDraftContent(draft)) {
      applyDraftToConsultationForm(draft);
      void readAllAudioChunks(customerId).then((chunks) => {
        if (chunks.length > 0) {
          void finalizeRecordingFileAsync(customerId);
        }
      });
      return true;
    }

    if (recordingText.trim().length > 0) {
      return true;
    }

    if (!draft || !hasRecoverableDraftContent(draft)) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '복구할 임시 저장 상담 내용이 없습니다.',
      });
      return false;
    }
    return false;
  };

  const startNewConsultationFromChoice = () => {
    const hasSavedContent = recordingText.trim().length > 0 || hasRecoverableDraftAtSession;
    const discardConsultationContentForNewSession = () => {
      if (customerId) {
        clearSttTextDraft(customerId);
      }
      draftSessionIdRef.current = createConsultationDraftSessionId();
      draftOwnerCustomerIdRef.current = customerId ?? null;
      setRecordingText('');
      recordingTextRef.current = '';
      finalTextRef.current = '';
      recordingSessionBaseRef.current = '';
      setValue('complain', '');
      setValue('action', '');
      setValue('record', '');
      setValue('plan', '');
      setValue('reportPreviewText', '');
      setGeneratedReportText('');
      setIsReportReady(false);
      setIsDraftRestored(false);
      setLocalRecordedWavFile(null);
      setAudioFileName('');
      setValue('consultationFile', null);
      setValue('transcript', '');
      consultationStreamingRecordingEngine.applyManualRecordingText('');
    };
    const runStart = () => {
      setShowConsultationStartChoice(false);
      autoRecordingStartedRef.current = true;
      if (sttInputTabRef.current === 'record') {
        void beginStreamingRecording({ discardExistingContent: true });
        return;
      }
      discardConsultationContentForNewSession();
    };
    if (!hasSavedContent) {
      runStart();
      return;
    }
    handleModal({
      isOpen: true,
      type: 'warning',
      contents: '이미 상담 내용이 있습니다. 새 상담을 시작하시겠습니까?',
      callback: runStart,
    });
  };

  const restoreConsultationFromChoice = () => {
    const restored = restoreSavedConsultationData();
    if (!restored && !recordingText.trim()) {
      return;
    }
    // 오버레이만 닫고 기존 원문·CARP 표시 — 새 녹음은 시작하지 않음
    setShowConsultationStartChoice(false);
    autoRecordingStartedRef.current = true;
  };

  const guardConsultationCustomerContext = (): boolean => {
    const mismatchMessage = getConsultationCustomerMismatchMessage(
      customerId,
      getValues('customerId'),
    );
    if (!mismatchMessage) {
      return true;
    }
    handleModal({
      isOpen: true,
      type: 'alert',
      contents: mismatchMessage,
    });
    return false;
  };

  /** 신규 상담 등록 중에만 localStorage 임시 저장(수정 모드는 DB 원문만 사용) */
  const persistConsultationDraft = () => {
    if (!customerId || getValues('consultationId')) {
      return;
    }
    if (
      !canPersistConsultationDraft(customerId, {
        formCustomerId: getValues('customerId'),
        draftOwnerCustomerId: draftOwnerCustomerIdRef.current,
      })
    ) {
      return;
    }
    saveSttTextDraft(customerId, {
      text: recordingTextRef.current,
      finalText: finalTextRef.current,
      draftSessionId: draftSessionIdRef.current,
      complain: getValues('complain') ?? '',
      action: getValues('action') ?? '',
      record: getValues('record') ?? '',
      plan: getValues('plan') ?? '',
      reportPreviewText: getValues('reportPreviewText') ?? '',
    });
  };

  const finalizeRecordingFileAsync = async (cid: string): Promise<File | null> => {
    setIsFinalizingRecordingFile(true);
    try {
      const baseName = `consultation-${dayjs().format('YYYYMMDD-HHmmss')}`;
      const mediaFile =
        consultationStreamingRecordingEngine.consumeMediaRecorderFile(baseName);
      const file =
        mediaFile ?? (await buildRecordingFileFromIndexedDb(cid, baseName));
      if (!file) {
        return null;
      }
      setLocalRecordedWavFile(file);
      setAudioFileName(file.name);
      setValue('consultationFile', file);
      return file;
    } catch (e) {
      console.error('녹음 파일 조립 실패', e);
      return null;
    } finally {
      setIsFinalizingRecordingFile(false);
    }
  };

  /** Haiku 텍스트 보정 결과로 이번 녹음 세션 구간만 교체 */
  const applyRefinedSessionTranscript = (refinedSessionText: string) => {
    const trimmed = refinedSessionText.trim();
    if (!trimmed) {
      return;
    }
    consultationStreamingRecordingEngine.updateSessionTranscript(trimmed);
    finalTextRef.current = trimmed.endsWith(' ') ? trimmed : `${trimmed} `;
    const display = formatRecordingTextWithSession(trimmed);
    recordingTextRef.current = display;
    setRecordingText(display);
    setValue('transcript', display, { shouldDirty: true });
  };

  const extractSessionTranscript = () => {
    const sessionFromFinal = finalTextRef.current.trim();
    if (sessionFromFinal) {
      return sessionFromFinal;
    }
    const base = recordingSessionBaseRef.current;
    const full = recordingTextRef.current.trim();
    if (!full) {
      return '';
    }
    if (base && full.startsWith(base)) {
      return full.slice(base.length).trim();
    }
    return full;
  };

  const sttRefineMutation = useMutation({
    meta: { skipGlobalLoading: true },
    mutationFn: async (transcript: string) => {
      const res = await postConsultationSttTranscriptRefineApi(transcript);
      return res.data;
    },
    onSuccess: (data) => {
      if (!data || String(data.code) !== '0000') {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents:
            (data && 'message' in data && data.message) ||
            '전사 보정에 실패했습니다.',
        });
        return;
      }
      const raw = data.result?.transcript;
      const transcript = typeof raw === 'string' ? raw.trim() : '';
      if (!transcript) {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents:
            data.message ??
            '보정 전사 결과가 비어 있습니다. 녹음 길이·음량을 확인해주세요.',
        });
        return;
      }
      applyRefinedSessionTranscript(transcript);
      setHasTranscriptRefinedOnce(true);
      setRecordDoneVisible(true);
      if (customerId && isNewConsultationRegistration) {
        persistConsultationDraft();
      }
    },
    onError: (err: unknown) => {
      console.error('STT 보정 실패', err);
      const axiosErr = err as {
        response?: { data?: { message?: string } };
        message?: string;
      };
      handleModal({
        isOpen: true,
        type: 'alert',
        contents:
          axiosErr?.response?.data?.message ??
          axiosErr?.message ??
          '전사 보정 처리 중 오류가 발생했습니다.',
      });
    },
  });

  const formatElapsed = (sec: number) => {
    const mm = Math.floor(sec / 60)
      .toString()
      .padStart(2, '0');
    const ss = Math.floor(sec % 60)
      .toString()
      .padStart(2, '0');
    return `${mm}:${ss}`;
  };

  const isRecordingPostProcessing =
    isFinalizingRecordingFile || sttRefineMutation.isPending || fileBusy;
  const isConsultationContentRefining = sttRefineMutation.isPending;
  const isAnyBusy = fileBusy || recordBusy || isRecordingPostProcessing;
  /** 현장상담 탭에서만 녹음 UI 표시 */
  const showRecordingStart =
    sttInputTab === 'record' && !isStreamingRecording && !recordBusy;
  const showRecordingActive = isStreamingRecording || recordBusy;
  const showRecordingControlBar = sttInputTab === 'record';
  const consultationOriginDesc =
    sttInputTab === 'file'
      ? '첨부 파일 변환 결과를 확인하거나 직접 수정해 주세요.'
      : sttInputTab === 'manual'
        ? '상담 내용을 직접 입력해 주세요.'
        : '음성 녹음 또는 직접 텍스트를 입력해 주세요.';
  const consultationOriginPlaceholder =
    sttInputTab === 'record'
      ? '여기에 고객 상담 내용을 자유롭게 입력하거나 상담 시작 버튼을 누르세요.'
      : sttInputTab === 'file'
        ? '첨부 파일 변환 결과가 여기에 표시됩니다. 필요 시 직접 수정할 수 있습니다.'
        : '여기에 고객 상담 내용을 자유롭게 입력하세요.';
  /** 음성/텍스트 첨부 탭에 표시할 파일명(현장녹음으로 생성된 파일은 제외) */
  const attachedFileDisplayName =
    audioFileName && !localRecordedWavFile ? audioFileName : '';
  const stripEditorHtml = (value: string | null | undefined) =>
    String(value ?? '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\u00a0/g, ' ')
      .trim();
  const hasClassifiedCarp = useMemo(() => {
    return (
      stripEditorHtml(watch('complain')).length > 0 ||
      stripEditorHtml(watch('action')).length > 0 ||
      stripEditorHtml(watch('record')).length > 0 ||
      stripEditorHtml(watch('plan')).length > 0
    );
  }, [watch('complain'), watch('action'), watch('record'), watch('plan')]);
  // 화자/청자 분리 텍스트 임시 표시 UI 비활성화
  // const separatedSpeakerText = speakerListenerText.speakerText.trim();
  // const separatedListenerText = speakerListenerText.listenerText.trim();
  // const hasSeparatedTranscript =
  //   separatedSpeakerText.length > 0 || separatedListenerText.length > 0;
  const hasReportPreviewInForm = useMemo(() => {
    return stripEditorHtml(watch('reportPreviewText')).length > 0;
  }, [watch('reportPreviewText')]);

  const canSendSlack = useMemo(() => {
    const reportHtml = (watch('reportPreviewText') ?? '').trim();
    return editorHtmlToSlackPlainText(reportHtml).trim().length > 0;
  }, [watch('reportPreviewText')]);

  // 직영점(가맹점 구분 H/HH) 계정에서만 Slack 전송 버튼 노출
  const canShowSlackButton = useMemo(
    () => franchiseCode === 'H' || franchiseCode === 'HH',
    [franchiseCode],
  );

  const captureAudiogramImageFile = async (): Promise<File | null> => {
    try {
      const canvas = document.querySelector(
        '.audiograph_chart_outer .audiogram-chart-wrapper canvas',
      ) as HTMLCanvasElement | null;
      if (!canvas) {
        return null;
      }
      const blob = await new Promise<Blob | null>((resolve) => {
        canvas.toBlob(resolve, 'image/png');
      });
      if (!blob) {
        return null;
      }
      return new File(
        [blob],
        `audiogram-${dayjs().format('YYYYMMDD-HHmmss')}.png`,
        { type: 'image/png' },
      );
    } catch (e) {
      console.error('오디오그램 캡처 실패', e);
      return null;
    }
  };

  const reportTabAudiogramUrl = useMemo(() => {
    if (!generatedAudiogramImageFile) {
      return null;
    }
    return URL.createObjectURL(generatedAudiogramImageFile);
  }, [generatedAudiogramImageFile]);

  useEffect(() => {
    return () => {
      if (reportTabAudiogramUrl) {
        URL.revokeObjectURL(reportTabAudiogramUrl);
      }
    };
  }, [reportTabAudiogramUrl]);

  useEffect(() => {
    if (carpReportTab !== 'report' || generatedAudiogramImageFile) {
      return;
    }
    let cancelled = false;
    void captureAudiogramImageFile().then((f) => {
      if (!cancelled && f) {
        setGeneratedAudiogramImageFile(f);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [carpReportTab, generatedAudiogramImageFile]);

  const onClickSaveDirect = async () => {
    if (capBusy || reportBusy) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: 'CARP 분류/내부공유메모 생성이 끝난 뒤 저장해주세요.',
      });
      return;
    }
    if (!guardConsultationCustomerContext()) {
      return;
    }
    const originTranscript = resolveConsultationOriginText({
      transcript: recordingText,
      content: watchFormContent,
    });
    if (originTranscript) {
      setValue('transcript', originTranscript);
    }
    // 저장은 CARP/상담 본문만 반영한다. (내부공유메모 이미지 전송 제외)
    // 임시 저장 삭제는 상담 등록/수정 API 성공(code 0000) 시 수행
    btnSave();
  };

  const startAudioBusy = (type: 'file' | 'record') => {
    if (type === 'file') {
      setFileDoneVisible(false);
      setFileLastElapsedSec(0);
      setFileElapsedSec(0);
      setFileBusy(true);
      return;
    }
    setRecordDoneVisible(false);
    setHasTranscriptRefinedOnce(false);
    setRecordLastElapsedSec(0);
    setRecordElapsedSec(0);
    setRecordBusy(true);
  };

  const finishAudioBusy = (type: 'file' | 'record') => {
    if (type === 'file') {
      setFileLastElapsedSec(fileElapsedSec);
      setFileBusy(false);
      setFileDoneVisible(true);
      return;
    }
    setRecordLastElapsedSec(recordElapsedSec);
    setRecordBusy(false);
  };

  /** WebSocket started — 연결만 완료, 녹음 중 UI는 recordBusy로 표시 */
  const markRecordStreamReady = () => {
    setRecordLastElapsedSec(recordElapsedSec);
    setRecordBusy(false);
  };

  const runSttRefineAsync = async () => {
    if (!guardLlmClassifyOrWarn()) {
      return;
    }
    if (isStreamingRecording) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '녹음을 먼저 정지한 뒤 보정을 시작해주세요.',
      });
      return;
    }
    const sessionTranscript = extractSessionTranscript();
    if (!sessionTranscript) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents:
          '보정할 전사 내용이 없습니다. 녹음을 정지했는지, 상담 내용이 비어 있지 않은지 확인해주세요.',
      });
      return;
    }
    await sttRefineMutation.mutateAsync(sessionTranscript);
  };

  const syncRecordingStateFromEngine = () => {
    const engine = consultationStreamingRecordingEngine;
    recordingSessionBaseRef.current = engine.getSessionBase();
    finalTextRef.current = engine.getFinalText();
    recordingTextRef.current = engine.getRecordingText();
    setRecordingText(engine.getRecordingText());
    setIsStreamingRecording(engine.isStreaming());
    setRecordBusy(engine.isRecordBusy());
    isStreamingRecordingRef.current = engine.isStreaming();
    setRecordElapsedSec(engine.getElapsedSec());
  };

  const stopStreamingRecording = async (options?: {
    skipGenerateRecordedFile?: boolean;
  }) => {
    await consultationStreamingRecordingEngine.stop(options);
  };

  stopStreamingRecordingRef.current = stopStreamingRecording;

  const onClickStartRecording = () => {
    if (!customerId || !isNewConsultationRegistration) {
      return;
    }
    if (sttInputTabRef.current !== 'record') {
      return;
    }
    if (!guardConsultationCustomerContext()) {
      return;
    }
    if (showConsultationStartChoice) {
      return;
    }
    if (consultationStreamingRecordingEngine.isRunning()) {
      syncRecordingStateFromEngine();
      return;
    }
    autoRecordingStartedRef.current = true;
    void beginStreamingRecording();
  };

  const onClickStopRecording = () => {
    void stopStreamingRecording();
  };

  const beginStreamingRecording = async (options?: {
    discardExistingContent?: boolean;
  }) => {
    if (sttInputTabRef.current !== 'record') {
      return;
    }
    if (consultationStreamingRecordingEngine.isRunning()) {
      syncRecordingStateFromEngine();
      return;
    }

    const discardExistingContent = options?.discardExistingContent === true;
    const currentRecordingText = recordingTextRef.current;
    setLocalRecordedWavFile(null);
    setValue('consultationFile', null);
    startAudioBusy('record');

    if (!discardExistingContent) {
      recordingSessionBaseRef.current = currentRecordingText;
      finalTextRef.current = '';
    }

    await consultationStreamingRecordingEngine.start({
      customerId,
      sessionBase: currentRecordingText,
      discardExistingContent,
      onDiscardReset: () => {
        if (customerId) {
          clearSttTextDraft(customerId);
        }
        draftSessionIdRef.current = createConsultationDraftSessionId();
        draftOwnerCustomerIdRef.current = customerId ?? null;
        setRecordingText('');
        recordingTextRef.current = '';
        finalTextRef.current = '';
        recordingSessionBaseRef.current = '';
        setValue('complain', '');
        setValue('action', '');
        setValue('record', '');
        setValue('plan', '');
        setValue('reportPreviewText', '');
        setGeneratedReportText('');
        setIsReportReady(false);
        setIsDraftRestored(false);
      },
    });
  };

  /** 첨부 업로드 또는 녹음 종료 시 빈 원문 → WAV 재전사 */
  type SttAudioMutationVars =
    | File
    | {
        file: File;
        source?: 'attach' | 'record-fallback' | 'record-repair';
      };

  const resolveSttAudioMutationVars = (vars: SttAudioMutationVars) => {
    if (vars instanceof File) {
      return { file: vars, source: 'attach' as const };
    }
    return {
      file: vars.file,
      source: vars.source ?? ('attach' as const),
    };
  };

  const sttAudioMutation = useMutation({
    mutationFn: async (vars: SttAudioMutationVars) => {
      const { file } = resolveSttAudioMutationVars(vars);
      const res = await postConsultationSttAudioApi(file);
      return res.data;
    },
    onSuccess: (data, vars) => {
      const { source } = resolveSttAudioMutationVars(vars);
      if (!data || String(data.code) !== '0000') {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents:
            (data && 'message' in data && data.message) ||
            '오디오 STT에 실패했습니다.',
        });
        return;
      }
      const raw = data.result?.transcript;
      const transcript = typeof raw === 'string' ? raw : '';
      if (!transcript.trim()) {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents:
            data.message ??
            (source === 'record-fallback'
              ? '상담 기록은 종료됐지만 전사 결과가 비어 있습니다. 음량·네트워크를 확인하거나 첨부파일 탭에서 다시 변환해 주세요.'
              : '전사 결과가 비어 있습니다. 음성이 짧거나 인식되지 않았을 수 있습니다.'),
        });
        return;
      }
      if (source === 'record-repair' || source === 'record-fallback') {
        replaceRecordingTranscript(transcript);
      } else {
        appendToRecordingText(transcript);
      }
      if (source === 'record-fallback') {
        setRecordDoneVisible(true);
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents:
            '실시간 전사가 비어 녹음 파일로 재전사했습니다. 내용을 확인해 주세요.',
        });
        return;
      }
      if (source === 'record-repair') {
        setRecordDoneVisible(true);
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents:
            '녹음 길이 대비 전사·음성이 부족해 녹음 파일로 다시 변환했습니다. 내용을 확인해 주세요.',
        });
        return;
      }
      handleModal({
        isOpen: true,
        type: 'confirm',
        contents: '원문 텍스트 변환이 완료되었습니다.',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents:
          err?.response?.data?.message ??
          err?.data?.message ??
          err?.message ??
          '오디오 STT 처리 중 오류가 발생했습니다.',
      });
    },
    onSettled: () => finishAudioBusy('file'),
  });
  const sttAudioMutationRef = useRef(sttAudioMutation);
  sttAudioMutationRef.current = sttAudioMutation;

  const capClassifyMutation = useMutation({
    meta: { skipGlobalLoading: true },
    mutationFn: async (payload: {
      transcript: string;
      generateReportAfterClassify: boolean;
    }) => {
      const res = await postConsultationCapClassifyApi({
        transcript: payload.transcript,
        llmProvider,
        franchiseId,
      });
      // HTTP 200이어도 업무 실패면 throw — onSuccess로 넘어가 성공 모달/보고서 생성하지 않음
      if (res?.data?.code !== '0000' || !res?.data?.result) {
        const msg = res?.data?.message ?? 'CARP 분류에 실패했습니다.';
        throw Object.assign(new Error(msg), {
          response: { data: res?.data },
          data: res?.data,
        });
      }
      return {
        data: res.data,
        generateReportAfterClassify: payload.generateReportAfterClassify,
      };
    },
    onSuccess: ({ data, generateReportAfterClassify }) => {
      setValue('complain', data.result.complain);
      setValue('action', data.result.action);
      setValue('record', data.result.record);
      setValue('plan', data.result.plan);
      setSpeakerListenerText({
        speakerText: data.result.speakerText ?? '',
        listenerText: data.result.listenerText ?? '',
      });
      if (generateReportAfterClassify) {
        setIsReportReady(false);
        setGeneratedReportText('');
        void generateReportAfterCarp({
          complain: data.result.complain,
          action: data.result.action,
          record: data.result.record,
          plan: data.result.plan,
          transcript: recordingText,
        });
      }
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents:
          err?.response?.data?.message ??
          err?.data?.message ??
          err?.message ??
          'CARP 분류 중 오류가 발생했습니다.',
      });
    },
    onSettled: () => setCapBusy(false),
  });

  const reportPreviewMutation = useMutation({
    meta: { skipGlobalLoading: true },
    mutationFn: async (payload: ReportGenerationPayload) => {
      const res = await postConsultationReportPreviewApi({
        ...payload,
        audiogram: getValues('audiogram'),
        franchiseName: getValues('franchiseName'),
        managerName: getValues('managerName'),
        llmProvider,
      });
      return res.data;
    },
  });

  const reportSlackMutation = useMutation({
    mutationFn: async (payload: {
      franchiseId: number;
      reportText: string;
      audiogramImageFile?: File | null;
    }) => {
      const res = await postConsultationReportSlackApi(payload);
      return res.data;
    },
  });

  const generateReportAfterCarp = async (payload: ReportGenerationPayload) => {
    setLastReportPayload(payload);
    setReportBusy(true);
    setIsReportFailed(false);
    try {
      const reportRes = await reportPreviewMutation.mutateAsync(payload);
      if (reportRes.code !== '0000' || !reportRes.result) {
        throw new Error(
          reportRes.message ?? '내부공유메모 생성에 실패했습니다.',
        );
      }
      const imageFile = await captureAudiogramImageFile();
      setGeneratedAudiogramImageFile(imageFile);
      const reportHtml = caseReportPlainTextToEditorHtml(reportRes.result);
      const reportHtmlWithHeader = prependCaseReportHeaderHtml(reportHtml, {
        franchiseName: loginFranchiseName || getValues('franchiseName'),
        userName: jwt?.name || getValues('managerName'),
      });
      setGeneratedReportText(reportHtmlWithHeader);
      setValue('reportPreviewText', reportHtmlWithHeader);
      setIsReportReady(true);
      setIsReportFailed(false);
      handleModal({
        isOpen: true,
        type: 'confirm',
        contents: '내부공유메모 생성이 완료되었습니다!',
      });
    } catch (err: any) {
      setIsReportReady(false);
      setIsReportFailed(true);
      handleModal({
        isOpen: true,
        type: 'alert',
        contents:
          err?.response?.data?.message ??
          err?.data?.message ??
          err?.message ??
          '내부공유메모 생성 중 오류가 발생했습니다.',
      });
    } finally {
      setReportBusy(false);
    }
  };

  const handleSendReportToSlack = async () => {
    const reportHtml = (getValues('reportPreviewText') ?? '').trim();
    const reportTextPlain = editorHtmlToSlackPlainText(reportHtml);
    if (!reportTextPlain) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '전송할 내부공유메모 본문이 비어 있습니다.',
      });
      return;
    }
    let audiogramFile = generatedAudiogramImageFile;
    if (!audiogramFile) {
      audiogramFile = await captureAudiogramImageFile();
      if (audiogramFile) {
        setGeneratedAudiogramImageFile(audiogramFile);
      }
    }
    try {
      if (franchiseId == null || franchiseId <= 0) {
        throw new Error('가맹점을 선택해 주세요.');
      }
      const sendRes = await reportSlackMutation.mutateAsync({
        franchiseId,
        reportText: reportTextPlain,
        audiogramImageFile: audiogramFile,
      });
      if (sendRes.code !== '0000') {
        throw new Error(sendRes.message ?? 'Slack 전송에 실패했습니다.');
      }
      setGeneratedReportText(reportHtml);
      setValue('reportPreviewText', reportHtml);
      handleModal({
        isOpen: true,
        type: 'confirm',
        contents: 'Slack 전송이 완료되었습니다.',
      });
    } catch (err: any) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents:
          err?.response?.data?.message ??
          err?.data?.message ??
          err?.message ??
          'Slack 전송 중 오류가 발생했습니다.',
      });
    }
  };

  const onPickAudioOrTextFile = () => fileInputRef.current?.click();

  const processSelectedAudioOrTextFile = (file: File | null | undefined) => {
    if (!file) return;

    setLocalRecordedWavFile(null);
    setAudioFileName(file.name);
    setValue('consultationFile', file);
    const fileNameLower = file.name.toLowerCase();
    const mime = (file.type ?? '').toLowerCase();

    if (fileNameLower.endsWith('.txt') || mime.includes('text/plain')) {
      startAudioBusy('file');
      const reader = new FileReader();
      reader.onload = () => {
        const text = typeof reader.result === 'string' ? reader.result : '';
        if (!text.trim()) {
          finishAudioBusy('file');
          handleModal({
            isOpen: true,
            type: 'alert',
            contents: '텍스트 파일 내용이 비어 있습니다.',
          });
          return;
        }
        appendToRecordingText(text);
        finishAudioBusy('file');
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: '원문 텍스트 변환이 완료되었습니다.',
        });
      };
      reader.onerror = () => {
        finishAudioBusy('file');
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: '텍스트 파일을 읽지 못했습니다.',
        });
      };
      reader.readAsText(file, 'UTF-8');
      return;
    }

    const isAllowedSttAudio =
      CONSULTATION_STT_AUDIO_EXTS.some((e) =>
        fileNameLower.endsWith(`.${e}`),
      ) || mime.includes('audio/');

    if (isAllowedSttAudio) {
      if (file.size > CONSULTATION_STT_MAX_FILE_BYTES) {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: `음성 파일은 ${formatConsultationSttMaxFileSizeMb()} 이하여야 합니다. (현재 ${(file.size / (1024 * 1024)).toFixed(1)}MB)`,
        });
        return;
      }
      startAudioBusy('file');
      sttAudioMutation.mutate(file);
      return;
    }

    handleModal({
      isOpen: true,
      type: 'alert',
      contents:
        'txt 또는 지원 오디오(wav, m4a, mp3 등)만 업로드할 수 있습니다.',
    });
  };

  const onAudioOrTextFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    processSelectedAudioOrTextFile(file);
  };

  const onFileDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAnyBusy) {
      setIsFileDragOver(true);
    }
  };

  const onFileDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFileDragOver(false);
  };

  const onFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFileDragOver(false);
    if (isAnyBusy) {
      return;
    }
    const file = e.dataTransfer.files?.[0];
    processSelectedAudioOrTextFile(file);
  };

  const classifyCarp = (generateReportAfterClassify: boolean) => {
    if (!guardConsultationCustomerContext()) {
      return;
    }
    if (!guardLlmClassifyOrWarn()) {
      return;
    }
    const target = recordingText.trim();
    if (!target) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '녹음 텍스트가 비어 있어 CARP 분류를 진행할 수 없습니다.',
      });
      return;
    }
    setIsReportReady(false);
    setIsReportFailed(false);
    setGeneratedReportText('');
    setSpeakerListenerText({ speakerText: '', listenerText: '' });
    setCarpReportTab('carp');
    setCapBusy(true);
    capClassifyMutation.mutate({
      transcript: target,
      generateReportAfterClassify,
    });
  };

  const onClassifyCarp = () => {
    classifyCarp(true);
  };

  const onReclassifyCarpOnly = () => {
    classifyCarp(false);
  };

  const onRegenerateReport = () => {
    const payload: ReportGenerationPayload = {
      complain: getValues('complain') ?? '',
      action: getValues('action') ?? '',
      record: getValues('record') ?? '',
      plan: getValues('plan') ?? '',
      transcript: (getValues('transcript') ?? recordingText ?? '').trim(),
    };
    if (
      !stripEditorHtml(payload.complain) &&
      !stripEditorHtml(payload.action) &&
      !stripEditorHtml(payload.record) &&
      !stripEditorHtml(payload.plan)
    ) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents:
          'CARP 내용이 비어 있어 내부공유메모 재생성을 진행할 수 없습니다.',
      });
      return;
    }
    setIsReportReady(false);
    setIsReportFailed(false);
    setGeneratedReportText('');
    void generateReportAfterCarp(payload);
  };

  const clearAudioAttachment = () => {
    setLocalRecordedWavFile(null);
    setAudioFileName('');
    setValue('consultationFile', null);
    setIsDraftRestored(false);
    if (customerId) {
      clearSttTextDraft(customerId);
      void clearAudioChunks(customerId);
    }
  };

  const downloadLocalRecordedWav = () => {
    if (!localRecordedWavFile) {
      return;
    }
    const objectUrl = URL.createObjectURL(localRecordedWavFile);
    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = localRecordedWavFile.name;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(objectUrl);
  };

  // 상담 분류1에 맞지 않는 분류2면 초기화 (방문상담·전화상담만 2뎁스)
  useEffect(() => {
    const type1 = watch().type1;
    const type2 = watch().type2;
    if (!isConsultationType2ValidForType1(type1, type2)) {
      setValue('type2', '');
    }
  }, [watch().type1]);

  // 보청기 정보 선택하기 모달
  const btnSelectOwnedHearingAid = () => {
    handleModal({
      isOpen: true,
      type: '',
      contents: (
        <ConsultationSelectOwnedHearingAidInner
          customerId={customerId ?? '0'}
          btnSelect={(data) => {
            if (data.length === 0) {
              handleModal({
                isOpen: true,
                contents: '보청기를 선택해주세요.',
                type: 'alert',
                depth: 2,
              });

              return;
            }

            const list = [...(getValues('hearingAidInfoList') ?? []), ...data];

            setValue('hearingAidInfoList', list);
            setValue(
              'hearingAidInfoId',
              list.map((el) => el.customerHearingAidId).join('|'),
            );

            resetModal(1);
          }}
        />
      ),
      title: '보청기 선택',
      className: 'my_modal modal_600',
      modalSize: 'md',
    });
  };

  // 선택한 보청기 제거
  const removeHearingAid = (idx: number) => {
    const list = getValues('hearingAidInfoList')?.filter(
      (_, idx2) => idx !== idx2,
    );

    if (list) {
      setValue('hearingAidInfoList', list);
      setValue(
        'hearingAidInfoId',
        list.map((el) => el.customerHearingAidId).join('|'),
      );
    }
  };

  useEffect(() => {
    watch('consultationDate') === '' &&
      setValue('consultationDate', dayjs().format('YYYY-MM-DDTHH:mm:ss'));
  }, [watch]);

  useEffect(() => {
    if (isStreamingRecording) {
      return;
    }
    setValue('transcript', recordingText);
  }, [recordingText, setValue, isStreamingRecording]);

  // 신규 등록: 상담 내용 변경 시 localStorage 임시 저장 (수정 모드는 제외)
  useEffect(() => {
    recordingTextRef.current = recordingText;
    if (isStreamingRecording || !customerId || !isNewConsultationRegistration) {
      return;
    }
    persistConsultationDraft();
  }, [recordingText, customerId, isNewConsultationRegistration, isStreamingRecording]);

  useEffect(() => {
    if (customerId && isNewConsultationRegistration) {
      persistConsultationDraft();
    }
  }, [
    watch('complain'),
    watch('action'),
    watch('record'),
    watch('plan'),
    customerId,
    isNewConsultationRegistration,
  ]);

  useEffect(() => {
    if (customerId && isNewConsultationRegistration) {
      persistConsultationDraft();
    }
  }, [watch('reportPreviewText'), customerId, isNewConsultationRegistration]);

  useEffect(() => {
    const onDraftCleared = (event: Event) => {
      const detail = (event as CustomEvent<ConsultationDraftClearedDetail>).detail;
      if (!customerId || detail?.customerId !== customerId) {
        return;
      }
      if (!consultationStreamingRecordingEngine.isRunning()) {
        consultationStreamingRecordingEngine.resetTranscriptState();
      }
      setIsDraftRestored(false);
      if (detail?.clearFormUi !== true) {
        return;
      }
      setRecordingText('');
      recordingTextRef.current = '';
      finalTextRef.current = '';
      recordingSessionBaseRef.current = '';
      autoRecordingStartedRef.current = false;
      setRecordDoneVisible(false);
      setHasTranscriptRefinedOnce(false);
      setValue('complain', '');
      setValue('action', '');
      setValue('record', '');
      setValue('plan', '');
      setValue('reportPreviewText', '');
      setGeneratedReportText('');
      setIsReportReady(false);
    };
    window.addEventListener(CONSULTATION_DRAFT_CLEARED_EVENT, onDraftCleared);
    return () => {
      window.removeEventListener(
        CONSULTATION_DRAFT_CLEARED_EVENT,
        onDraftCleared,
      );
    };
  }, [customerId]);

  // 폼 reset(수정)·카드 content → 상담 내용 textarea·transcript 동기화
  useEffect(() => {
    const originText = resolveConsultationOriginText({
      transcript: watchFormTranscript,
      content: watchFormContent,
    });

    if (watchConsultationId) {
      if (customerId) {
        suppressConsultationDraftPersist(customerId);
      }
      if (loadedConsultationIdRef.current !== watchConsultationId) {
        loadedConsultationIdRef.current = watchConsultationId;
        setRecordingText(originText);
        recordingTextRef.current = originText;
        finalTextRef.current = originText;
        recordingSessionBaseRef.current = '';
        setIsDraftRestored(false);
        if (originText) {
          setValue('transcript', originText);
        }
      }
      return;
    }

    loadedConsultationIdRef.current = null;

    if (!customerId) {
      restoredDraftCustomerIdRef.current = null;
      return;
    }
    if (restoredDraftCustomerIdRef.current === customerId) {
      return;
    }
    restoredDraftCustomerIdRef.current = customerId;
    draftOwnerCustomerIdRef.current = customerId;
    resumeConsultationDraftPersist(customerId);
    const savedDraft = loadSttTextDraft(customerId);
    if (savedDraft?.draftSessionId) {
      draftSessionIdRef.current = savedDraft.draftSessionId;
    }
  }, [
    customerId,
    watchConsultationId,
    watchFormTranscript,
    watchFormContent,
    setValue,
  ]);

  useEffect(() => {
    const engine = consultationStreamingRecordingEngine;
    if (engine.isRunning() && engine.getCustomerId() !== customerId) {
      return;
    }

    // 고객 전환 시 이전 고객 전사가 새 세션에 이어 붙지 않도록 엔진·ref 초기화
    if (!engine.isRunning()) {
      const engineCustomerId = engine.getCustomerId();
      if (engineCustomerId && engineCustomerId !== customerId) {
        engine.resetTranscriptState();
        setRecordingText('');
        recordingTextRef.current = '';
        finalTextRef.current = '';
        recordingSessionBaseRef.current = '';
        autoRecordingStartedRef.current = false;
        setRecordDoneVisible(false);
        setHasTranscriptRefinedOnce(false);
        setShowConsultationStartChoice(false);
      }
    }

    const streamingBridge: ConsultationStreamingBridge = {
      onRecordingTextChange: (text) => {
        setRecordingText(text);
        recordingTextRef.current = text;
      },
      onStreamingChange: (nextStreaming) => {
        setIsStreamingRecording(nextStreaming);
        isStreamingRecordingRef.current = nextStreaming;
      },
      onRecordBusyChange: (busy) => {
        setRecordBusy(busy);
      },
      onStreamReady: markRecordStreamReady,
      showError: (message) => {
        finishAudioBusy('record');
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: message,
        });
      },
      getDraftFields: () => ({
        complain: getValues('complain') ?? '',
        action: getValues('action') ?? '',
        record: getValues('record') ?? '',
        plan: getValues('plan') ?? '',
        reportPreviewText: getValues('reportPreviewText') ?? '',
        hasConsultationId: !!getValues('consultationId'),
      }),
      getUrlCustomerId: () => customerId,
      getDraftSessionId: () => draftSessionIdRef.current,
      setFormTranscript: (text) => setValue('transcript', text),
      onStopFinalize: async ({
        skipGenerateRecordedFile,
        recordingText: recText,
        finalText,
        customerId: cid,
      }) => {
        const wallClockSec =
          consultationStreamingRecordingEngine.getElapsedSec();
        const capturedSec =
          consultationStreamingRecordingEngine.getCapturedAudioDurationSec();

        // 녹음 정지 후에는 선택 박스 대신 textarea를 유지한다.
        setShowConsultationStartChoice(false);
        setValue('transcript', recText);
        recordingTextRef.current = recText;
        finalTextRef.current = finalText;
        setRecordingText(recText);
        if (cid && !getValues('consultationId')) {
          persistConsultationDraft();
        }
        finishAudioBusy('record');
        setIsStreamingRecording(false);

        const hasRealtimeTranscript = recText.trim().length > 0;
        let file: File | null = null;
        if (!skipGenerateRecordedFile && cid != null) {
          file = await finalizeRecordingFileAsync(cid).catch((e) => {
            console.error('녹음 파일 조립 실패', e);
            return null;
          });
        }

        const pcmDurationSec =
          cid != null ? await estimateRecordingPcmDurationSec(cid) : 0;
        const pcmSec = Math.max(pcmDurationSec, capturedSec);
        const pcmRatio = wallClockSec > 0 ? pcmSec / wallClockSec : 1;
        const savedFromMediaRecorder = Boolean(
          file && !file.type.includes('wav'),
        );
        const needsBatchRepair =
          Boolean(file) && wallClockSec >= 180 && pcmRatio < 0.9;

        if (
          !savedFromMediaRecorder &&
          pcmRatio < 0.85 &&
          wallClockSec >= 120
        ) {
          handleModal({
            isOpen: true,
            type: 'alert',
            contents:
              '녹음 타이머와 실제 저장된 음성 길이가 크게 다릅니다. 브라우저 탭을 다른 창 뒤에 두면 음성·전사가 누락될 수 있습니다. 상담 중에는 이 탭을 앞에 두세요.',
          });
        }

        if (hasRealtimeTranscript && !needsBatchRepair) {
          setRecordDoneVisible(true);
          return;
        }

        // 실시간 전사 공백·누락 — WAV 배치 STT로 복구
        if (file) {
          if (file.size > CONSULTATION_STT_MAX_FILE_BYTES) {
            handleModal({
              isOpen: true,
              type: 'alert',
              contents: `상담 기록은 종료됐지만 전사 내용이 없습니다. 녹음 파일이 ${formatConsultationSttMaxFileSizeMb()}를 초과해 재전사를 생략합니다.`,
            });
            return;
          }
          startAudioBusy('file');
          try {
            await sttAudioMutationRef.current.mutateAsync({
              file,
              source: needsBatchRepair ? 'record-repair' : 'record-fallback',
            });
          } catch {
            // onError에서 모달 표시
          }
          return;
        }

        handleModal({
          isOpen: true,
          type: 'alert',
          contents:
            '상담 기록은 종료됐지만 전사 내용이 없습니다. 네트워크·마이크를 확인하거나 첨부파일 탭에서 녹음 파일로 다시 변환해 주세요.',
        });
      },
    };

    consultationStreamingRecordingEngine.attachBridge(streamingBridge);
    if (engine.isRunning()) {
      syncRecordingStateFromEngine();
    }

    return () => {
      consultationStreamingRecordingEngine.detachBridge();
    };
  }, [customerId, handleModal, setValue, getValues]);

  useEffect(() => {
    return () => {
      if (consultationRecordingSession.shouldPreserveOnUnmount()) {
        return;
      }
      if (isStreamingRecordingRef.current) {
        void stopStreamingRecordingRef.current({
          skipGenerateRecordedFile: true,
        });
      }
    };
  }, []);

  // 상담 화면 진입 시 임시 저장이 있을 때만 복구 선택 표시
  // (빈 화면에서 타이핑해도 선택지가 다시 뜨지 않음 — recordingText 의존 금지)
  useEffect(() => {
    if (!customerId || watchConsultationId) {
      return;
    }
    const engine = consultationStreamingRecordingEngine;
    if (engine.isRunning()) {
      if (engine.getCustomerId() === customerId) {
        syncRecordingStateFromEngine();
      }
      return;
    }
    if (autoRecordingStartedRef.current) {
      return;
    }

    if (hasRecoverableDraftAtSession) {
      setShowConsultationStartChoice(true);
    }
  }, [customerId, hasRecoverableDraftAtSession, watchConsultationId]);

  // 첨부파일·직접입력 탭에서는 녹음 금지 — 탭 전환 시 진행 중 녹음 즉시 중단
  useEffect(() => {
    sttInputTabRef.current = sttInputTab;
    consultationRecordingSession.setSttInputTab(sttInputTab);
    if (
      sttInputTab !== 'record' &&
      consultationStreamingRecordingEngine.isRunning()
    ) {
      void consultationStreamingRecordingEngine.stop({
        skipGenerateRecordedFile: true,
      });
    }
  }, [sttInputTab]);

  const prevUrlCustomerIdRef = useRef(customerId);
  // URL 고객 전환 시 persist race 방지 — useLayoutEffect로 임시저장 effect보다 먼저 초기화
  useLayoutEffect(() => {
    if (prevUrlCustomerIdRef.current === customerId) {
      return;
    }
    const previousCustomerId = prevUrlCustomerIdRef.current;
    prevUrlCustomerIdRef.current = customerId;

    if (previousCustomerId) {
      suppressConsultationDraftPersist(previousCustomerId);
    }

    const engine = consultationStreamingRecordingEngine;
    if (engine.isRunning()) {
      return;
    }

    engine.resetTranscriptState();
    setRecordingText('');
    recordingTextRef.current = '';
    finalTextRef.current = '';
    recordingSessionBaseRef.current = '';
    autoRecordingStartedRef.current = false;
    loadedConsultationIdRef.current = null;
    restoredDraftCustomerIdRef.current = null;
    draftOwnerCustomerIdRef.current = customerId ?? null;
    draftSessionIdRef.current = createConsultationDraftSessionId();
    setRecordDoneVisible(false);
    setHasTranscriptRefinedOnce(false);
    setShowConsultationStartChoice(false);
    setIsDraftRestored(false);
    setLocalRecordedWavFile(null);
    setAudioFileName('');
    setGeneratedReportText('');
    setIsReportReady(false);
  }, [customerId]);

  useEffect(() => {
    if (!fileBusy) {
      return;
    }
    const timer = window.setInterval(() => {
      setFileElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [fileBusy]);

  return (
    <div className="card mycard mt-20px">
      <div className="card-body">
        <div className="table_stats">기본정보</div>
        <table className="table table-bordered my_table mw-unset m-0">
          <colgroup>
            <col style={{ width: '200px' }} />
            <col />
          </colgroup>
          <tbody>
            <tr>
              <th>
                상담 일시<span className="required">*</span>
              </th>
              <td className="p-5px">
                <SingleDatepicker
                  format={'datetime-local'}
                  value={watch().consultationDate ?? undefined}
                  onChange={(date) => setValue('consultationDate', date)}
                />
              </td>
            </tr>
            <tr>
              <th>보청기 정보</th>
              <td className="p-5px">
                <div className="tokens_outer">
                  <ul className="tokens_list">
                    {watch().hearingAidInfoList?.map((el, idx) => (
                      <li>
                        <div>
                          {(el.productDetailData as any)?.productDetailData
                            ? (el.productDetailData as any)?.productDetailData
                                ?.productName
                            : (el.productDetailData as any)?.productName}
                        </div>
                        <button
                          className="btn btn-default p-0"
                          onClick={() => removeHearingAid(idx)}
                        >
                          <img
                            className="m-0"
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/btn_del_send2.png'
                            }
                            alt=""
                          />
                        </button>
                      </li>
                    ))}
                  </ul>
                  <button
                    className="btn btn-success color-2 w-80px btn_sm"
                    onClick={btnSelectOwnedHearingAid}
                  >
                    선택하기
                  </button>
                </div>
              </td>
            </tr>
            <tr>
              <th>상담 분류</th>
              <td className="p-5px">
                <div className="d-flex">
                  <InputSelectUc control={control} name={'type1'}>
                    <option hidden selected value="">
                      선택
                    </option>
                    {CONSULTATION_TYPE1_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </InputSelectUc>
                  <InputSelectUc
                    className="ms-5px"
                    control={control}
                    name={'type2'}
                    disabled={!isConsultationType2Enabled(watch().type1)}
                  >
                    <option hidden selected value="">
                      선택
                    </option>
                    {getConsultationType2Options(watch().type1).map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </InputSelectUc>
                </div>
              </td>
            </tr>
            <tr>
              <th>제목</th>
              <td className="p-5px">
                <InputTextUc control={control} name={'title'} />
              </td>
            </tr>
          </tbody>
        </table>

        {/* 260422 상담 stt UI/UX 수정 */}
        {isAudioOpen && (
          <>
            <div className="flex-start-between flex-wrap mb-20px mt-20px">
              <Tabs
                className="my_tabs"
                activeKey={sttInputTab}
                onSelect={(k) =>
                  setSttInputTab(k as 'manual' | 'file' | 'record')
                }
              >
                <Tab eventKey="record" title="현장상담" />
                <Tab eventKey="file" title="첨부파일" />
                <Tab eventKey="manual" title="직접입력" />
              </Tabs>
            </div>

            {sttInputTab === 'file' && (
              <div className="mb-20px">
                <div className="table_stats">음성/텍스트 첨부</div>
                <input
                  ref={fileInputRef}
                  type="file"
                  className="d-none"
                  accept=".txt,.wav,.m4a,.mp3,.flac,.mp4,.ogg,.webm,text/plain,audio/*"
                  onChange={onAudioOrTextFileChange}
                />
                <div
                  className="d-flex align-items-center justify-content-between p-10px"
                  onDragOver={onFileDragOver}
                  onDragLeave={onFileDragLeave}
                  onDrop={onFileDrop}
                  style={{
                    minHeight: '64px',
                    paddingLeft: '15px',
                    paddingRight: '15px',
                    border: isFileDragOver
                      ? '2px dashed #3d78e6'
                      : '1px dashed #dee2e6',
                    borderRadius: '5px',
                    background: isFileDragOver ? '#e9f1ff' : '#fff',
                  }}
                >
                  <div className="d-flex align-items-center">
                    <button
                      type="button"
                      className="btn btn-light color-2"
                      onClick={onPickAudioOrTextFile}
                      disabled={isAnyBusy}
                    >
                      {fileBusy ? '변환중입니다.' : '첨부파일'}
                    </button>
                    <span className="ms-8px color-555 small f-medium">
                      {attachedFileDisplayName ||
                        '버튼을 클릭하거나 파일을 드래그하여 업로드하세요.'}
                    </span>
                    {attachedFileDisplayName && (
                      <button
                        type="button"
                        className="btn btn-default p-0 ms-8px"
                        onClick={clearAudioAttachment}
                      >
                        <img
                          className="m-0"
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/btn_del_send2.png'
                          }
                          alt="파일 삭제"
                        />
                      </button>
                    )}
                  </div>
                  <div className="d-flex align-items-center gap-13px">
                    {fileBusy && (
                      <>
                        <span className="stt_trans_text ing">변환중</span>
                        <span className="stt_time_badge ing">
                          {formatElapsed(fileElapsedSec)}
                        </span>
                      </>
                    )}
                    {!fileBusy && fileDoneVisible && (
                      <>
                        <span className="stt_trans_text done">✓ 변환완료</span>
                        <span className="stt_time_badge">
                          {formatElapsed(fileLastElapsedSec)}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}

            <section className="consultation-origin-panel">
              <div className="consultation-origin-header">
                <div className="consultation-section-heading">
                  <h3 className="consultation-section-title">상담 원문 입력</h3>
                  <p className="consultation-section-desc">
                    {consultationOriginDesc}
                  </p>
                </div>
              </div>

              <div className="consultation-origin-control-bar">
                {isAudioOpen && isNewConsultationRegistration && showRecordingControlBar ? (
                  <div className="consultation-origin-record-wrap">
                    {showRecordingStart ? (
                      <button
                        type="button"
                        className="consultation-origin-record-btn"
                        onClick={onClickStartRecording}
                        disabled={
                          showConsultationStartChoice ||
                          isConsultationContentRefining ||
                          capBusy ||
                          reportBusy ||
                          isRecordingPostProcessing
                        }
                      >
                        <svg
                          className="consultation-origin-record-btn__wave"
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          aria-hidden
                        >
                          <rect x="1" y="5" width="3" height="6" rx="1.5" fill="currentColor" />
                          <rect x="6.5" y="2" width="3" height="12" rx="1.5" fill="currentColor" />
                          <rect x="12" y="4" width="3" height="8" rx="1.5" fill="currentColor" />
                        </svg>
                        상담 시작
                      </button>
                    ) : showRecordingActive ? (
                      <>
                        <span
                          className="consultation-origin-record-status"
                          aria-live="polite"
                        >
                          <svg
                            className="consultation-origin-record-btn__wave"
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden
                          >
                            <rect x="1" y="5" width="3" height="6" rx="1.5" fill="currentColor" />
                            <rect x="6.5" y="2" width="3" height="12" rx="1.5" fill="currentColor" />
                            <rect x="12" y="4" width="3" height="8" rx="1.5" fill="currentColor" />
                          </svg>
                          {recordBusy ? '연결 중...' : '상담 중'}
                        </span>
                        <span className="stt_time_badge consultation-origin-record-timer">
                          {formatElapsed(recordElapsedSec)}
                        </span>
                        <button
                          type="button"
                          className="consultation-origin-record-stop-btn"
                          onClick={onClickStopRecording}
                          disabled={isRecordingPostProcessing || recordBusy}
                        >
                          상담 종료
                        </button>
                      </>
                    ) : null}
                    {!isStreamingRecording &&
                      !recordBusy &&
                      isRecordingPostProcessing && (
                        <span
                          className="stt_trans_text consultation-origin-record-done"
                          aria-live="polite"
                        >
                          원문 변환 중...
                        </span>
                      )}
                    {!isStreamingRecording &&
                      !recordBusy &&
                      !isRecordingPostProcessing &&
                      recordDoneVisible && (
                        <>
                          <span className="stt_trans_text consultation-origin-record-done">
                            ✓ 상담 기록 완료
                          </span>
                          <span className="stt_time_badge consultation-origin-record-timer">
                            {formatElapsed(recordLastElapsedSec)}
                          </span>
                        </>
                      )}
                  </div>
                ) : null}
                {canUseLlmClassify && (
                  <div className="consultation-origin-control-bar__llm">
                    <ConsultationLlmProviderToggle
                      llmProvider={llmProvider}
                      onChange={setLlmProvider}
                      isProviderAvailable={isProviderAvailable}
                      onUnavailableSelect={onUnavailableSelect}
                      disabled={isAnyBusy || capBusy || reportBusy}
                      className="m-0"
                    />
                  </div>
                )}
              </div>

              {isNewConsultationRegistration && isDraftRestored && (
                <div
                  className="consultation-draft-banner"
                  role="status"
                  aria-live="polite"
                >
                  브라우저에 임시 저장된 상담 내용을 복구했습니다. 저장 전까지
                  탭을 닫지 마세요.
                </div>
              )}
              <div className="position-relative consultation-origin-body">
                {showConsultationStartChoice && (
                  <div className="consultation-start-choice">
                    <div className="consultation-start-choice__inner">
                      <p className="consultation-start-choice__text">
                        이미 작성중인 상담 내용이 있습니다. 새로운 상담을 원하시면
                        &nbsp;&quot;새 상담&quot; 버튼을 선택해주세요.
                      </p>
                      <div className="consultation-start-choice__actions">
                        <button
                          type="button"
                          className="btn btn-success fw-bold"
                          onClick={startNewConsultationFromChoice}
                          disabled={isAnyBusy || capBusy || reportBusy}
                        >
                          새상담
                        </button>
                        <button
                          type="button"
                          className="btn fw-bold consultation-start-choice__restore"
                          onClick={restoreConsultationFromChoice}
                          disabled={isAnyBusy || capBusy || reportBusy}
                        >
                          상담 내용 복구
                        </button>
                      </div>
                    </div>
                  </div>
                )}
                {!showConsultationStartChoice && (
                  <textarea
                    className={`form-control f-regular consultation-origin-textarea${isConsultationContentRefining ? ' opacity-50' : ''}`}
                    value={recordingText}
                    onChange={(e) => {
                      const next = e.target.value;
                      recordingTextRef.current = next;
                      // 수동 편집 시 보정·임시저장용 finalText도 textarea와 동기화
                      // (복구 원문이 stale로 남아 보정에 쓰이는 것 방지)
                      if (isStreamingRecordingRef.current) {
                        recordingSessionBaseRef.current = next;
                        finalTextRef.current = '';
                      } else {
                        recordingSessionBaseRef.current = '';
                        finalTextRef.current = next;
                      }
                      setRecordingText(next);
                      consultationStreamingRecordingEngine.applyManualRecordingText(
                        next,
                      );
                      setValue('transcript', next, { shouldDirty: true });
                    }}
                    placeholder={consultationOriginPlaceholder}
                    disabled={isConsultationContentRefining}
                    aria-busy={isConsultationContentRefining}
                  />
                )}
                {isConsultationContentRefining && (
                  <div
                    className="consultation-loading-overlay"
                    aria-live="polite"
                    aria-busy="true"
                  >
                    <div
                      className="spinner-border text-primary mb-12px"
                      role="status"
                      style={{ width: '2.25rem', height: '2.25rem' }}
                    >
                      <span className="visually-hidden">전사 보정 중</span>
                    </div>
                    <span className="color-2 fs-14 f-medium">
                      전사 보정 중입니다.
                    </span>
                  </div>
                )}
              </div>

              {canUseLlmClassify &&
                isAudioOpen &&
                !showConsultationStartChoice && (
                <div className="consultation-origin-footer">
                  <button
                    type="button"
                    className="consultation-origin-refine-btn"
                    onClick={() => void runSttRefineAsync()}
                    disabled={
                      isStreamingRecording ||
                      isConsultationContentRefining ||
                      capBusy ||
                      reportBusy ||
                      !recordingText.trim()
                    }
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden
                    >
                      <path
                        d="M15 4L19 8M14 9L9 14L6 15L7 12L12 7M3 21L8.5 15.5"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M14 5L18 9"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                      />
                    </svg>
                    {sttRefineMutation.isPending ? '보정 중...' : '보정하기'}
                  </button>
                </div>
              )}
            </section>
          </>
        )}

        <section className="consultation-analysis-panel mt-20px">
          <div className="consultation-analysis-toolbar">
            <Tabs
              className="my_tabs"
              activeKey={carpReportTab}
              onSelect={(k) => setCarpReportTab(k as 'carp' | 'report')}
            >
              <Tab eventKey="carp" title="CARP 분류" />
              <Tab eventKey="report" title="내부공유메모" />
            </Tabs>

            {canUseLlmClassify && (
              <div className="consultation-analysis-actions">
                {hasClassifiedCarp && (
                  <button
                    type="button"
                    className="btn btn-light color-3 btn_sm"
                    onClick={
                      carpReportTab === 'carp'
                        ? onReclassifyCarpOnly
                        : onRegenerateReport
                    }
                    disabled={isAnyBusy || capBusy || reportBusy}
                  >
                    {carpReportTab === 'carp'
                      ? capBusy
                        ? 'CARP 재분류중입니다.'
                        : 'CARP 재분류'
                      : reportBusy
                        ? '내부공유메모 재생성중입니다.'
                        : '내부공유메모 재생성'}
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-primary color-3 btn_sm consultation-analyze-btn"
                  onClick={onClassifyCarp}
                  disabled={isAnyBusy || capBusy || reportBusy}
                >
                  {capBusy ? '원문분석중입니다.' : '원문분석'}
                </button>
              </div>
            )}
          </div>

          {!hasClassifiedCarp &&
            carpReportTab === 'carp' &&
            !capBusy &&
            canUseLlmClassify && (
            <p className="consultation-analysis-hint">
              상담 원문을 입력한 뒤 <strong>원문분석</strong>을 실행하면 CARP
              항목이 자동으로 채워집니다.
            </p>
          )}

          {carpReportTab === 'carp' && (
            <div className="consultation-carp-wrap position-relative">
              <div
                className={`consultation-carp-grid${capBusy ? ' is-busy' : ''}`}
              >
                {CONSULTATION_CARP_FIELDS.map((field) => (
                  <article
                    key={field.name}
                    className={`stt_carp_item consultation-carp-card consultation-carp-card--${field.tone}`}
                  >
                    <div className="consultation-carp-card__header">
                      <span
                        className={`consultation-carp-card__badge consultation-carp-card__badge--${field.tone}`}
                        aria-hidden="true"
                      >
                        {field.letter}
                      </span>
                      <div className="consultation-carp-card__titles">
                        <div className="consultation-carp-card__title">
                          {field.title}
                        </div>
                        <div className="consultation-carp-card__subtitle">
                          {field.subtitle}
                        </div>
                      </div>
                    </div>
                    <EditorUc
                      control={control}
                      name={field.name}
                      content={watch(field.name)}
                      height={280}
                      fixedHeightWithScroll
                      compact
                      className="carp_editor"
                    />
                  </article>
                ))}
              </div>
              {capBusy && (
                <div
                  className="consultation-loading-overlay"
                  aria-live="polite"
                  aria-busy="true"
                >
                  <div
                    className="spinner-border text-primary mb-12px"
                    role="status"
                    style={{ width: '2.25rem', height: '2.25rem' }}
                  >
                    <span className="visually-hidden">CARP 분류 중</span>
                  </div>
                  <span className="color-2 fs-14 f-medium">
                    C/A/R/P 분류중... 브라우저를 닫지마세요.
                  </span>
                </div>
              )}
            </div>
          )}
          {carpReportTab === 'report' && (
            <div className="consultation-report-wrap position-relative">
              <div className={reportBusy ? 'is-busy' : ''}>
                <div className="consultation-report-layout">
                  <article className="stt_carp_item consultation-report-audiogram">
                    <div className="consultation-panel-header">오디오그램</div>
                    {reportTabAudiogramUrl ? (
                      <div className="consultation-report-audiogram__body">
                        <img
                          src={reportTabAudiogramUrl}
                          alt="오디오그램"
                        />
                      </div>
                    ) : (
                      <div className="card mycard norecords ver2 consultation-report-audiogram__empty">
                        <div className="card-body text-center">
                          오늘 날짜의 오디오그램이 등록되지 않았습니다.
                          <br />
                          오디오그램을 등록해주세요.
                        </div>
                      </div>
                    )}
                  </article>
                  <article className="stt_carp_item consultation-report-memo">
                    <div className="consultation-panel-header">내부공유메모</div>
                    <EditorUc
                      control={control}
                      name={'reportPreviewText'}
                      content={watch('reportPreviewText') ?? ''}
                      height={440}
                      fixedHeightWithScroll
                      compact
                      className="carp_editor"
                    />
                  </article>
                </div>
                {canShowSlackButton && (
                  <div className="consultation-slack-actions">
                    <button
                      className="btn btn-primary color-3 btn_sm"
                      type="button"
                      disabled={
                        reportBusy ||
                        reportSlackMutation.isPending ||
                        !canSendSlack
                      }
                      onClick={() => {
                        void handleSendReportToSlack();
                      }}
                    >
                      {reportSlackMutation.isPending
                        ? '전송중...'
                        : 'Slack으로 전송'}
                    </button>
                  </div>
                )}
              </div>
              {reportBusy && (
                <div
                  className="consultation-loading-overlay"
                  aria-live="polite"
                  aria-busy="true"
                >
                  <div
                    className="spinner-border text-primary mb-12px"
                    role="status"
                    style={{ width: '2.25rem', height: '2.25rem' }}
                  >
                    <span className="visually-hidden">내부공유메모 생성 중</span>
                  </div>
                  <span className="color-2 fs-14 f-medium">
                    내부공유메모 생성 중입니다.
                  </span>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
      <div className="card-footer consultation-form-footer flex-center-between gap-12px">
        {/* 저장바 좌측 AI 요금 안내 — 앰버 아이콘 + 진한 경고 문구 */}
        <div className="d-flex align-items-center consultation-save-ai-warning">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="consultation-save-ai-warning__icon"
            aria-hidden
          >
            <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5m.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />
          </svg>
          <span className="ms-8px small f-medium">
            저장 시 AI 자동체크가 실행되며, AI 이용 요금이 발생할 수 있습니다.
          </span>
        </div>
        <div className="consultation-form-footer__actions">
          <button
            className="btn btn-primary color-3 btn_sm consultation-form-footer__save"
            type="button"
            disabled={capBusy || reportBusy}
            onClick={() => {
              void onClickSaveDirect();
            }}
          >
            저장
          </button>
          <button
            className="btn btn-light color-4 btn_sm"
            type="button"
            onClick={btnCancel}
          >
            취소
          </button>
        </div>
      </div>
    </div>
  );
}
