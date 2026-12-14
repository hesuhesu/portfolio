import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { LoggedInListeningRecordChrome } from './features/LoggedInListeningRecordChrome';
import {
  getActiveCode,
  subscribeDeviceStore,
} from '@/common/utils/deviceStore';
import { toAppPath } from '@/common/utils/routePath';
import { useGetSurveyQuestions } from './hooks/useGetSurveyQuestions';
import { useGetSurveySummary } from './hooks/useGetSurveySummary';
import { useGetMyPoint } from './hooks/useGetMyPoint';
import { LISTENING_RECORD_PATHS } from './listeningRecordPaths';
import ListeningRecordFreeCommentSummary from './features/ListeningRecordFreeCommentSummary';
import ListeningRecordDirectorNotice from './features/ListeningRecordDirectorNotice';
import ListeningRecordTodayEarnSection from './features/ListeningRecordTodayEarnSection';
import ListeningRecordPointBalanceCard from './features/ListeningRecordPointBalanceCard';
import { useListeningRecordCompleteConfetti } from './hooks/useListeningRecordCompleteConfetti';
import { invalidateAfterSurveySubmit } from './utils/invalidateListeningRecordQueries';
import type { FreeCommentSummary } from './listeningRecordFreeCommentState';
import {
  buildAnswerPreviewRows,
  type SurveyAnswer,
} from './utils/surveyBranch';

type RecordCompleteLocationState = {
  emaId?: number;
  dailySequence?: number;
  answers?: SurveyAnswer[];
  returnTo?: string;
  freeComment?: FreeCommentSummary | null;
  earnedPoints?: number;
  milestoneBonusPoints?: number;
};

function mergeFreeComment(
  fromState?: FreeCommentSummary | null,
  fromSummary?: { comment?: string | null; commentRecordUrl?: string | null },
): FreeCommentSummary | null {
  const text = fromState?.text?.trim() || fromSummary?.comment?.trim() || null;
  const audioUrl = fromState?.audioUrl || fromSummary?.commentRecordUrl || null;

  if (!text && !audioUrl) {
    return null;
  }

  return { text, audioUrl };
}

/** 실제 청취 기록 완료 */
function ListeningRecordComplete() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const [activeCode, setActiveCode] = useState(() => getActiveCode());
  const {
    answers = [],
    returnTo,
    dailySequence,
    freeComment: freeCommentFromState,
    earnedPoints,
    milestoneBonusPoints,
  } = (location.state as RecordCompleteLocationState | null) ?? {};
  const fallbackReturnTo = toAppPath(LISTENING_RECORD_PATHS.hub);
  const isRegularRound = dailySequence != null && dailySequence > 0;
  const { data } = useGetSurveyQuestions();
  const { data: summary } = useGetSurveySummary({
    dailySequence,
    enabled: isRegularRound,
  });
  const { data: pointBalance, isLoading: isPointLoading } =
    useGetMyPoint(activeCode);

  useEffect(
    () =>
      subscribeDeviceStore(() => {
        setActiveCode(getActiveCode());
      }),
    [],
  );

  useEffect(() => {
    if (!isRegularRound) return;
    void invalidateAfterSurveySubmit(queryClient);
  }, [isRegularRound, queryClient]);

  useEffect(() => {
    if (!answers.length) {
      navigate(toAppPath(LISTENING_RECORD_PATHS.hub), { replace: true });
    }
  }, [answers.length, navigate]);

  const previewRows = useMemo(
    () => buildAnswerPreviewRows(answers, data?.questions),
    [answers, data?.questions],
  );

  const freeComment = useMemo(
    () => mergeFreeComment(freeCommentFromState, summary),
    [freeCommentFromState, summary],
  );

  const hasFreeComment = useMemo(
    () => !!(freeComment?.text?.trim() || freeComment?.audioUrl),
    [freeComment],
  );

  useListeningRecordCompleteConfetti(answers.length > 0);

  const handleGoBack = () => {
    navigate(returnTo ?? fallbackReturnTo);
  };

  if (!answers.length) {
    return null;
  }

  return (
    <>
      <LoggedInListeningRecordChrome current="기록 완료" />

      <section className="top_sec pt-20px">
        <div className="flex_col_center mb-24px">
          <img
            alt="기록 완료 아이콘"
            src={`${import.meta.env.BASE_URL}assets/icons/checkmark_ani.svg`}
            width={188}
          />
          <span className="fw-700 f-20px lh-140 t-center point mb-20px">
            🎉 기록 완료! 🎉
          </span>
          <p className="f-16px lh-140 t-grey t-center">
            오늘의 청취 기록이 저장되었습니다.
          </p>
        </div>

        {isRegularRound ? (
          <>
            <ListeningRecordTodayEarnSection
              earnedPoints={earnedPoints ?? 0}
              milestoneBonusPoints={milestoneBonusPoints ?? 0}
            />
            <ListeningRecordPointBalanceCard
              activeCode={activeCode}
              balance={pointBalance}
              isLoading={isPointLoading}
            />
          </>
        ) : null}

        <ListeningRecordDirectorNotice showFooterHint={false} />

        <article className="shadow_wrap pd-16px mb-20px">
          <b className="f-18px lh-140 flex_row_center g-9px mb-16px">
            <div className="star_icon" aria-hidden="true" />
            오늘의 기록 요약
          </b>

          <ul className="line_list line_list--qa">
            {previewRows.map((row, index) => (
              <li key={`${row.title}-${index}`}>
                <span className="line_title">{row.title}</span>
                <span className="line_result">{row.result}</span>
              </li>
            ))}
            <ListeningRecordFreeCommentSummary freeComment={freeComment} />
          </ul>
        </article>

        <button
          type="button"
          className="color1 q-btn next w-100"
          onClick={handleGoBack}
        >
          돌아가기
        </button>
      </section>
    </>
  );
}

export default ListeningRecordComplete;
