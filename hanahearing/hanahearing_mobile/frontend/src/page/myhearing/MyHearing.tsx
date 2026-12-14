import PrivatePageChrome from '@/common/navigation/PrivatePageChrome';
import { toAppPath } from '@/common/utils/routePath';
import {
  getActiveCode,
  subscribeDeviceStore,
} from '@/common/utils/deviceStore';
import {
  MY_HEARING_PATHS,
  type MyHearingTab,
  persistMyHearingTab,
  resolveMyHearingTab,
} from './myHearingPaths';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { format } from 'date-fns';
import AudiogramChartMobile from './features/AudiogramChartMobile';
import {
  AudiogramSpeechComparison,
  HearingLevelCards,
} from './features/HearingMetricsBlocks';
import { MyHearingMonthlyReport } from './features/MyHearingMonthlyReport';
import { useGetAudiogramDefault } from './hooks/useGetAudiogramDefault';
import { useGetMyHearingDevices } from './hooks/useGetMyHearingDevices';
import { useGetMyCareDocuments } from '@/page/mycare/hooks/useGetMyCareDocuments';
import { useGetSpeechUnderstanding } from './hooks/useGetSpeechUnderstanding';
import { useGetMonthlyReport } from './hooks/useGetMonthlyReport';
import { useGetDynamicStatData } from './hooks/useGetDynamicStatData';
import { MyHearingDeviceCard } from './features/MyHearingDeviceCard';
import {
  buildAudiogramHearingMetrics,
  formatSignedDbMetric,
  formatPercentMetric,
} from './utils/audiogramHearingMetrics';
import { buildEmaSpeechMetrics } from './utils/emaSpeechMetrics';
import {
  formatAudiogramInspectDate,
  formatAudiogramInspectLabel,
} from './utils/formatAudiogramInspect';
import {
  formatDeviceDate,
  formatReapplyDday,
  formatWonAmount,
  buildDocumentCountBySaleId,
  resolveDeviceDocumentCount,
} from './utils/formatMyHearingDevice';
/** 내 청력·보청기 */
function MyHearing() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCode, setActiveCode] = useState(() => getActiveCode());
  const activeTab = useMemo(
    () => resolveMyHearingTab(searchParams.get('tab')),
    [searchParams],
  );

  const handleTabChange = (tab: MyHearingTab) => {
    persistMyHearingTab(tab);
    if (tab === 'hearing') {
      setSearchParams({}, { replace: true });
      return;
    }
    setSearchParams({ tab }, { replace: true });
  };

  useEffect(() => {
    persistMyHearingTab(activeTab);
  }, [activeTab]);
  const {
    data: audiogram,
    isLoading: isAudiogramLoading,
    isFetched: isAudiogramFetched,
  } = useGetAudiogramDefault(activeCode);
  const {
    data: speechUnderstanding,
    isLoading: isSpeechLoading,
    isFetched: isSpeechFetched,
  } = useGetSpeechUnderstanding(activeCode);
  const {
    data: devicesData,
    isLoading: isDevicesLoading,
    isFetched: isDevicesFetched,
  } = useGetMyHearingDevices(activeCode);
  const {
    data: careDocumentsData,
    isLoading: isCareDocumentsLoading,
    isFetched: isCareDocumentsFetched,
  } = useGetMyCareDocuments(activeCode);
  const reportYearMonth = format(new Date(), 'yyyy-MM');
  const {
    data: monthlyReport,
    isLoading: isMonthlyReportLoading,
    isFetched: isMonthlyReportFetched,
  } = useGetMonthlyReport(activeCode, reportYearMonth, activeTab === 'report');
  const { data: dynamicStatData } = useGetDynamicStatData(
    activeCode,
    reportYearMonth,
    activeTab === 'report',
  );

  useEffect(
    () => subscribeDeviceStore(() => setActiveCode(getActiveCode())),
    [],
  );

  const audiogramInspectLabel = formatAudiogramInspectLabel(
    audiogram?.inspectDt,
  );
  const audiogramInspectDate = formatAudiogramInspectDate(audiogram?.inspectDt);
  const isAudiogramReady = isAudiogramFetched && !isAudiogramLoading;
  const isSpeechReady = isSpeechFetched && !isSpeechLoading;
  const isDevicesReady = isDevicesFetched && !isDevicesLoading;
  const isCareDocumentsReady =
    isCareDocumentsFetched && !isCareDocumentsLoading;
  const isMonthlyReportReady =
    isMonthlyReportFetched && !isMonthlyReportLoading;
  const documentCountBySaleId = useMemo(
    () => buildDocumentCountBySaleId(careDocumentsData?.documents),
    [careDocumentsData?.documents],
  );
  const subsidySummary = devicesData?.subsidySummary ?? null;
  const reapplyDday = formatReapplyDday(
    subsidySummary?.reapplyDaysUntil,
    isDevicesReady,
  );
  const hearingMetrics = useMemo(
    () => buildAudiogramHearingMetrics(audiogram),
    [audiogram],
  );
  const emaSpeechMetrics = useMemo(
    () => buildEmaSpeechMetrics(speechUnderstanding),
    [speechUnderstanding],
  );
  const emptyHearingLevel = { db: null, label: '-' };

  return (
    <>
      <PrivatePageChrome />

      <div className="my_hearing_card maincard">
        <div className="flex_col g-4px">
          <p className="f-14px lh-140 t-white">보청기와 함께 달라진</p>
          <b className="f-24px lh-140 t-white">내 청력 여정</b>
        </div>
        <img
          alt=""
          src={`${import.meta.env.BASE_URL}assets/icons/maincard-icon3.svg`}
          aria-hidden="true"
        />
      </div>

      <section className="tab_menu_wrap mtb-16px">
        <button
          className={`tabmenu_btn maxw-86px ${activeTab === 'hearing' ? 'active' : ''}`}
          onClick={() => handleTabChange('hearing')}
        >
          내 청력
        </button>
        <button
          className={`tabmenu_btn maxw-100px ${activeTab === 'device' ? 'active' : ''}`}
          onClick={() => handleTabChange('device')}
        >
          내 보청기
        </button>
        <button
          className={`tabmenu_btn maxw-113px ${activeTab === 'report' ? 'active' : ''}`}
          onClick={() => handleTabChange('report')}
        >
          월간 리포트
        </button>
      </section>

      {activeTab === 'hearing' && (
        <>
          <p className="date_text mb-16px">
            {isAudiogramLoading && !isAudiogramFetched
              ? '-'
              : audiogramInspectLabel}
          </p>

          <div className="flex_col_center w-100 g-12px mb-25px">
            <div className="flex_row_center g-12px">
              <div className="circle_status before">전</div>
              <b className="f-18px lh-140">보청기 착용전</b>
            </div>

            <section className="shadow_wrap pd-16px w-100">
              <span className="hearing_title a1 mb-16px">청력 수준</span>
              <div className="grid_2_wrap g-12px">
                <HearingLevelCards
                  left={hearingMetrics?.before.left ?? emptyHearingLevel}
                  right={hearingMetrics?.before.right ?? emptyHearingLevel}
                  ready={isAudiogramReady}
                />
              </div>
            </section>

            <section className="shadow_wrap pd-16px w-100">
              <div className="flex_row_between_center mb-16px">
                <span className="hearing_title a2">순음 청력평가</span>
                <span className="f-14px lh-140 t-grey">
                  {isAudiogramLoading && !isAudiogramFetched
                    ? '-'
                    : audiogramInspectDate}
                </span>
              </div>
              <article className="line_wrap br_d9 pd-9px aspect_1_1 mb-20px">
                {audiogram ? (
                  <AudiogramChartMobile
                    audiogramData={audiogram}
                    mode="puretone"
                  />
                ) : isAudiogramLoading && !isAudiogramFetched ? null : (
                  <p className="f-14px lh-140 t-grey t-center ptb-24px">
                    등록된 오디오그램이 없습니다.
                  </p>
                )}
              </article>
              {/*
              <b className="f-16px lh-140 mb-12px d-block">
                말소리 이해 능력 평가
              </b>
              <AudiogramSpeechEvaluation
                audiogram={audiogram}
                ready={isAudiogramReady}
                phase="before"
              />
              */}
            </section>
          </div>

          <div className="flex_col_center gradient_bg">
            <img
              alt="화살표"
              src={`${import.meta.env.BASE_URL}assets/icons/downarrow.svg`}
              className="down_arrow"
            />

            <div className="flex_col_center w-100 g-12px mt-20px">
              <div className="flex_row_center g-12px">
                <div className="circle_status after">후</div>
                <b className="f-18px lh-140">보청기 착용 후</b>
              </div>
              {/*
              <section className="shadow_wrap pd-16px w-100">
                <b className="f-16px lh-140 mb-12px d-block">
                  말소리 이해 능력 평가
                </b>
                <AudiogramSpeechEvaluation
                  audiogram={audiogram}
                  ready={isAudiogramReady}
                  phase="after"
                />
              </section>
              */}

              <section className="shadow_wrap pd-16px">
                <span className="hearing_title a3 mb-16px">
                  착용 전후 비교 (FF 검사)
                </span>
                <div className="grid_2_wrap g-12px">
                  <article className="line_wrap blue ptb-9px plr-20px flex_row_between_center col_span_2">
                    <span className="fw-700 lh-140">평균 착용 이득</span>
                    <b className="f-24px lh-140 t-navy">
                      {formatSignedDbMetric(
                        hearingMetrics?.ffComparison.averageBenefitDb,
                        isAudiogramReady,
                      )}
                    </b>
                  </article>
                  <article className="line_wrap br_d9 pd-9px aspect_1_1 col_span_2">
                    {audiogram ? (
                      <AudiogramChartMobile
                        audiogramData={audiogram}
                        mode="ff"
                      />
                    ) : isAudiogramLoading && !isAudiogramFetched ? null : (
                      <p className="f-14px lh-140 t-grey t-center ptb-24px">
                        FF 검사 데이터가 없습니다.
                      </p>
                    )}
                  </article>
                </div>
              </section>

              <section className="shadow_wrap gradient pd-16px">
                <span className="hearing_title justify_center a4 mb-16px">
                  보청기 착용 후 개선 결과
                </span>
                <AudiogramSpeechComparison
                  audiogram={audiogram}
                  ready={isAudiogramReady}
                />
              </section>
            </div>
          </div>
        </>
      )}

      {activeTab === 'device' && (
        <>
          {devicesData?.devices?.map((device) => (
            <MyHearingDeviceCard
              key={device.customerHearingAidId}
              device={device}
              ready={isDevicesReady}
              documentCount={resolveDeviceDocumentCount(
                device.saleId,
                documentCountBySaleId,
              )}
              documentCountReady={isDevicesReady && isCareDocumentsReady}
            />
          ))}

          {isDevicesReady && (devicesData?.devices?.length ?? 0) === 0 && (
            <section className="shadow_wrap pd-16px mb-12px">
              <p className="f-14px lh-140 t-grey t-center">
                등록된 보청기가 없습니다.
              </p>
            </section>
          )}

          {subsidySummary && (
            <section className="hc_wrap">
              <button
                type="button"
                className="header_sec lightblue flex_row_between_center g-12px"
                onClick={() => navigate(toAppPath(MY_HEARING_PATHS.claim))}
              >
                <div className="flex_row_center g-14px">
                  <img
                    alt=""
                    src={`${import.meta.env.BASE_URL}assets/icons/s_icon4.svg`}
                    aria-hidden="true"
                  />
                  <div className="flex_col g-4px">
                    <b className="f-18px lh-140">급여 현황</b>
                    <p className="f-14px lh-140 word_wrap">
                      {isDevicesReady
                        ? (subsidySummary.statusLabel ?? '-')
                        : '-'}
                    </p>
                  </div>
                </div>
                <div className="s_arrow" aria-hidden="true" />
              </button>
              <div className="contents_sec">
                <div className="grid_2_wrap ptb-16px">
                  <div className="flex_col_center g-4px br-right">
                    <span className="f-14px lh-140 t-grey">수령 금액</span>
                    <b className="lh-140">
                      {formatWonAmount(
                        subsidySummary.receivedAmount,
                        isDevicesReady,
                      )}
                    </b>
                  </div>
                  <div className="flex_col_center g-4px">
                    <span className="f-14px lh-140 t-grey">재신청 가능일</span>
                    <b className="lh-140">
                      {formatDeviceDate(
                        subsidySummary.reapplyEligibleDate,
                        isDevicesReady,
                      )}
                    </b>
                    {reapplyDday && (
                      <span className="fw-500 f-13px lh-140 t-green">
                        {reapplyDday}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </section>
          )}
        </>
      )}
      {activeTab === 'report' && (
        <MyHearingMonthlyReport
          report={monthlyReport}
          dynamicStats={dynamicStatData?.sections ?? null}
          yearMonth={reportYearMonth}
          ready={isMonthlyReportReady}
          audiogramInspectDate={audiogramInspectDate}
          isAudiogramLoading={isAudiogramLoading}
          isAudiogramFetched={isAudiogramFetched}
          isAudiogramReady={isAudiogramReady}
          hearingMetrics={hearingMetrics}
          emptyHearingLevel={emptyHearingLevel}
        />
      )}
    </>
  );
}

export default MyHearing;
