import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { SurveyQuestionItem } from '@/api/ema';
import { LoggedInListeningRecordChrome } from './features/LoggedInListeningRecordChrome';
import { toAppPath } from '@/common/utils/routePath';
import { useGetSurveyQuestions } from './hooks/useGetSurveyQuestions';
import { usePostSurveyStart } from './hooks/usePostSurveyStart';
import { useSurveyPracticeFlow } from './hooks/useSurveyPracticeFlow';
import { useListeningSession } from './hooks/useListeningSession';
import { isMultiSelectQuestion } from './utils/surveyBranch';
import type { SurveyAnswer } from './utils/surveyBranch';
import { LISTENING_RECORD_PATHS } from './listeningRecordPaths';

type SurveyLocationState = {
  dailySequence?: number;
  returnTo?: string;
  resumeAnswers?: SurveyAnswer[];
};

/** 실제 청취 기록 설문 — EMA start/submit 연동 */
function ListeningRecordSurvey() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialState = (location.state as SurveyLocationState | null) ?? {};
  const fallbackReturnTo = toAppPath(LISTENING_RECORD_PATHS.hub);
  const backPath = initialState.returnTo ?? fallbackReturnTo;

  const [dailySequence, setDailySequence] = useState<number | null>(
    initialState.dailySequence ?? null,
  );
  const [startError, setStartError] = useState<string | null>(null);

  const { data, isLoading, isError, error, refetch } = useGetSurveyQuestions();
  const { mutateAsync: startSurvey } = usePostSurveyStart();

  const {
    currentQuestion,
    selectedItemIds,
    stepNumber,
    totalSteps,
    progressPercent,
    isComplete,
    validationError,
    isAdvancing,
    selectItem,
    goNext,
    goPrev,
    answers,
  } = useSurveyPracticeFlow(data?.questions, {
    firstBackPath: backPath,
    resumeAnswers: initialState.resumeAnswers,
  });

  const {
    isAmbientRecording,
    isBackgroundGrace,
    stopAmbientAndGetSessionId,
    isNativeSession,
  } = useListeningSession({
    mode: 'survey',
    dailySequence,
    hubPath: backPath,
    enabled: !isLoading && Boolean(data?.questions?.length),
  });

  useEffect(() => {
    if (dailySequence != null) return;

    let cancelled = false;

    (async () => {
      try {
        const { dailySequence: sequence } = await startSurvey({});
        if (!cancelled) {
          setDailySequence(sequence);
        }
      } catch (err) {
        if (cancelled) return;
        const message =
          (err as { response?: { data?: { message?: string } } })?.response?.data
            ?.message;
        setStartError(message?.trim() || '청취 기록을 시작할 수 없습니다.');
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [dailySequence, startSurvey]);

  useEffect(() => {
    if (!isComplete) return;

    let cancelled = false;

    void (async () => {
      const sessionId = await stopAmbientAndGetSessionId();
      if (cancelled) return;

      navigate(toAppPath(LISTENING_RECORD_PATHS.freeComment), {
        replace: true,
        state: {
          answers,
          dailySequence,
          returnTo: backPath,
          flow: 'survey',
          sessionId,
        },
      });
    })();

    return () => {
      cancelled = true;
    };
  }, [
    answers,
    backPath,
    dailySequence,
    isComplete,
    navigate,
    stopAmbientAndGetSessionId,
  ]);

  if (isLoading) {
    return (
      <>
        <LoggedInListeningRecordChrome current="기록 작성" />
        <section className="top_sec pt-20px">
          <p className="f-16px lh-140 t-grey t-center">문항을 불러오는 중...</p>
        </section>
      </>
    );
  }

  if (isError || !data?.questions?.length) {
    return (
      <>
        <LoggedInListeningRecordChrome current="기록 작성" />
        <section className="top_sec pt-20px">
          <p className="f-16px lh-140 t-grey t-center mb-16px" role="alert">
            {(error as Error | undefined)?.message ??
              '문항을 불러오지 못했습니다.'}
          </p>
          <button
            type="button"
            className="color1 q-btn next"
            onClick={() => refetch()}
          >
            다시 시도
          </button>
        </section>
      </>
    );
  }

  if (isComplete) {
    return (
      <>
        <LoggedInListeningRecordChrome current="기록 작성" />
        <section className="top_sec pt-20px">
          <p className="f-16px lh-140 t-grey t-center">
            다음 단계로 이동 중...
          </p>
        </section>
      </>
    );
  }

  if (!currentQuestion) {
    return (
      <>
        <LoggedInListeningRecordChrome current="기록 작성" />
        <section className="top_sec pt-20px">
          <p className="f-16px lh-140 t-grey t-center" role="alert">
            시작 문항을 찾을 수 없습니다.
          </p>
        </section>
      </>
    );
  }

  const isFeaturedQuestion = currentQuestion.code === 'Q1';
  const isMultiSelect = isMultiSelectQuestion(currentQuestion);

  return (
    <>
      <LoggedInListeningRecordChrome current="기록 작성" />

      <section className="survey_practice">
        <div className="survey_practice__sticky_header">
          <div className="check_progress_wrap flex_col g-12px">
            <div className="flex_row_between_center">
              <span className="fw-600 f-16px lh-140">청취 기록</span>
              <span className="fw-600 f-16px lh-140">
                {stepNumber}/{totalSteps}
              </span>
            </div>
            <div className="check_progress_bar">
              <span
                className="progress"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="f-12px t-grey lh-140">
              {dailySequence != null
                ? `${dailySequence}차 기록 · 응답은 담당 원장님께 전달됩니다.`
                : '응답은 담당 원장님께 전달됩니다.'}
            </p>
            {isNativeSession && isAmbientRecording ? (
              <p className="f-12px point lh-140">
                주변 소리를 기록하고 있어요.
              </p>
            ) : null}
            {isBackgroundGrace ? (
              <p className="f-12px t-orange lh-140" role="status">
                잠시 다른 앱으로 이동했습니다. 1분 안에 돌아와 주세요.
              </p>
            ) : null}
          </div>
        </div>

        <div className="survey_practice__body">
          <div className="flex_center_center g-12px mb-13px">
            <span className="point fw-600 f-16px lh-140 t-center">
              {isFeaturedQuestion ? '착용여부' : `질문 ${stepNumber}`}
            </span>
            {isMultiSelect ? (
              <span className="badge orange">여러 항목 선택 가능</span>
            ) : null}
          </div>

          <div className="flex_col_between flex-1">
            <fieldset className={`question_sec${isAdvancing ? ' is-advancing' : ''}`}>
              <legend
                className={isFeaturedQuestion ? 'f-32px mb-50px' : undefined}
              >
                {currentQuestion.text}
              </legend>
              <div className="flex_col g-12px">
                {currentQuestion.items.map((item: SurveyQuestionItem) => {
                  const isSelected = selectedItemIds.includes(item.itemId);
                  return (
                  <label
                    key={item.itemId}
                    className={`q_item${isSelected ? ' active' : ''}`}
                  >
                    <span className="q_text">{item.text}</span>
                    <input
                      type={isMultiSelect ? 'checkbox' : 'radio'}
                      name={`question-${currentQuestion.questionId}`}
                      className={`circle_check${!isMultiSelect && isFeaturedQuestion ? ' view_none' : ''}`}
                      checked={isSelected}
                      disabled={isAdvancing}
                      onChange={() => selectItem(item.itemId)}
                    />
                  </label>
                  );
                })}
              </div>
            </fieldset>

            {validationError ? (
              <p className="input-error t-center mt-12px" role="alert">
                {validationError}
              </p>
            ) : null}

            <div className="flex_row_center g-15px mt-20px">
              {stepNumber > 1 ? (
              <button
                type="button"
                className="grey q-btn prev"
                onClick={goPrev}
                disabled={isAdvancing}
              >
                이전
              </button>
              ) : null}
              <button
                type="button"
                className="color1 q-btn next"
                onClick={goNext}
                disabled={isAdvancing}
              >
                다음
              </button>
            </div>
          </div>
        </div>
      </section>

      {startError && (
        <div className="modal-overlay" style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.4)' }}>
          <div className="modal-content" style={{ background: '#fff', borderRadius: 12, padding: '24px 20px', width: '80%', maxWidth: 320, textAlign: 'center' }}>
            <p className="f-16px lh-140 mb-20px" role="alert">
              {startError}
            </p>
            <button
              type="button"
              className="color1 q-btn next"
              style={{ width: '100%' }}
              onClick={() => navigate(backPath)}
            >
              확인
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default ListeningRecordSurvey;
