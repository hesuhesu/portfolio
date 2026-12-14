import { useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import LocalNavPublish from '@/publishing/common/components/navigation/LocalNavPublish';
import { LoggedInListeningRecordChrome } from './features/LoggedInListeningRecordChrome';
import { toAppPath } from '@/common/utils/routePath';
import { completeOnboardingStep } from '@/page/login/hooks/usePostAccountOnboarding';
import { useLoginOnboarding } from '@/page/login/hooks/useLoginOnboarding';
import { setLoginOnboardingStep } from '@/page/login/loginOnboarding';
import { useGetSurveyQuestions } from './hooks/useGetSurveyQuestions';
import {
  LISTENING_RECORD_PRACTICE_PATHS,
  type ListeningRecordPracticeMode,
} from './listeningRecordPracticePaths';
import ListeningRecordFreeCommentSummary from './features/ListeningRecordFreeCommentSummary';
import ListeningRecordDirectorNotice from './features/ListeningRecordDirectorNotice';
import type { FreeCommentSummary } from './listeningRecordFreeCommentState';
import {
  buildAnswerPreviewRows,
  type SurveyAnswer,
} from './utils/surveyBranch';

type PracticeCompleteLocationState = {
  answers?: SurveyAnswer[];
  returnTo?: string;
  freeComment?: FreeCommentSummary | null;
};

type ListeningRecordPracticeCompleteProps = {
  mode?: ListeningRecordPracticeMode;
};

/** 연습 완료 — ListenRecPublish2 기반 */
function ListeningRecordPracticeComplete({
  mode = 'onboarding',
}: ListeningRecordPracticeCompleteProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const paths = LISTENING_RECORD_PRACTICE_PATHS[mode];
  const { answers = [], returnTo, freeComment } =
    (location.state as PracticeCompleteLocationState | null) ?? {};
  const fallbackReturnTo = toAppPath(paths.firstBack);
  const { data } = useGetSurveyQuestions();
  const { state: onboarding } = useLoginOnboarding();
  const isLoggedInMode = mode === 'loggedIn';

  useEffect(() => {
    if (!answers.length) {
      navigate(toAppPath(paths.practice), { replace: true });
    }
  }, [answers.length, navigate, paths.practice]);

  useEffect(() => {
    if (isLoggedInMode) return;

    let cancelled = false;

    (async () => {
      const message = await completeOnboardingStep('listeningRecord');
      if (!cancelled && !message) {
        setLoginOnboardingStep('listeningRecord', true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [isLoggedInMode]);

  const previewRows = useMemo(
    () => buildAnswerPreviewRows(answers, data?.questions),
    [answers, data?.questions],
  );

  const goFittingGuide = () => {
    if (onboarding.fittingGuide) return;
    navigate(toAppPath('login/fitting-guide'));
  };

  const handleGoBack = () => {
    navigate(returnTo ?? fallbackReturnTo);
  };

  if (!answers.length) {
    return null;
  }

  return (
    <>
      {isLoggedInMode ? (
        <LoggedInListeningRecordChrome current="연습 완료" />
      ) : (
        <LocalNavPublish
          menu1="로그인"
          menu2="청취 기록"
          menu3="연습 완료"
          to1={toAppPath('login')}
          to2={toAppPath('login/listening-record')}
          className="mb-34px"
        />
      )}

      <section className="top_sec pt-20px">
        <div className="flex_col_center mb-24px">
          <img
            alt="연습 완료 아이콘"
            src={`${import.meta.env.BASE_URL}assets/images/img_note1.png`}
            aria-hidden="true"
          />
          <b className="f-24px lh-140 t-center mt-24px mb-15px">연습 완료!</b>
          <p className="f-16px lh-140 t-orange mb-15px">
            이렇게 기록하시면 돼요 👏
          </p>
          <p className="f-14px lh-150 t-grey t-center">
            실제 기록은 집에서 하루 4회,
            <br />
            다양한 상황에서 해주세요
          </p>
        </div>

        <ListeningRecordDirectorNotice />

        <article className="shadow_wrap pd-16px mb-20px">
          <b className="f-18px lh-140 flex_row_center g-9px mb-16px">
            <span className="badge orange">연습</span>응답 미리보기
          </b>

          <ul className="line_list line_list--qa">
            {previewRows.map((row, index) => (
              <li key={`${row.title}-${index}`}>
                <span className="line_title">Q. {row.title}</span>
                <span className="line_result">A. {row.result}</span>
              </li>
            ))}
            <ListeningRecordFreeCommentSummary freeComment={freeComment} />
          </ul>
        </article>

        {isLoggedInMode ? (
          <button
            type="button"
            className="color1 q-btn next w-100"
            onClick={handleGoBack}
          >
            돌아가기
          </button>
        ) : (
          <>
            <p className="fw-600 f-18px lh-140 mb-16px">📋 연습 체크리스트</p>
            <section className="start_wrap">
              <button
                type="button"
                className="starting_btn g-20px done"
                disabled
              >
                <div className="flex_row_center g-20px">
                  <div className="s_icon icon2" aria-hidden="true" />
                  <div className="flex_col g-6px">
                    <span className="fw-700 f-18px lh-140">
                      청취 상태 기록 연습
                    </span>
                    <p className="lh-140 f-14px t-left word_wrap t-grey">
                      <span className="point d-block">✓ 연습 완료</span>
                    </p>
                  </div>
                </div>
                <div className="s_arrow" aria-hidden="true" />
              </button>
              <button
                type="button"
                className={`starting_btn g-20px${onboarding.fittingGuide ? ' done' : ''}`}
                onClick={goFittingGuide}
                disabled={onboarding.fittingGuide}
              >
                <div className="flex_row_center g-20px">
                  <div className="s_icon icon3" aria-hidden="true" />
                  <div className="flex_col g-6px">
                    <span className="fw-700 f-18px lh-140">
                      첫 착용 적용 가이드
                    </span>
                    <p className="lh-140 f-14px t-left word_wrap t-grey">
                      {onboarding.fittingGuide ? (
                        <span className="point d-block">✓ 가이드 완료</span>
                      ) : (
                        '보청기 적응법을 배워보세요.'
                      )}
                    </p>
                  </div>
                </div>
                <div className="s_arrow" aria-hidden="true" />
              </button>
            </section>
          </>
        )}
      </section>
    </>
  );
}

export default ListeningRecordPracticeComplete;
