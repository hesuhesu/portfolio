import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { SurveyQuestionItem } from '@/api/ema';
import LocalNavPublish from '@/publishing/common/components/navigation/LocalNavPublish';
import { LoggedInListeningRecordChrome } from './features/LoggedInListeningRecordChrome';
import { toAppPath } from '@/common/utils/routePath';
import { useGetSurveyQuestions } from './hooks/useGetSurveyQuestions';
import { usePostSurveyStart } from './hooks/usePostSurveyStart';
import { useSurveyPracticeFlow } from './hooks/useSurveyPracticeFlow';
import { useListeningSession } from './hooks/useListeningSession';
import { isMultiSelectQuestion } from './utils/surveyBranch';
import type { SurveyAnswer } from './utils/surveyBranch';
import {
  LISTENING_RECORD_PRACTICE_PATHS,
  PRACTICE_DAILY_SEQUENCE,
  type ListeningRecordPracticeMode,
} from './listeningRecordPracticePaths';

type PracticeLocationState = {
  returnTo?: string;
  resumeAnswers?: SurveyAnswer[];
  dailySequence?: number;
};

type ListeningRecordPracticeProps = {
  mode?: ListeningRecordPracticeMode;
};

/** 청취 상태 기록 연습 — EMA /survey/questions 기반 동적 분기 설문 */
function ListeningRecordPractice({
  mode = 'onboarding',
}: ListeningRecordPracticeProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const paths = LISTENING_RECORD_PRACTICE_PATHS[mode];
  const returnTo =
    (location.state as PracticeLocationState | null)?.returnTo ??
    toAppPath(paths.firstBack);
  const resumeAnswers = (location.state as PracticeLocationState | null)
    ?.resumeAnswers;
  const [dailySequence, setDailySequence] = useState<number | null>(
    (location.state as PracticeLocationState | null)?.dailySequence ?? null,
  );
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
    firstBackPath: returnTo,
    resumeAnswers,
  });

  const {
    isAmbientRecording,
    isBackgroundGrace,
    stopAmbientAndGetSessionId,
    isNativeSession,
    sessionError,
  } = useListeningSession({
    mode: 'practice',
    dailySequence: PRACTICE_DAILY_SEQUENCE,
    hubPath: returnTo,
    enabled: !isLoading && Boolean(data?.questions?.length),
  });

  useEffect(() => {
    if (dailySequence != null) return;

    let cancelled = false;

    (async () => {
      try {
        const { dailySequence: sequence } = await startSurvey({
          dailySequence: PRACTICE_DAILY_SEQUENCE,
        });
        if (!cancelled) {
          setDailySequence(sequence);
        }
      } catch {
        // 연습은 시간 제한 없음 — 실패해도 문항 표시, 제출 시 재시도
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

      navigate(toAppPath(paths.freeComment), {
        replace: true,
        state: {
          answers,
          dailySequence: dailySequence ?? PRACTICE_DAILY_SEQUENCE,
          returnTo,
          flow: 'practice',
          practiceMode: mode,
          sessionId,
        },
      });
    })();

    return () => {
      cancelled = true;
    };
  }, [
    answers,
    dailySequence,
    isComplete,
    mode,
    navigate,
    paths.freeComment,
    returnTo,
    stopAmbientAndGetSessionId,
  ]);

  if (isLoading) {
    return (
      <>
        {mode === 'loggedIn' ? <LoggedInListeningRecordChrome current="연습" /> : null}
        <section className="top_sec pt-20px">
          <p className="f-16px lh-140 t-grey t-center">문항을 불러오는 중...</p>
        </section>
      </>
    );
  }

  if (isError || !data?.questions?.length) {
    return (
      <>
        {mode === 'loggedIn' ? <LoggedInListeningRecordChrome current="연습" /> : null}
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
        {mode === 'loggedIn' ? <LoggedInListeningRecordChrome current="연습" /> : null}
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
        {mode === 'loggedIn' ? <LoggedInListeningRecordChrome current="연습" /> : null}
        <section className="top_sec pt-20px">
          <p className="f-16px lh-140 t-grey t-center" role="alert">
            시작 문항을 찾을 수 없습니다.
          </p>
        </section>
      </>
    );
  }

  const isMultiSelect = isMultiSelectQuestion(currentQuestion);

  return (
    <>
      {mode === 'loggedIn' ? (
        <LoggedInListeningRecordChrome current="연습" />
      ) : (
        <LocalNavPublish
          menu1="로그인"
          menu2="청취 기록"
          menu3="연습"
          to1={toAppPath('login')}
          to2={toAppPath('login/listening-record')}
          className="mb-16px"
        />
      )}

      <section className="survey_practice">
        <div className="survey_practice__sticky_header">
          <div className="check_progress_wrap flex_col g-12px">
            <div className="flex_row_between_center">
              <span className="fw-600 f-16px lh-140">청취 기록 연습</span>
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
              연습 모드입니다. 응답은 저장되지 않습니다.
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
            {sessionError ? (
              <p className="f-12px input-error lh-140 t-center" role="alert">
                {sessionError}
              </p>
            ) : null}
          </div>
        </div>

        <div className="survey_practice__body">
          <div className="flex_center_center g-12px mb-13px">
            <span className="point fw-600 f-16px lh-140 t-center">
              질문 {stepNumber}
            </span>
            {isMultiSelect ? (
              <span className="badge orange">여러 항목 선택 가능</span>
            ) : null}
          </div>

          <div className="flex_col_between flex-1">
            <fieldset className={`question_sec${isAdvancing ? ' is-advancing' : ''}`}>
              <legend>{currentQuestion.text}</legend>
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
                      className="circle_check"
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
              <button
                type="button"
                className="grey q-btn prev"
                onClick={goPrev}
                disabled={isAdvancing}
              >
                이전
              </button>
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
    </>
  );
}

export default ListeningRecordPractice;
