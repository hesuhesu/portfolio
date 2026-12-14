import { useMutation } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FormProvider, useForm, useWatch } from 'react-hook-form';
import { Tab, Tabs } from 'react-bootstrap';
import { postConsultationCapClassifyApi } from '../../../../../../api/customer/consultationCap';
import {
  postConsultationReportPreviewApi,
  postConsultationReportSlackApi,
} from '../../../../../../api/customer/middleConsultation';
import EditorUc from '../../../../editor/EditorUc';
import { useModal } from '../../../../../hooks/useModal';
import type { CustomerMiddleConsultationType } from '../../../../../../page/customer/detail/middle/interface';
import type { AICallPageDraftState } from '../interface';
import {
  caseReportPlainTextToEditorHtml,
  editorHtmlToSlackPlainText,
  prependCaseReportHeaderHtml,
} from '../../../../../../page/customer/detail/middle/utils/caseReportPlainToHtml';
import { franchiseCodeAtom, franchiseIdAtom } from '../../../../../state';
import {
  ConsultationLlmProvider,
  ConsultationLlmProviderToggle,
} from '../../../../consultation/ConsultationLlmProviderToggle';
import { useFranchiseLlmKeyGate } from '../../../../consultation/useFranchiseLlmKeyGate';

type ReportGenerationPayload = {
  complain: string;
  action: string;
  record: string;
  plan: string;
  transcript: string;
};

type AiCallCarpFormValues = Pick<
  CustomerMiddleConsultationType,
  'complain' | 'action' | 'record' | 'plan' | 'transcript' | 'reportPreviewText'
>;

type Props = {
  state: AICallPageDraftState;
  patchConsultation: (partial: Partial<CustomerMiddleConsultationType>) => void;
  franchiseName: string;
  managerName: string;
  alertDepth: number;
  /** 상세 재조회·페이지 전환 시 폼을 서버 드래프트로 리셋 */
  formSyncKey: string;
  carpReportTab: 'carp' | 'report';
  onCarpReportTabChange: (tab: 'carp' | 'report') => void;
};

