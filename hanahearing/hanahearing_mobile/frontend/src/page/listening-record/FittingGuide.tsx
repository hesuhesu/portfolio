import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LocalNavPublish from '@/publishing/common/components/navigation/LocalNavPublish';
import { LoggedInListeningRecordChrome } from './features/LoggedInListeningRecordChrome';
import { useTts } from '@/common/hooks/useTts';
import { toAppPath } from '@/common/utils/routePath';
import { useLoginOnboarding } from '@/page/login/hooks/useLoginOnboarding';
import { completeOnboardingStep } from '@/page/login/hooks/usePostAccountOnboarding';
import { setLoginOnboardingStep } from '@/page/login/loginOnboarding';
import {
  FITTING_GUIDE_STEPS,
  FITTING_GUIDE_TOTAL,
} from './fittingGuideContent';

type FittingGuideMode = 'onboarding' | 'loggedIn';

type FittingGuideProps = {
  mode?: FittingGuideMode;
};

/** 첫 착용 적용 가이드 — 4단계 온보딩·재열람 */
function FittingGuide({ mode = 'onboarding' }: FittingGuideProps) {
  const navigate = useNavigate();
  const { state: onboarding } = useLoginOnboarding();
  const [stepIndex, setStepIndex] = useState(0);
  const [completeError, setCompleteError] = useState<string | null>(null);
  const [isCompleting, setIsCompleting] = useState(false);
  const isLoggedInMode = mode === 'loggedIn';
  const homePath = toAppPath('home');
  const backPath = isLoggedInMode ? homePath : toAppPath('login');

  const step = FITTING_GUIDE_STEPS[stepIndex];
  const ttsText = useMemo(
    () => `${step.title}. ${step.body}`,
    [step.body, step.title],
  );
  const {
    isReading,
    toggle: toggleTts,
    stop: stopTts,
    isSupported,
    error: ttsError,
  } = useTts(ttsText, { autoPlay: true });
  const stepNumber = stepIndex + 1;
  const progressPercent = (stepNumber / FITTING_GUIDE_TOTAL) * 100;
  const isLastStep = stepNumber === FITTING_GUIDE_TOTAL;
  const baseUrl = import.meta.env.BASE_URL;

  useEffect(() => {
    if (isLoggedInMode) return;

    if (!onboarding.otp) {
      navigate(toAppPath('login'), { replace: true });
      return;
    }
    if (!onboarding.listeningRecord) {
      navigate(toAppPath('login/listening-record'), { replace: true });
    }
  }, [isLoggedInMode, navigate, onboarding.listeningRecord, onboarding.otp]);

  const goPrev = useCallback(() => {
    stopTts();
    if (stepIndex === 0) {
      navigate(backPath);
      return;
    }
    setStepIndex((prev) => prev - 1);
    setCompleteError(null);
  }, [backPath, navigate, stepIndex, stopTts]);

  const goNext = useCallback(async () => {
    if (!isLastStep) {
      setStepIndex((prev) => prev + 1);
      stopTts();
      setCompleteError(null);
      return;
    }

    stopTts();

    if (isLoggedInMode) {
      navigate(homePath);
      return;
    }

    setIsCompleting(true);
    setCompleteError(null);
    const message = await completeOnboardingStep('fittingGuide');
    setIsCompleting(false);

    if (message) {
      setCompleteError(message);
      return;
    }

    setLoginOnboardingStep('fittingGuide', true);
    navigate(toAppPath('login'));
  }, [homePath, isLastStep, isLoggedInMode, navigate, stopTts]);

  return (
    <>
      {isLoggedInMode ? (
        <LoggedInListeningRecordChrome current="착용 가이드" />
      ) : (
        <>
          <section className="top_sec pt-16px pb-8px">
            <Link to={backPath} className="prev_nav">
              로그인으로
            </Link>
          </section>

          <LocalNavPublish
            menu1="로그인"
            menu2="착용 가이드"
            to1={toAppPath('login')}
            className="mb-16px"
          />
        </>
      )}

      <section className="fitting_guide">
        <div className="fitting_guide__sticky_header">
          <div className="check_progress_wrap flex_col g-12px">
            <div className="flex_row_between_center">
              <span className="fw-600 f-16px lh-140">보청기 가이드</span>
              <span className="fw-600 f-16px lh-140">
                {stepNumber}/{FITTING_GUIDE_TOTAL}
              </span>
            </div>
            <div className="check_progress_bar">
              <span
                className="progress"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="f-12px t-grey lh-140">
              {isLoggedInMode
                ? '보청기 착용법을 다시 확인할 수 있습니다.'
                : '모든 가이드를 확인하면 청취 기록을 시작할 수 있습니다.'}
            </p>
          </div>
        </div>

        <div className="fitting_guide__body">
          <article className="shadow_wrap flex_col_center mb-36px">
            <img
              alt=""
              src={`${baseUrl}assets/icons/${step.icon}`}
              aria-hidden="true"
            />
            <b className="f-24px lh-140 mt-16px mb-15px">{step.title}</b>
            <p className="lh-140 word_wrap t-center">{step.body}</p>
          </article>

          <div className="flex_col_between flex-1">
            <button
              type="button"
              className={isReading ? 'tts_btn run' : 'tts_btn'}
              onClick={toggleTts}
              disabled={!isSupported}
              aria-pressed={isReading}
            >
              {isReading ? '읽는 중...' : '읽어드릴게요'}
            </button>

            {ttsError ? (
              <p className="input-error t-center mt-12px" role="alert">
                {ttsError}
              </p>
            ) : null}

            {completeError ? (
              <p className="input-error t-center mt-12px" role="alert">
                {completeError}
              </p>
            ) : null}

            <div className="flex_row_center g-15px mt-20px">
              <button
                type="button"
                className="grey q-btn prev"
                onClick={goPrev}
                disabled={isCompleting}
              >
                이전
              </button>
              <button
                type="button"
                className="color1 q-btn next"
                onClick={() => void goNext()}
                disabled={isCompleting}
              >
                {isCompleting
                  ? '처리 중...'
                  : isLastStep
                    ? isLoggedInMode
                      ? '돌아가기'
                      : '시작하기'
                    : '다음'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default FittingGuide;
