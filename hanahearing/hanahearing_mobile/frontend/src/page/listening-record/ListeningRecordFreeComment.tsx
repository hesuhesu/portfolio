import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import LocalNavPublish from '@/publishing/common/components/navigation/LocalNavPublish';
import { LoggedInListeningRecordChrome } from './features/LoggedInListeningRecordChrome';
import { getActiveCode, getActiveSession } from '@/common/utils/deviceStore';
import { toAppPath } from '@/common/utils/routePath';
import { isInAppWebView } from '@/common/utils/webViewSafeArea';
import {
  BRIDGE_CODE,
  type AmbientUploadResultPayload,
} from '@/common/bridge/listeningBridgeTypes';
import {
  postBridgeCode,
  subscribeNativeBridge,
} from '@/common/bridge/nativeBridge';
import { markNativeMicrophoneGranted } from '@/common/utils/nativeBridge';
import { useGetEmaCalendarDaily } from './hooks/useGetEmaCalendarDaily';
import { usePostSurveyStart } from './hooks/usePostSurveyStart';
import { usePostSurveySubmit } from './hooks/usePostSurveySubmit';
import { useEmaStreamingStt } from './hooks/useEmaStreamingStt';
import {
  getAllDailyRounds,
  isEmaRecordWindowExpired,
} from './utils/emaCalendar';
import {
  LISTENING_RECORD_PRACTICE_PATHS,
  PRACTICE_DAILY_SEQUENCE,
  type ListeningRecordPracticeMode,
} from './listeningRecordPracticePaths';
import { LISTENING_RECORD_PATHS } from './listeningRecordPaths';
import type { FreeCommentLocationState } from './listeningRecordFreeCommentState';
// [보류] 건너뛰기 안내 모달 — 추후 복원 가능
// import ListeningRecordSkipConfirmModal from './features/ListeningRecordSkipConfirmModal';
import ListeningRecordSaveProgress, {
  type SaveProgressStep,
} from './features/ListeningRecordSaveProgress';
import ListeningRecordVoiceRecording from './features/ListeningRecordVoiceRecording';
import { COMMENT_MAX_LENGTH } from './utils/mergeSttIntoComment';
import { emaStreamingSttEngine } from './utils/emaStreamingSttEngine';

type ListeningRecordFreeCommentProps = {
  practiceMode?: ListeningRecordPracticeMode;
};

function getApiErrorMessage(err: unknown, fallback: string): string {
  const message = (err as { response?: { data?: { message?: string } } })
    ?.response?.data?.message;
  return message?.trim() || fallback;
}

function formatRecordingTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

const AMBIENT_UPLOAD_TIMEOUT_MS = 60_000;

/** 실기록↔연습·세션 전환 구분 — 컴포넌트 remount 간 유지 */
let lastFreeCommentListeningKey: string | null = null;

function buildListeningSessionKey(
  practice: boolean,
  sid: string | null | undefined,
) {
  return `${practice ? 'practice' : 'survey'}:${sid ?? 'web'}`;
}

type AmbientUploadRequest = {
  sessionId: string;
  dailySequence: number;
  accessToken: string;
  refreshToken: string;
  apiBaseUrl: string;
};

/** 앱에 객관식 음성 업로드를 요청하고 성공/실패 응답을 기다림 */
function requestNativeAmbientUpload(
  request: AmbientUploadRequest,
): Promise<{ ok: boolean; message?: string }> {
  return new Promise((resolve) => {
    let settled = false;
    const finish = (result: { ok: boolean; message?: string }) => {
      if (settled) return;
      settled = true;
      unsubscribe();
      resolve(result);
    };

    const unsubscribe = subscribeNativeBridge((message) => {
      const payload = message.payload as AmbientUploadResultPayload;
      if (payload?.sessionId !== request.sessionId) return;
      if (message.code === BRIDGE_CODE.AMBIENT_UPLOAD_SUCCESS) {
        finish({ ok: true });
      } else if (message.code === BRIDGE_CODE.AMBIENT_UPLOAD_ERROR) {
        finish({ ok: false, message: payload.message });
      }
    });

    postBridgeCode(BRIDGE_CODE.UPLOAD_AMBIENT, request);

    setTimeout(() => {
      finish({
        ok: false,
        message:
          '객관식 음성 업로드 응답 시간이 초과되었습니다. 네트워크 상태를 확인한 뒤 다시 시도해 주세요.',
      });
    }, AMBIENT_UPLOAD_TIMEOUT_MS);
  });
}

