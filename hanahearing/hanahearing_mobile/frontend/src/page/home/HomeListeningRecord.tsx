import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { format, parseISO } from 'date-fns';
import PrivatePageChrome from '@/common/navigation/PrivatePageChrome';
import { listeningRecordHubBreadcrumb } from '@/common/navigation/breadcrumbPresets';
import RecordCalendar from '@/publishing/common/components/calender/RecordCalendar';
import {
  getActiveCode,
  subscribeDeviceStore,
} from '@/common/utils/deviceStore';
import { toAppPath } from '@/common/utils/routePath';
import { useGetMyPoint } from '@/page/listening-record/hooks/useGetMyPoint';
import ListeningRecordPointBalanceCard from '@/page/listening-record/features/ListeningRecordPointBalanceCard';
import { useStartListeningRecord } from '@/page/listening-record/hooks/useStartListeningRecord';
import { useGetEmaCalendar } from '@/page/listening-record/hooks/useGetEmaCalendar';
import { useGetEmaCalendarDaily } from '@/page/listening-record/hooks/useGetEmaCalendarDaily';
import ListeningRecordDailyStatus from '@/page/listening-record/features/ListeningRecordDailyStatus';
import ListeningRecordStartCard from '@/page/listening-record/features/ListeningRecordStartCard';
import { useGetPointConfig } from '@/page/point/hooks/useGetPointConfig';
import {
  countCompletedRounds,
  getAllDailyRounds,
} from '@/page/listening-record/utils/emaCalendar';
import { POINT_PATHS } from '@/page/point/pointPaths';

/** 홈 청취 기록 — 퍼블 HomePublish2 기반 */
function HomeListeningRecord() {
  const navigate = useNavigate();
  const [activeCode, setActiveCode] = useState(() => getActiveCode());
  const [calendarMonth, setCalendarMonth] = useState(() => new Date());
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const selectedEmaDate = format(selectedDate, 'yyyy-MM-dd');
  const todayEmaDate = format(new Date(), 'yyyy-MM-dd');
  const { data: pointBalance, isLoading: isPointLoading } =
    useGetMyPoint(activeCode);
  const { data: calendarData } = useGetEmaCalendar(activeCode, calendarMonth);
  const { data: todayDailyData } = useGetEmaCalendarDaily(
    activeCode,
    todayEmaDate,
  );
  const { data: dailyData, isLoading: isDailyLoading } = useGetEmaCalendarDaily(
    activeCode,
    selectedEmaDate,
  );
  const {
    startListeningRecord,
    isStarting: isListeningRecordStarting,
    startError: listeningRecordStartError,
  } = useStartListeningRecord();
  const { data: pointConfig } = useGetPointConfig();

  useEffect(
    () =>
      subscribeDeviceStore(() => {
        setActiveCode(getActiveCode());
      }),
    [],
  );

  useEffect(() => {
    setSelectedDate(new Date());
  }, [activeCode]);

  const handleDaySelect = (date: Date) => {
    setSelectedDate(date);
  };

  const handlePracticeAgain = () => {
    navigate(toAppPath('home/listening-record/practice'), {
      state: { returnTo: toAppPath('home/listening-record') },
    });
  };

  const handleListeningRecordStart = () => {
    if (isListeningRecordStarting) return;
    void startListeningRecord(toAppPath('home/listening-record'));
  };

  /*
  const handleViewFittingGuide = () => {
    navigate(toAppPath('home/listening-record/fitting-guide'));
  };
  */

  const recordedDates = useMemo(
    () =>
      calendarData?.days
        .filter((day) => day.status === 'C' || day.status === 'P')
        .map((day) => parseISO(day.date)) ?? [],
    [calendarData?.days],
  );

  const dailyRounds = useMemo(
    () => getAllDailyRounds(dailyData?.rounds ?? []),
    [dailyData?.rounds],
  );

  const completedRoundCount = useMemo(
    () => countCompletedRounds(dailyData?.rounds ?? []),
    [dailyData?.rounds],
  );

  const todayRounds = useMemo(
    () => getAllDailyRounds(todayDailyData?.rounds ?? []),
    [todayDailyData?.rounds],
  );

  return (
    <>
      <PrivatePageChrome breadcrumb={listeningRecordHubBreadcrumb()} />

      <ListeningRecordStartCard
        rounds={todayRounds}
        isStarting={isListeningRecordStarting}
        onStart={handleListeningRecordStart}
        emaCompletePoints={pointConfig?.emaCompletePoints}
      />

      {/*
      <button
        type="button"
        className="maincard earn_maincard mb-16px"
        onClick={handleListeningRecordStart}
        disabled={isListeningRecordStarting}
        aria-label="청취 기록 시작"
      >
        <b className="earn_main_text">
          청취 기록
          <br />
          시작!
        </b>
        <div className="earn_info">최소 {EMA_SURVEY_ROUND_POINTS}원 적립!</div>
        <div className="listening-figure" aria-hidden="true">
          <video
            className="listening-video"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
          >
            <source
              src={`${import.meta.env.BASE_URL}assets/videos/ema-banner-no-waves-v4.mp4`}
              type="video/mp4"
            />
          </video>
        </div>
      </button>
      */}

      {listeningRecordStartError ? (
        <p className="input-error t-center mb-16px" role="alert">
          {listeningRecordStartError}
        </p>
      ) : null}

      <ListeningRecordPointBalanceCard
        activeCode={activeCode}
        balance={pointBalance}
        isLoading={isPointLoading}
        onClick={() => navigate(toAppPath(POINT_PATHS.hub))}
      />

      <RecordCalendar
        month={calendarMonth}
        onMonthChange={setCalendarMonth}
        recordedDates={recordedDates}
        selectedDate={selectedDate}
        onDaySelect={handleDaySelect}
      />

      <ListeningRecordDailyStatus
        selectedDate={selectedDate}
        emaDate={selectedEmaDate}
        rounds={dailyRounds}
        completedCount={completedRoundCount}
        isLoading={isDailyLoading}
      />

      <section className="start_wrap">
        <button
          type="button"
          className="starting_btn orange"
          onClick={handlePracticeAgain}
        >
          <div className="flex_row_center g-14px">
            <div className="s_icon icon4" aria-hidden="true" />
            <div className="flex_col g-6px">
              <span className="fw-700 f-18px lh-140">다시 연습하기</span>
              <p className="lh-140 f-14px t-left word_wrap t-grey">
                원장님과 함께 기록 방법을 연습해요.
              </p>
              <p className="f-14px lh-140 t-orange4">
                연습 모드 · 기록되지 않습니다.
              </p>
            </div>
          </div>

          <div className="s_arrow" aria-hidden="true" />
        </button>
        {/*
        <button
          type="button"
          className="starting_btn blue"
          onClick={handleViewFittingGuide}
        >
          <div className="flex_row_center g-14px">
            <div className="s_icon icon3" aria-hidden="true" />
            <div className="flex_col g-6px">
              <span className="fw-700 f-18px lh-140">첫 착용 적용 가이드</span>
              <p className="lh-140 f-14px t-left word_wrap t-grey">
                보청기 착용법을 다시 확인해요.
              </p>
              <p className="f-14px lh-140 t-blue">
                가이드 · 언제든 다시 볼 수 있어요.
              </p>
            </div>
          </div>
          <div className="s_arrow" aria-hidden="true" />
        </button>
        */}
      </section>
    </>
  );
}

export default HomeListeningRecord;