const stripTags = (s: string | null | undefined) =>
  String(s ?? '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\u00a0/g, ' ')
    .trim();

/** GPT/전사 평문 → TinyMCE 표시용 HTML(이미 HTML이면 그대로). */
const carpPlainToEditorHtml = (v: string | null | undefined) => {
  const s = v ?? '';
  return s.trim() ? caseReportPlainTextToEditorHtml(s) : '';
};

const CARP_EDITOR_H = 300;
/** Tiny 초기화 직후 watch가 빈 값으로 부모 draft를 덮는 구간(ms) */
const WATCH_PATCH_SUPPRESS_MS = 900;

/** 고객조회 상담(Consultation.tsx)과 동일 UX: 원문분석→CARP+내부공유메모, 재분류·재생성, 내부공유메모 탭 EditorUc·Slack */
export function AiCallConsultationCarpReportSection({
  state,
  patchConsultation,
  franchiseName,
  managerName,
  alertDepth,
  formSyncKey,
  carpReportTab,
  onCarpReportTabChange,
}: Props) {
  const { handleModal } = useModal();
  const franchiseCode = useAtomValue(franchiseCodeAtom);
  const franchiseId = useAtomValue(franchiseIdAtom);
  // Consultation.tsx와 동일: 직영점(H/HH)에서만 Slack 전송
  const canShowSlackButton = franchiseCode === 'H' || franchiseCode === 'HH';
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
  });
  const [capBusy, setCapBusy] = useState(false);
  const [reportBusy, setReportBusy] = useState(false);
  const [generatedAudiogramImageFile, setGeneratedAudiogramImageFile] =
    useState<File | null>(null);

  const methods = useForm<AiCallCarpFormValues>({
    defaultValues: {
      complain: '',
      action: '',
      record: '',
      plan: '',
      transcript: '',
      reportPreviewText: '',
    },
  });

  const { control, watch, reset, setValue, getValues } = methods;
  const suppressWatchPatchRef = useRef(false);

  const captureAudiogramImageFile =
    useCallback(async (): Promise<File | null> => {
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
    }, []);

  // formSyncKey만 의존: 부모가 dataUpdatedAt·서버 CARP 해시·hydration epoch를 넣어 refetch/지연 채움 시에만 리셋한다.
  useEffect(() => {
    setGeneratedAudiogramImageFile(null);
    onCarpReportTabChange('carp');
    suppressWatchPatchRef.current = true;
    const d = state.consultationDraft;
    const rawReport = d.reportPreviewText ?? '';
    const reportHtml = rawReport.trim()
      ? prependCaseReportHeaderHtml(
          caseReportPlainTextToEditorHtml(rawReport),
          { franchiseName: franchiseName || '', userName: managerName || '' },
        )
      : '';
    reset({
      complain: carpPlainToEditorHtml(d.complain ?? ''),
      action: carpPlainToEditorHtml(d.action ?? ''),
      record: carpPlainToEditorHtml(d.record ?? ''),
      plan: carpPlainToEditorHtml(d.plan ?? ''),
      transcript: d.transcript ?? '',
      reportPreviewText: reportHtml,
    });
    const flushTimer = window.setTimeout(() => {
      suppressWatchPatchRef.current = false;
      const v = getValues();
      patchConsultation({
        complain: v.complain ?? '',
        action: v.action ?? '',
        record: v.record ?? '',
        plan: v.plan ?? '',
        transcript: v.transcript ?? '',
        reportPreviewText: v.reportPreviewText ?? '',
      });
    }, WATCH_PATCH_SUPPRESS_MS);
    return () => clearTimeout(flushTimer);
    // 의존성에 state.consultationDraft를 넣지 않음: patchConsultation으로 draft가 갱신될 때마다 reset이 재실행되어 무한 루프·에디터 초기화가 난다.
  }, [
    formSyncKey,
    franchiseName,
    managerName,
    onCarpReportTabChange,
    reset,
    getValues,
    patchConsultation,
  ]);

  useEffect(() => {
    const sub = watch((vals) => {
      if (suppressWatchPatchRef.current) {
        return;
      }
      patchConsultation({
        complain: vals.complain ?? '',
        action: vals.action ?? '',
        record: vals.record ?? '',
        plan: vals.plan ?? '',
        transcript: vals.transcript ?? '',
        reportPreviewText: vals.reportPreviewText ?? '',
      });
    });
    return () => sub.unsubscribe();
  }, [watch, patchConsultation]);

  const complainW = useWatch({ control, name: 'complain' });
  const actionW = useWatch({ control, name: 'action' });
  const recordW = useWatch({ control, name: 'record' });
  const planW = useWatch({ control, name: 'plan' });
  const reportPreviewW = useWatch({ control, name: 'reportPreviewText' });

  const hasClassifiedCarp = useMemo(
    () =>
      stripTags(complainW).length > 0 ||
      stripTags(actionW).length > 0 ||
      stripTags(recordW).length > 0 ||
      stripTags(planW).length > 0,
    [complainW, actionW, recordW, planW],
  );

  const canSendSlack = useMemo(() => {
    const reportHtml = (reportPreviewW ?? '').trim();
    return editorHtmlToSlackPlainText(reportHtml).trim().length > 0;
  }, [reportPreviewW]);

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
  }, [carpReportTab, generatedAudiogramImageFile, captureAudiogramImageFile]);

  const blockUi = capBusy || reportBusy;

  const reportPreviewMutation = useMutation({
    meta: { skipGlobalLoading: true },
    mutationFn: async (payload: ReportGenerationPayload) => {
      const res = await postConsultationReportPreviewApi({
        ...payload,
        audiogram: state.consultationDraft.audiogram ?? null,
        franchiseName: franchiseName || null,
        managerName: managerName || null,
        llmProvider,
      });
      return res.data;
    },
  });

  const generateReportAfterCarp = async (payload: ReportGenerationPayload) => {
    setReportBusy(true);
    try {
      const reportRes = await reportPreviewMutation.mutateAsync(payload);
      if (reportRes.code !== '0000' || !reportRes.result) {
        throw new Error(
          reportRes.message ?? '내부공유메모 생성에 실패했습니다.',
        );
      }
      const imageFile = await captureAudiogramImageFile();
      if (imageFile) {
        setGeneratedAudiogramImageFile(imageFile);
      }
      const reportHtml = caseReportPlainTextToEditorHtml(reportRes.result);
      const reportHtmlWithHeader = prependCaseReportHeaderHtml(reportHtml, {
        franchiseName: franchiseName || '',
        userName: managerName || '',
      });
      setValue('reportPreviewText', reportHtmlWithHeader);
      handleModal({
        isOpen: true,
        type: 'confirm',
        depth: alertDepth,
        contents: '내부공유메모 생성이 완료되었습니다!',
      });
    } catch (err: unknown) {
      handleModal({
        isOpen: true,
        type: 'alert',
        depth: alertDepth,
        contents:
          (err as { response?: { data?: { message?: string } } })?.response
            ?.data?.message ??
          (err as Error)?.message ??
          '내부공유메모 생성 중 오류가 발생했습니다.',
      });
    } finally {
      setReportBusy(false);
    }
  };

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

  const handleSendReportToSlack = async () => {
    const reportHtml = (getValues('reportPreviewText') ?? '').trim();
    const reportTextPlain = editorHtmlToSlackPlainText(reportHtml);
    if (!reportTextPlain) {
      handleModal({
        isOpen: true,
        type: 'alert',
        depth: alertDepth,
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
      setValue('reportPreviewText', reportHtml);
      handleModal({
        isOpen: true,
        type: 'confirm',
        depth: alertDepth,
        contents: 'Slack 전송이 완료되었습니다.',
      });
    } catch (err: unknown) {
      handleModal({
        isOpen: true,
        type: 'alert',
        depth: alertDepth,
        contents:
          (err as { response?: { data?: { message?: string } } })?.response
            ?.data?.message ??
          (err as Error)?.message ??
          'Slack 전송 중 오류가 발생했습니다.',
      });
    }
  };

  const capMutation = useMutation({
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
        transcriptForReport: payload.transcript,
      };
    },
    onSuccess: ({ data, generateReportAfterClassify, transcriptForReport }) => {
      setValue('complain', carpPlainToEditorHtml(data.result.complain));
      setValue('action', carpPlainToEditorHtml(data.result.action));
      setValue('record', carpPlainToEditorHtml(data.result.record));
      setValue('plan', carpPlainToEditorHtml(data.result.plan));
      if (generateReportAfterClassify) {
        void generateReportAfterCarp({
          complain: data.result.complain,
          action: data.result.action,
          record: data.result.record,
          plan: data.result.plan,
          transcript: transcriptForReport,
        });
      }
    },
    onError: (err: unknown) => {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message ??
        (err as Error)?.message ??
        'CARP 분류 중 오류가 발생했습니다.';
      handleModal({
        isOpen: true,
        type: 'alert',
        depth: alertDepth,
        contents: msg,
      });
    },
    onSettled: () => setCapBusy(false),
  });

  /** 원문분석·내부공유메모 LLM에는 전사 파일 전체가 있으면 그것을 우선한다. */
  const transcriptForLlm = () => {
    const full = (state.callAiFullTranscript ?? '').trim();
    return full || String(getValues('transcript') ?? '').trim();
  };

  const classifyCarp = (generateReportAfterClassify: boolean) => {
    if (!guardLlmClassifyOrWarn()) {
      return;
    }
    const target = transcriptForLlm();
    if (!target) {
      handleModal({
        isOpen: true,
        type: 'alert',
        depth: alertDepth,
        contents: '녹음 텍스트가 비어 있어 CARP 분류를 진행할 수 없습니다.',
      });
      return;
    }
    onCarpReportTabChange('carp');
    setCapBusy(true);
    capMutation.mutate({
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
      transcript: transcriptForLlm(),
    };
    if (
      !stripTags(payload.complain) &&
      !stripTags(payload.action) &&
      !stripTags(payload.record) &&
      !stripTags(payload.plan)
    ) {
      handleModal({
        isOpen: true,
        type: 'alert',
        depth: alertDepth,
        contents:
          'CARP 내용이 비어 있어 내부공유메모 재생성을 진행할 수 없습니다.',
      });
      return;
    }
    void generateReportAfterCarp(payload);
  };

  const slackPending = reportSlackMutation.isPending;

  return (
    <FormProvider {...methods}>
      <div className="ai-call-carp-report-wrap min-w-0">
        <div className="d-flex align-items-center justify-content-between mb-15px">
          <div className="table_stats mb-0">상담 내용</div>
          <ConsultationLlmProviderToggle
            llmProvider={llmProvider}
            onChange={setLlmProvider}
            isProviderAvailable={isProviderAvailable}
            onUnavailableSelect={onUnavailableSelect}
            disabled={blockUi || slackPending}
          />
        </div>

        <textarea
          className="form-control f-regular"
          style={{ minHeight: 200, resize: 'vertical' }}
          placeholder="고객 상담 내용을 입력해 주세요."
          {...methods.register('transcript')}
        />

        <div className="mt-20px">
          <div className="flex-start-between flex-wrap mb-20px">
            <Tabs
              className="my_tabs"
              activeKey={carpReportTab}
              onSelect={(k) => {
                if (k === 'carp' || k === 'report') {
                  onCarpReportTabChange(k);
                }
              }}
            >
              <Tab eventKey="report" title="내부공유메모" />
              <Tab eventKey="carp" title="CARP 분류" />
            </Tabs>

            <div className="d-flex align-items-center gap-8px">
              {hasClassifiedCarp && (
                <button
                  type="button"
                  className="btn btn-light color-3 btn_sm"
                  onClick={
                    carpReportTab === 'carp'
                      ? onReclassifyCarpOnly
                      : onRegenerateReport
                  }
                  disabled={
                    blockUi ||
                    slackPending ||
                    (carpReportTab === 'carp' && !canUseLlmClassify)
                  }
                  title={
                    carpReportTab === 'carp' && !canUseLlmClassify
                      ? '등록된 LLM 키가 없습니다. 본사에 문의해주세요.'
                      : undefined
                  }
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
                className="btn btn-light color-3 btn_sm"
                onClick={onClassifyCarp}
                disabled={blockUi || slackPending || !canUseLlmClassify}
                title={
                  !canUseLlmClassify
                    ? '등록된 LLM 키가 없습니다. 본사에 문의해주세요.'
                    : undefined
                }
              >
                {capBusy ? '원문분석중입니다.' : '원문분석'}
              </button>
            </div>
          </div>

          {carpReportTab === 'carp' && (
            <div className="mt-15px position-relative">
              <div
                className={`grid_2 gap-15px${capBusy ? ' opacity-50' : ''}`}
                style={{
                  pointerEvents: capBusy ? 'none' : undefined,
                  transition: 'opacity 0.2s ease',
                }}
              >
                <article className="stt_carp_item">
                  <div className="carp_header">Complain</div>
                  <EditorUc
                    control={control}
                    name="complain"
                    content={complainW}
                    height={CARP_EDITOR_H}
                    fixedHeightWithScroll
                    className="carp_editor"
                  />
                </article>
                <article className="stt_carp_item">
                  <div className="carp_header">Action</div>
                  <EditorUc
                    control={control}
                    name="action"
                    content={actionW}
                    height={CARP_EDITOR_H}
                    fixedHeightWithScroll
                    className="carp_editor"
                  />
                </article>
                <article className="stt_carp_item">
                  <div className="carp_header">Record</div>
                  <EditorUc
                    control={control}
                    name="record"
                    content={recordW}
                    height={CARP_EDITOR_H}
                    fixedHeightWithScroll
                    className="carp_editor"
                  />
                </article>
                <article className="stt_carp_item">
                  <div className="carp_header">Plan</div>
                  <EditorUc
                    control={control}
                    name="plan"
                    content={planW}
                    height={CARP_EDITOR_H}
                    fixedHeightWithScroll
                    className="carp_editor"
                  />
                </article>
              </div>
              {capBusy && (
                <div
                  className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column align-items-center justify-content-center rounded"
                  style={{
                    zIndex: 4,
                    backgroundColor: 'rgba(255, 255, 255, 0.78)',
                    backdropFilter: 'blur(1px)',
                  }}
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
                    CARP 분류 중입니다.
                  </span>
                </div>
              )}
            </div>
          )}

          {carpReportTab === 'report' && (
            <div className="mt-15px position-relative">
              <div
                className={reportBusy ? 'opacity-50' : ''}
                style={{
                  pointerEvents: reportBusy ? 'none' : undefined,
                  transition: 'opacity 0.2s ease',
                }}
              >
                <article className="stt_carp_item mb-12px">
                  <div className="carp_header">오디오그램</div>
                  {reportTabAudiogramUrl ? (
                    <div
                      className="p-10px d-flex justify-content-center align-items-center"
                      style={{
                        overflow: 'auto',
                        maxHeight: 'min(220px, 32vh)',
                        background: '#fff',
                      }}
                    >
                      <img
                        src={reportTabAudiogramUrl}
                        alt="오디오그램"
                        style={{
                          maxWidth: '100%',
                          maxHeight: 'min(200px, 28vh)',
                          width: 'auto',
                          height: 'auto',
                          display: 'block',
                          objectFit: 'contain',
                        }}
                      />
                    </div>
                  ) : (
                    <div className="card mycard norecords ver2">
                      <div className="card-body text-center">
                        오늘 날짜의 오디오그램이 등록되지 않았습니다.
                        <br />
                        오디오그램을 등록해주세요.
                      </div>
                    </div>
                  )}
                </article>
                <article className="stt_carp_item mb-12px">
                  <div className="carp_header">내부공유메모</div>
                  <EditorUc
                    control={control}
                    name="reportPreviewText"
                    content={reportPreviewW ?? ''}
                    height={440}
                    fixedHeightWithScroll
                    className="carp_editor"
                  />
                </article>
                {canShowSlackButton && (
                  <button
                    className="btn btn-primary color-3 btn_sm"
                    type="button"
                    disabled={reportBusy || slackPending || !canSendSlack}
                    onClick={() => {
                      void handleSendReportToSlack();
                    }}
                  >
                    {slackPending ? '전송중...' : 'Slack으로 전송'}
                  </button>
                )}
              </div>
              {reportBusy && (
                <div
                  className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column align-items-center justify-content-center rounded"
                  style={{
                    zIndex: 4,
                    backgroundColor: 'rgba(255, 255, 255, 0.78)',
                    backdropFilter: 'blur(1px)',
                  }}
                  aria-live="polite"
                  aria-busy="true"
                >
                  <div
                    className="spinner-border text-primary mb-12px"
                    role="status"
                    style={{ width: '2.25rem', height: '2.25rem' }}
                  >
                    <span className="visually-hidden">
                      내부공유메모 생성 중
                    </span>
                  </div>
                  <span className="color-2 fs-14 f-medium">
                    내부공유메모 생성 중입니다.
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </FormProvider>
  );
}