/** 설문 완료 후 자유기술(선택) — 같은 칸에서 직접 작성·실시간 STT 녹음 */
function ListeningRecordFreeComment({
  practiceMode,
}: ListeningRecordFreeCommentProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as FreeCommentLocationState | null;

  const [comment, setComment] = useState('');
  const [submitError, setSubmitError] = useState<string | null>(null);
  // [보류] 건너뛰기 안내 모달 상태 — 추후 복원 가능
  // const [isSkipConfirmOpen, setIsSkipConfirmOpen] = useState(false);
  // Combine isSubmitting between both uses if needed for later logic.
  const [isSubmitting, setIsSubmitting] = useState(false);
  // 저장 진행 단계 오버레이 — null: 미표시, 0: 웹 저장, 1: 앱 업로드, 2: 완료
  const [saveStep, setSaveStep] = useState<SaveProgressStep | null>(null);
  // 1단계(응답 저장) 완료 회차 — 재시도 시 1단계 재제출(ALREADY_COMPLETED) 방지용
  const committedDailySequenceRef = useRef<number | null>(null);

  const flow = state?.flow ?? (practiceMode ? 'practice' : 'survey');
  const isPractice = flow === 'practice';

  // Comment text state
  const handleTranscriptChange = useCallback((text: string) => {
    setComment(text.slice(0, COMMENT_MAX_LENGTH));
  }, []);

  // Streaming STT (웹) — 자유기술 음성·텍스트 동시 입력
  const {
    isRecording,
    isConnecting,
    isMicActive,
    isRefining,
    isLiveRefining,
    elapsedSeconds,
    audioBlob,
    audioUrl,
    error: sttError,
    startRecording,
    stopRecording,
    cancelRecording,
    clearRecording,
    applyManualText,
  } = useEmaStreamingStt({ onTranscriptChange: handleTranscriptChange });

  // API hooks
  const { mutateAsync: submitSurvey } = usePostSurveySubmit();
  const { mutateAsync: startSurvey } = usePostSurveyStart();

  const mode =
    state?.practiceMode ??
    practiceMode ??
    (isPractice ? 'onboarding' : 'loggedIn');
  const practicePaths = LISTENING_RECORD_PRACTICE_PATHS[mode];
  const isOnboardingPractice = isPractice && mode === 'onboarding';

  const completePath = isPractice
    ? toAppPath(practicePaths.complete)
    : toAppPath(LISTENING_RECORD_PATHS.complete);
  const hubPath = isPractice
    ? toAppPath(practicePaths.firstBack)
    : toAppPath(LISTENING_RECORD_PATHS.hub);

  const today = format(new Date(), 'yyyy-MM-dd');
  const activeCode = getActiveCode();
  const { data: dailyData } = useGetEmaCalendarDaily(
    isPractice ? null : activeCode,
    today,
  );

  const sendTime = useMemo(() => {
    if (
      isPractice ||
      state?.dailySequence == null ||
      state.dailySequence <= 0
    ) {
      return null;
    }
    const rounds = getAllDailyRounds(dailyData?.rounds ?? []);
    return (
      rounds.find((round) => round.dailySequence === state.dailySequence)
        ?.sendTime ?? null
    );
  }, [dailyData?.rounds, isPractice, state?.dailySequence]);

  const isRecordWindowExpired =
    !isPractice && isEmaRecordWindowExpired(sendTime);

  const isStreamActive = isRecording || isConnecting || isRefining;
  const sessionId = state?.sessionId ?? null;

  useEffect(() => {
    if (!state?.answers?.length) {
      navigate(hubPath, { replace: true });
      return;
    }
    if (isInAppWebView() && !sessionId && !isPractice) {
      navigate(hubPath, { replace: true });
    }
  }, [hubPath, isPractice, navigate, sessionId, state?.answers?.length]);

  useEffect(() => {
    if (isInAppWebView() && sessionId) {
      markNativeMicrophoneGranted();
    }
  }, [sessionId]);

  // 새 청취/연습 세션 진입 시 이전 STT·입력 텍스트 제거 (실기록↔연습 전환 포함)
  useEffect(() => {
    const nextKey = buildListeningSessionKey(isPractice, sessionId);
    if (lastFreeCommentListeningKey === nextKey) {
      return;
    }
    lastFreeCommentListeningKey = nextKey;
    setComment('');
    clearRecording();
  }, [clearRecording, isPractice, sessionId]);

  if (!state?.answers?.length) {
    return null;
  }

  const handleStartRecording = async () => {
    try {
      await startRecording(comment, { keepTranscript: true });
    } catch {
      // onError 콜백에서 메시지 표시
    }
  };

  const handleStopRecording = async () => {
    try {
      if (isConnecting) {
        await cancelRecording();
        return;
      }
      await stopRecording();
    } catch {
      // onError 콜백에서 메시지 표시
    }
  };

  const handleRestartRecording = async () => {
    // 자유기술 직접 입력 내용은 유지하고, 새 녹음 결과만 뒤에 이어붙인다.
    clearRecording({ keepTranscript: true });
    emaStreamingSttEngine.resetIdleTranscript(comment);
    try {
      await startRecording(comment, { keepTranscript: true });
    } catch {
      // onError 콜백에서 메시지 표시
    }
  };

  const handleCommentChange = (value: string) => {
    const next = value.slice(0, COMMENT_MAX_LENGTH);
    setComment(next);
    if (isStreamActive) {
      applyManualText(next);
    }
  };

  const handleSubmit = async () => {
    if (isStreamActive) {
      setSubmitError('녹음을 종료한 뒤 저장해 주세요.');
      return;
    }

    setSubmitError(null);
    setIsSubmitting(true);

    if (isRecordWindowExpired) {
      setSubmitError(
        '기록 가능 시간이 지났습니다. 수신 시각으로부터 1시간 이내에만 저장할 수 있습니다.',
      );
      setIsSubmitting(false);
      return;
    }

    const trimmedComment = comment.trim();

    try {
      // 1단계: 응답 + 자유기술 음성 저장 (이미 저장된 회차면 스킵 = 객관식 업로드만 재시도)
      let submitResult: Awaited<ReturnType<typeof submitSurvey>> | undefined;
      if (committedDailySequenceRef.current == null) {
        setSaveStep(0);
        let dailySequence = state.dailySequence;
        if (dailySequence == null || (!isPractice && dailySequence <= 0)) {
          const started = await startSurvey({
            dailySequence: isPractice ? PRACTICE_DAILY_SEQUENCE : undefined,
          });
          dailySequence = started.dailySequence;
        }

        if (dailySequence == null) {
          throw new Error('기록 회차를 확인할 수 없습니다.');
        }

        submitResult = await submitSurvey({
          dailySequence,
          answers: state.answers,
          comment: trimmedComment,
          emaCommentRecord: audioBlob,
        });
        committedDailySequenceRef.current = dailySequence;
      }

      const dailySequence = committedDailySequenceRef.current;

      // 2단계: 앱이 객관식 음성을 백엔드로 직접 업로드 (실전 기록 + 세션 있을 때만)
      if (isInAppWebView() && sessionId && !isPractice) {
        setSaveStep(1);
        const session = getActiveSession();
        const uploadResult = await requestNativeAmbientUpload({
          sessionId,
          dailySequence,
          accessToken: session?.accessToken ?? '',
          refreshToken: session?.refreshToken ?? '',
          apiBaseUrl: import.meta.env.VITE_SERVER_URL_MOBILE ?? '',
        });

        if (!uploadResult.ok) {
          setSaveStep(null);
          setSubmitError(
            uploadResult.message ?? '객관식 음성 업로드에 실패했습니다.',
          );
          setIsSubmitting(false);
          return;
        }
      } else if (isInAppWebView() && sessionId && isPractice) {
        postBridgeCode(BRIDGE_CODE.LISTENING_SESSION_CANCEL, {
          sessionId,
          reason: 'submitted',
        });
      }

      // 완료(2/2) — 잠시 노출 후 완료 페이지로 이동
      setSaveStep(2);
      await new Promise((resolve) => setTimeout(resolve, 700));

      navigate(completePath, {
        replace: true,
        state: {
          answers: state.answers,
          returnTo: state.returnTo,
          dailySequence,
          earnedPoints: submitResult?.earnedPoints ?? 0,
          milestoneBonusPoints: submitResult?.milestoneBonusPoints ?? 0,
          freeComment: {
            text: trimmedComment || null,
            audioUrl,
          },
        },
      });
    } catch (err: unknown) {
      setSaveStep(null);
      setSubmitError(
        getApiErrorMessage(
          err,
          isPractice
            ? '연습 기록 제출에 실패했습니다.'
            : '기록 제출에 실패했습니다.',
        ),
      );
      setIsSubmitting(false);
    }
  };

  // 저장: 작성 여부와 무관하게 바로 저장 → 종결 (연습·실전 공통)
  // - 무언가 작성하면: 저장 → 종결
  // - 작성하지 않으면: 추가 내용 없이 저장 → 종결
  const handleSaveClick = () => {
    if (isStreamActive) {
      setSubmitError('녹음을 종료한 뒤 저장해 주세요.');
      return;
    }
    void handleSubmit();
  };

  /* [보류] 기존 건너뛰기 + 추가 적립 안내 모달 흐름 — 추후 복원 가능
  const promptSubmitIfNeeded = () => {
    if (isStreamActive) {
      setSubmitError('녹음을 종료한 뒤 저장해 주세요.');
      return;
    }
    if (isPractice) {
      void handleSubmit();
      return;
    }
    // 음성 녹음 여부와 관계없이 textarea가 비어 있으면 추가 적립 안내 모달
    if (!comment.trim()) {
      setIsSkipConfirmOpen(true);
      return;
    }
    void handleSubmit();
  };

  const handleSkipClick = () => {
    promptSubmitIfNeeded();
  };

  const handleSkipConfirm = () => {
    setIsSkipConfirmOpen(false);
    void handleSubmit();
  };
  */

  const showTopBar = !isPractice || mode === 'loggedIn';
  const showOnboardingNav = mode === 'onboarding' && !isPractice;
  const navMenu3 = isPractice ? '연습' : '기록 작성';
  const hasVoiceRecording = Boolean(audioBlob && !isRecording && !isConnecting);
  const showRecordingTimer =
    isRecording || isConnecting || hasVoiceRecording || isRefining;
  const isTranscriptReady = hasVoiceRecording && !isRefining && !sttError;
  const pageTitle = isPractice ? '청취 기록 연습' : '청취 기록';
  const commentPlaceholder =
    isConnecting && !isMicActive
      ? '녹음을 준비하는 중입니다...'
      : isConnecting && isMicActive
        ? '마이크가 연결되었습니다. STT 서버에 연결 중입니다...'
        : isRecording
          ? '말씀하시면 실시간으로 텍스트가 변환됩니다.'
          : '직접 작성하거나 음성으로 녹음해 주세요.';

  const pageHeader = (
    <>
      {/* '선택' 배지 제거 — 제목만 노출 */}
      <p className="fw-600 f-16px lh-140 flex_row_center mb-12px">
        {pageTitle}
      </p>
      {/* 안내문은 기존 문구 유지하되 가독성 위해 더 크게(f-18px) */}
      <p className="f-18px lh-140 t-grey mb-16px">
        추가로 남기고 싶은 내용이 있으면 직접 작성하거나 음성으로 녹음해 주세요.
      </p>
    </>
  );

  const formSection = (
    <div className="flex_col w-100 g-12px">
      {/* 텍스트 입력 박스를 위로 — '자유 기술' 라벨 제거 */}
      <label className="flex_col w-100 g-9px">
        <textarea
          className="my_textarea minh-180px"
          placeholder={commentPlaceholder}
          value={comment}
          onChange={(event) => handleCommentChange(event.target.value)}
          maxLength={COMMENT_MAX_LENGTH}
          disabled={isConnecting || (isRefining && !isRecording)}
          aria-label="자유 기술 입력"
          aria-busy={isConnecting || isLiveRefining}
        />
        <p className="w-100 t-right f-14px t-grey">
          {comment.length}/{COMMENT_MAX_LENGTH}
        </p>
      </label>

      {/* 음성 녹음 박스를 아래로 — 더 크고 직관적인 컬러 박스(voice_recording--accent) */}
      <div className="flex_col w-100 g-9px">
        {isTranscriptReady || showRecordingTimer ? (
          <div className="flex_row_between_center">
            <span />
            <div className="flex_row_center g-12px">
              {isRefining ? (
                <span className="t-grey fw-500 f-13px">
                  {isLiveRefining ? '실시간 보정 중...' : '보정 중...'}
                </span>
              ) : null}
              {isTranscriptReady ? (
                <span className="point fw-500 f-13px">✓ 변환완료</span>
              ) : null}
              {showRecordingTimer ? (
                <b className={`f-14px lh-140${isRecording ? ' t-red' : ''}`}>
                  {formatRecordingTime(elapsedSeconds)}
                </b>
              ) : null}
            </div>
          </div>
        ) : null}

        <ListeningRecordVoiceRecording
          embedded
          accent
          isRecording={isStreamActive}
          isPreparing={isConnecting}
          hasRecording={hasVoiceRecording}
          elapsedSeconds={elapsedSeconds}
          disabled={isSubmitting}
          onStartRecording={handleStartRecording}
          onStopRecording={handleStopRecording}
          onRestartRecording={handleRestartRecording}
          audioUrl={audioUrl}
        />
      </div>

      {sttError ? (
        <p className="input-error" role="alert">
          {sttError}
        </p>
      ) : null}
      {submitError ? (
        <p className="input-error t-center" role="alert">
          {submitError}
        </p>
      ) : null}
      {isRecordWindowExpired && !submitError ? (
        <p className="input-error t-center" role="alert">
          기록 가능 시간이 지났습니다. 수신 시각으로부터 1시간 이내에만 저장할
          수 있습니다.
        </p>
      ) : null}
    </div>
  );

  const actionSection = isOnboardingPractice ? (
    <div className="survey_practice__footer">
      <button
        type="button"
        className="color1 q-btn next"
        onClick={handleSaveClick}
        disabled={isSubmitting || isStreamActive}
      >
        {isSubmitting ? '저장 중...' : '저장'}
      </button>
    </div>
  ) : (
    <div className="w-100 mt-20px">
      <button
        type="button"
        className="color1 q-btn next w-100"
        onClick={handleSaveClick}
        disabled={isSubmitting || isStreamActive}
      >
        {isSubmitting ? '저장 중...' : '저장'}
      </button>
    </div>
  );

  return (
    <>
      {mode === 'loggedIn' && showTopBar ? (
        <LoggedInListeningRecordChrome current={navMenu3} />
      ) : null}

      {saveStep !== null ? (
        <ListeningRecordSaveProgress step={saveStep} />
      ) : null}

      {/* [보류] 건너뛰기 안내 모달 — 추후 복원 가능
      <ListeningRecordSkipConfirmModal
        isOpen={isSkipConfirmOpen}
        onClose={() => setIsSkipConfirmOpen(false)}
        onConfirm={handleSkipConfirm}
      />
      */}

      {showOnboardingNav ? (
        <LocalNavPublish
          menu1="로그인"
          menu2="청취 기록"
          menu3={navMenu3}
          to1={toAppPath('login')}
          to2={toAppPath('login/listening-record')}
          className="mb-16px"
        />
      ) : null}

      {isOnboardingPractice ? (
        <section className="survey_practice survey_practice--free_comment">
          <div className="survey_practice__sticky_header">{pageHeader}</div>
          <div className="survey_practice__body flex_col_between">
            {formSection}
            {actionSection}
          </div>
        </section>
      ) : (
        <>
          {pageHeader}
          <div className="flex_col_between flex-1">
            {formSection}
            {actionSection}
          </div>
        </>
      )}
    </>
  );
}

export default ListeningRecordFreeComment;
