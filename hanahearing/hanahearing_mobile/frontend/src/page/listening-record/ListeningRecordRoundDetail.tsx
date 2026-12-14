import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { LoggedInListeningRecordChrome } from './features/LoggedInListeningRecordChrome';
import { toAppPath } from '@/common/utils/routePath';
import { useGetEmaRoundDetail } from './hooks/useGetEmaRoundDetail';
import { formatEmaTime, formatVisibleEmaSendTime } from './utils/emaCalendar';
import { LISTENING_RECORD_PATHS } from './listeningRecordPaths';

/** URL 파라미터(yyyyMMdd 또는 yyyy-MM-dd)를 yyyy.MM.dd 표시용으로 변환 */
function formatRouteDate(raw?: string): string {
  if (!raw) return '';
  const digits = raw.replace(/[^0-9]/g, '');
  if (digits.length === 8) {
    return `${digits.slice(0, 4)}.${digits.slice(4, 6)}.${digits.slice(6, 8)}`;
  }
  return raw;
}

/** EMA 회차 상세 — 딥링크(/ema/:roundId/:date) 진입 시 질문·응답·시간 표시 */
function ListeningRecordRoundDetail() {
  const navigate = useNavigate();
  const { roundId, date } = useParams<{ roundId: string; date: string }>();

  const emaRoundId = useMemo(() => {
    const parsed = Number(roundId);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
  }, [roundId]);

  const { data, isLoading, isError } = useGetEmaRoundDetail(emaRoundId);

  const displayDate = formatRouteDate(data?.emaDate ?? date);

  const handleGoHome = () => {
    navigate(toAppPath(LISTENING_RECORD_PATHS.hub));
  };

  return (
    <>
      <LoggedInListeningRecordChrome current="기록 상세" />

      <section className="top_sec pt-20px">
        <article className="shadow_wrap pd-16px mb-20px">
          <b className="f-18px lh-140 flex_row_center g-9px mb-16px">
            <div className="star_icon" aria-hidden="true" />
            기록 상세
            {data?.dailySequence != null ? (
              <b className="t-grey3 f-16px lh-140">{data.dailySequence}차</b>
            ) : null}
          </b>

          {displayDate ? (
            <p className="f-15px lh-140 t-grey mb-16px">{displayDate}</p>
          ) : null}

          {emaRoundId == null ? (
            <p className="f-14px lh-140 t-grey t-center" role="alert">
              잘못된 접근입니다.
            </p>
          ) : isLoading ? (
            <p className="f-14px lh-140 t-grey t-center">
              기록을 불러오는 중...
            </p>
          ) : isError || !data ? (
            <p className="f-14px lh-140 t-grey t-center" role="alert">
              기록을 불러오지 못했습니다.
            </p>
          ) : (
            <>
              <ul className="line_list line_list--qa">
                {data.answers.map((answer) => (
                  <li key={answer.questionId}>
                    <span className="line_title">Q. {answer.questionText}</span>
                    <span className="line_result">
                      A.{' '}
                      {answer.selectedItems
                        .map((item) => item.text)
                        .join(', ')}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="grey_wrap ptb-12px plr-16px mt-16px">
                <div className="flex_center_center flex_wrap g-10px">
                  <div className="dot_text skyblue">
                    <span className="fw-500 f-14px lh-140">수신</span>
                    <b className="f-14px lh-140">
                      {formatVisibleEmaSendTime(data.sendTime, {
                        referenceDate: new Date(),
                      })}
                    </b>
                  </div>
                  <div className="dot_text yellow">
                    <span className="fw-500 f-14px lh-140">시작</span>
                    <b className="f-14px lh-140">{formatEmaTime(data.startAt)}</b>
                  </div>
                  <div className="dot_text green">
                    <span className="fw-500 f-14px lh-140">완료</span>
                    <b className="f-14px lh-140">{formatEmaTime(data.endAt)}</b>
                  </div>
                </div>
              </div>
            </>
          )}
        </article>

        <button
          type="button"
          className="color1 q-btn next w-100"
          onClick={handleGoHome}
        >
          청취 기록으로 이동
        </button>
      </section>
    </>
  );
}

export default ListeningRecordRoundDetail;
