import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  getActiveCode,
  subscribeDeviceStore,
} from '@/common/utils/deviceStore';
import PrivatePageChrome from '@/common/navigation/PrivatePageChrome';
import { toAppPath } from '@/common/utils/routePath';
import { formatHomeDday } from '@/page/home/utils/formatHearingAidSummary';
import { MYCARE_DOCUMENT_PATHS } from '@/page/mycare/mycareDocumentPaths';
import { myHearingHubPath } from './myHearingPaths';
import ClaimTimeline from './features/ClaimTimeline';
import MiniProgress from './features/MiniProgress';
import { useGetMyHearingClaim } from './hooks/useGetMyHearingClaim';
import {
  formatDeviceDate,
  formatReapplyDday,
} from './utils/formatMyHearingDevice';
import type { ClaimTimelineStep } from './interface/claimManage';

function parseSaleIdParam(value: string | null): number | null {
  if (!value?.trim()) {
    return null;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

/** 타임라인 카드용 날짜 라벨 */
function formatClaimTimelineDate(
  value: string | null | undefined,
  ready: boolean,
): string | undefined {
  if (!ready || !value) {
    return undefined;
  }
  const formatted = formatDeviceDate(value, true);
  return formatted === '-' ? undefined : formatted;
}

/** API 타임라인 → ClaimTimeline 카드 props */
function mapTimelineCards(
  steps: ClaimTimelineStep[] | undefined,
  ready: boolean,
) {
  if (!ready || !steps?.length) {
    return [];
  }
  return steps.map((step) => ({
    id: step.step,
    date: formatClaimTimelineDate(step.date, ready),
    status: step.status,
    title: step.title,
    subtitle: step.subtitle,
  }));
}

/** 급여 현황 */
function ClaimManage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const saleIdFilter = parseSaleIdParam(searchParams.get('saleId'));
  const [activeCode, setActiveCode] = useState(() => getActiveCode());

  useEffect(() => {
    return subscribeDeviceStore(() => setActiveCode(getActiveCode()));
  }, []);

  const { data, isFetched, isLoading } = useGetMyHearingClaim(
    activeCode,
    saleIdFilter,
  );
  const isReady = !!activeCode && isFetched && !isLoading;
  const summary = data?.summary ?? null;
  const checklistSummary = data?.checklistSummary;
  const timelineCards = useMemo(
    () => mapTimelineCards(data?.timeline, isReady),
    [data?.timeline, isReady],
  );

  const supportLimitDday = formatHomeDday(
    summary?.supportLimitDaysUntil,
    !isReady,
  );
  const reapplyDday = formatReapplyDday(summary?.reapplyDaysUntil, isReady);
  const documentHubPath =
    summary?.saleId != null
      ? `${MYCARE_DOCUMENT_PATHS.hub}?saleId=${summary.saleId}`
      : MYCARE_DOCUMENT_PATHS.hub;

  return (
    <>
      <PrivatePageChrome
        showBack
        backTo={toAppPath(myHearingHubPath('device'))}
        breadcrumb={[
          { label: '홈', to: toAppPath('/home') },
          {
            label: '내 청력 · 보청기',
            to: toAppPath(myHearingHubPath('device')),
          },
          { label: '급여 현황' },
        ]}
      />

      <div className="flex_col w-100 g-12px">
        <p className="fw-600 lh-140 d-block">급여 관리</p>

        {!isReady ? (
          <section className="shadow_wrap pd-16px">
            <p className="f-14px lh-140 t-grey t-center">불러오는 중...</p>
          </section>
        ) : !data?.hasSubsidyTarget ? (
          <section className="shadow_wrap pd-16px">
            <p className="f-14px lh-140 t-grey t-center">
              급여 대상 보청기 정보가 없습니다.
            </p>
          </section>
        ) : (
          <>
            <section className="shadow_wrap pd-16px">
              <div className="flex_row_between_center mb-16px">
                <span className="hearing_title c1">급여요약</span>
                {supportLimitDday !== '-' ? (
                  <span className="plr-12px d-day blue">
                    {supportLimitDday}
                  </span>
                ) : null}
              </div>
              <div className="grid_2_wrap g-10px mb-10px">
                <article className="grey_wrap pd-14px flex_col_center g-4px h-stretch">
                  <span className="f-14px lh-140 t-grey">지원한도</span>
                  <b className="lh-140">
                    {formatDeviceDate(summary?.supportLimitEndDate, isReady)}
                  </b>
                </article>
                <article className="grey_wrap pd-14px flex_col_center g-4px h-stretch">
                  <span className="f-14px lh-140 t-grey">재신청 가능일</span>
                  <b className="lh-140">
                    {formatDeviceDate(summary?.reapplyEligibleDate, isReady)}
                  </b>
                  {reapplyDday ? (
                    <span className="fw-500 f-13px lh-140 t-green">
                      {reapplyDday}
                    </span>
                  ) : null}
                </article>
              </div>

              <p className="d-block f-14px lh-140 t-grey t-center">
                {summary?.policyNote ?? '-'}
              </p>
            </section>

            <section className="shadow_wrap pd-16px">
              <span className="hearing_title c2 mb-10px">
                급여 신청 타임라인
              </span>
              <ClaimTimeline cards={timelineCards} />
            </section>

            <section className="shadow_wrap pd-16px">
              <div className="flex_row_between_center mb-16px">
                <span className="hearing_title c3">서류 체크리스트</span>
                <span className="badge grey">
                  {checklistSummary
                    ? `${checklistSummary.readyCount}/${checklistSummary.totalCount} 준비 완료`
                    : '-'}
                </span>
              </div>

              <div className="flex_col w-100 g-12px">
                <MiniProgress
                  width={`${checklistSummary?.progressPercent ?? 0}%`}
                  barColor="#3D72FF"
                  showHeader={false}
                />
                {(data?.checklist ?? []).map((item) => (
                  <article
                    key={item.id}
                    className="line_wrap br_d9 pd-14px flex_row_center g-14px"
                  >
                    <input
                      type="checkbox"
                      className="my_checkbox circle ver2"
                      checked={item.completed}
                      readOnly
                      aria-label={item.title}
                    />
                    <div className="flex_col w-100 g-10px">
                      <div className="flex_row_between">
                        <span className="fw-700 f-18px lh-140 word_wrap">
                          {item.title}
                        </span>
                        {item.completed ? (
                          <div className="claim_badge claim_badge--done">
                            완료
                          </div>
                        ) : null}
                      </div>
                      <p className="f-14px lh-140 t-grey">{item.subtitle}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}

        <div className="guide_wrap orange">
          <div className="guide_title">급여 신청 안내</div>
          <p className="guide_text">
            보청기 구매 후 1개월 이상 착용 후 이비인후과에서 적합관리 확인서를
            발급받아야 합니다. 서류가 모두 준비되면 국민건강보험공단에 방문 또는
            온라인으로 신청하세요.
          </p>
        </div>

        <button
          type="button"
          className="shadow_wrap ptb-16px flex_row_between_center"
          onClick={() => navigate(toAppPath(documentHubPath))}
        >
          <div className="flex_row_center g-20px">
            <img
              alt=""
              src={`${import.meta.env.BASE_URL}assets/icons/ico_document.svg`}
              aria-hidden="true"
            />
            <div className="flex_col g-6px">
              <b className="f-18px lh-140">문서함에서 서류 확인</b>
              <p className="f-14px lh-140 t-grey word_wrap t-left">
                보관 중인 서류를 확인하고 다운로드하세요
              </p>
            </div>
          </div>
          <div className="s_arrow" aria-hidden="true" />
        </button>
      </div>
    </>
  );
}

export default ClaimManage;
