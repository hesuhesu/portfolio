import { useAtomValue } from 'jotai';
import DashboardCard from '../../../../../common/components/card/DashboardCard';
import { siteInfo } from '../../../../../common/state';
import { formatNumberComma } from '../../../../../common/utils/formatNumberComma';
import {
  useExperienceGetManagerDashboardMaterialDataTotalPriceSiteId,
  useExperienceGetManagerDashboardMaterialOverPaymentSiteId,
  useExperienceGetManagerDashboardMaterialRequestOverviewSiteId,
  useExperienceGetManagerDashboardMemberSiteId,
  useExperienceGetManagerDashboardOverlapSiteId,
  useExperienceGetManagerDashboardTotalPaymentSiteId,
  useExperienceGetManagerDashboardTotalRequestSiteId,
  useExperienceManagerHandlingChartSeries,
  useExperienceHasCompletedPayments,
  useExperienceOverpaymentCategoryBuckets,
} from '../../_local/dashboardExperienceHooks';
import ExperienceCategoryTwoBarChart from '../../_local/ExperienceCategoryTwoBarChart';
import ExperienceMonthlyMixedChart from '../../_local/ExperienceMonthlyMixedChart';
import {
  DashboardMetricHelpButton,
  DashboardMetricTooltips,
  DASHBOARD_TOOLTIP_OVERLAP_COUNT,
  DASHBOARD_TOOLTIP_OVERPAYMENT,
} from '../../../../../common/components/dashboard/DashboardMetricHelp';

const DashboardLv2Lv3 = () => {
  const site = useAtomValue(siteInfo);

  // 자재 요청 현황
  const getManagerDashboardMaterialRequestOverviewSiteId =
    useExperienceGetManagerDashboardMaterialRequestOverviewSiteId(
      site?.siteId ?? null,
    );
  // 멤버 현황 조회
  const getManagerDashboardMemberSiteId =
    useExperienceGetManagerDashboardMemberSiteId(site?.siteId ?? null);
  // 중복 요청 현황
  const getManagerDashboardOverlapSiteId =
    useExperienceGetManagerDashboardOverlapSiteId(site?.siteId ?? null);
  // 자재 금액 합계
  const getManagerDashboardMaterialDataTotalPriceSiteId =
    useExperienceGetManagerDashboardMaterialDataTotalPriceSiteId(
      site?.siteId ?? null,
    );
  // 오늘 누적 요청
  const getManagerDashboardTotalRequestSiteId =
    useExperienceGetManagerDashboardTotalRequestSiteId(site?.siteId ?? null);
  // 지급 완료 금액 현황
  const getManagerDashboardTotalPaymentSiteId =
    useExperienceGetManagerDashboardTotalPaymentSiteId(site?.siteId ?? null);
  // 과지급 품목, 금액 현황
  const getManagerDashboardMaterialOverPaymentSiteId =
    useExperienceGetManagerDashboardMaterialOverPaymentSiteId(
      site?.siteId ?? null,
    );

  const managerHandlingSeries = useExperienceManagerHandlingChartSeries(
    site?.siteId ?? null,
  );
  const overpaymentCategories = useExperienceOverpaymentCategoryBuckets(
    site?.siteId ?? null,
  );
  const hasCompletedPayments = useExperienceHasCompletedPayments(
    site?.siteId ?? null,
  );

  return (
    <>
      <DashboardMetricTooltips />
      <div className='main_contents_sec'>
        <div className='flex_row_center g-16px mb-15px h-287px'>
          <section className='main_contents h-100'>
            <div className='sec_card_title mb-20px'>
              <span>자재 요청 현황</span>
            </div>
            <div className='flex_row_center g-15px mb-12px '>
              <DashboardCard
                color='grey'
                cardTitle='지급요청'
                cardIconClass='lv2-1'
                count={
                  formatNumberComma(
                    getManagerDashboardMaterialRequestOverviewSiteId?.materialRequestCount,
                  ) ?? '0'
                }
                unit='건'
                mark={
                  getManagerDashboardMaterialRequestOverviewSiteId?.materialRequestCount !==
                  getManagerDashboardMaterialRequestOverviewSiteId?.yesterdayMaterialRequestCount
                }
              />
              <DashboardCard
                color='orange'
                cardTitle='구매요청'
                cardIconClass='lv2-2'
                count={
                  formatNumberComma(
                    getManagerDashboardMaterialRequestOverviewSiteId?.purchaseRequestCount,
                  ) ?? '0'
                }
                unit='건'
                mark={
                  getManagerDashboardMaterialRequestOverviewSiteId?.purchaseRequestCount !==
                  getManagerDashboardMaterialRequestOverviewSiteId?.yesterdayPurchaseRequestCount
                }
              />
              <DashboardCard
                color='grey'
                cardTitle='반려'
                cardIconClass='lv2-3'
                count={
                  formatNumberComma(
                    getManagerDashboardMaterialRequestOverviewSiteId?.returnedCount,
                  ) ?? '0'
                }
                unit='건'
                mark={
                  getManagerDashboardMaterialRequestOverviewSiteId?.returnedCount !==
                  getManagerDashboardMaterialRequestOverviewSiteId?.yesterdayReturnedCount
                }
              />
            </div>
            <div className='flex_row_center g-15px'>
              <DashboardCard
                color='orange'
                cardTitle='지급완료'
                cardIconClass='lv2-4'
                count={
                  formatNumberComma(
                    getManagerDashboardMaterialRequestOverviewSiteId?.paymentCount,
                  ) ?? '0'
                }
                unit='건'
                // mark={
                //   getManagerDashboardMaterialRequestOverviewSiteId?.paymentCount !==
                //   getManagerDashboardMaterialRequestOverviewSiteId?.yesterdayPaymentCount
                // }
              />
              <DashboardCard
                color='grey'
                cardTitle='발주완료'
                cardIconClass='lv2-5'
                count={
                  formatNumberComma(
                    getManagerDashboardMaterialRequestOverviewSiteId?.orderedCount,
                  ) ?? '0'
                }
                unit='건'
                mark={
                  getManagerDashboardMaterialRequestOverviewSiteId?.orderedCount !==
                  getManagerDashboardMaterialRequestOverviewSiteId?.yesterdayOrderedCount
                }
              />
              <DashboardCard
                color='orange'
                cardTitle='취소'
                cardIconClass='lv2-6'
                count={
                  formatNumberComma(
                    getManagerDashboardMaterialRequestOverviewSiteId?.cancelCount,
                  ) ?? '0'
                }
                unit='건'
                // mark={
                //   getManagerDashboardMaterialRequestOverviewSiteId?.cancelCount !==
                //   getManagerDashboardMaterialRequestOverviewSiteId?.yesterdayCancelCount
                // }
              />
            </div>
          </section>

          <section className='main_contents h-100'>
            <div className='sec_card_title mb-20px'>
              <span>멤버 현황</span>
            </div>
            <div className='flex_row_center g-15px mb-12px '>
              <DashboardCard
                color='grey'
                cardTitle='대표 관리자'
                cardIconClass='lv2-7'
                count={
                  formatNumberComma(
                    getManagerDashboardMemberSiteId?.level3UserCount,
                  ) ?? '0'
                }
                unit='명'
                // mark={
                //   getManagerDashboardMemberSiteId?.level3UserCount !==
                //   getManagerDashboardMemberSiteId?.yesterdayLevel3UserCount
                // }
              />
              <DashboardCard
                color='orange'
                cardTitle='관리자'
                cardIconClass='lv2-8'
                count={
                  formatNumberComma(
                    getManagerDashboardMemberSiteId?.level4UserCount,
                  ) ?? '0'
                }
                unit='명'
                // mark={
                //   getManagerDashboardMemberSiteId?.level4UserCount !==
                //   getManagerDashboardMemberSiteId?.yesterdayLevel4UserCount
                // }
              />
              <DashboardCard
                color='grey'
                cardTitle='팀원'
                cardIconClass='lv2-9'
                count={
                  formatNumberComma(
                    getManagerDashboardMemberSiteId?.level5UserCount,
                  ) ?? '0'
                }
                unit='명'
                // mark={
                //   getManagerDashboardMemberSiteId?.level5UserCount !==
                //   getManagerDashboardMemberSiteId?.yesterdayLevel5UserCount
                // }
              />
            </div>
            <div className='flex_row_center g-15px'>
              <DashboardCard
                color='orange'
                cardTitle='팀수'
                cardIconClass='lv2-10'
                count={
                  formatNumberComma(
                    getManagerDashboardMemberSiteId?.teamCount,
                  ) ?? '0'
                }
                unit='팀'
                // mark={
                //   getManagerDashboardMemberSiteId?.teamCount !==
                //   getManagerDashboardMemberSiteId?.yesterdayTeamCount
                // }
              />
              <DashboardCard
                color='grey'
                cardTitle='대기'
                cardIconClass='lv2-11'
                count={
                  formatNumberComma(
                    getManagerDashboardMemberSiteId?.waitingCount,
                  ) ?? '0'
                }
                unit='명'
                mark={
                  getManagerDashboardMemberSiteId?.waitingCount !==
                  getManagerDashboardMemberSiteId?.yesterdayWaitingCount
                }
              />
              <DashboardCard
                color='orange'
                cardTitle='거절'
                cardIconClass='lv2-12'
                count={
                  formatNumberComma(
                    getManagerDashboardMemberSiteId?.returnedCount,
                  ) ?? '0'
                }
                unit='명'
                // mark={
                //   getManagerDashboardMemberSiteId?.returnedCount !==
                //   getManagerDashboardMemberSiteId?.yesterdayReturnedCount
                // }
              />
            </div>
          </section>

          <div className='dash_card_wrap grey g-11px'>
            <article className='dash_card3 h-118px'>
              <div className='card_left'>
                <div className='card_title_line'>
                  <p className='card_title alert_icon'>
                    중복 요청 의심 처리 건수
                  </p>
                  <DashboardMetricHelpButton
                    tooltipId={DASHBOARD_TOOLTIP_OVERLAP_COUNT}
                    ariaLabel='중복 요청 의심 처리 건수 설명'
                  />
                </div>
                <div className='card_icon lv2-1' />
              </div>
              <div className='card_right'>
                {getManagerDashboardOverlapSiteId?.yesterdayOverlapRequestCount -
                  getManagerDashboardOverlapSiteId?.theDayBeforeYesterdayOverlapRequestCount >
                  0 && (
                  <div className='value up'>
                    <span>
                      {formatNumberComma(
                        getManagerDashboardOverlapSiteId?.yesterdayOverlapRequestCount -
                          getManagerDashboardOverlapSiteId?.theDayBeforeYesterdayOverlapRequestCount,
                      )}
                      건
                    </span>
                  </div>
                )}
                {getManagerDashboardOverlapSiteId?.yesterdayOverlapRequestCount -
                  getManagerDashboardOverlapSiteId?.theDayBeforeYesterdayOverlapRequestCount <
                  0 && (
                  <div className='value down'>
                    <span>
                      {formatNumberComma(
                        getManagerDashboardOverlapSiteId?.yesterdayOverlapRequestCount -
                          getManagerDashboardOverlapSiteId?.theDayBeforeYesterdayOverlapRequestCount,
                      )}
                      건
                    </span>
                  </div>
                )}
                {getManagerDashboardOverlapSiteId?.yesterdayOverlapRequestCount -
                  getManagerDashboardOverlapSiteId?.theDayBeforeYesterdayOverlapRequestCount ===
                  0 && (
                  <div className='value neutral'>
                    <span>-</span>
                  </div>
                )}
                <div className=''>
                  <span className='card_count'>
                    <b>
                      {formatNumberComma(
                        getManagerDashboardOverlapSiteId?.yesterdayOverlapRequestCount,
                      ) ?? 0}
                    </b>
                    건 알림
                  </span>
                </div>
              </div>
            </article>
            <article className='dash_card3 h-118px'>
              <div className='card_left'>
                <p className='card_title'>중복 요청 의심 처리 금액</p>
                <div className='card_icon lv2-2' />
              </div>
              <div className='card_right'>
                {getManagerDashboardOverlapSiteId?.yesterdayOverlapRequestAmount -
                  getManagerDashboardOverlapSiteId?.theDayBeforeYesterdayOverlapRequestAmount >
                  0 && (
                  <div className='value up'>
                    <span>
                      {formatNumberComma(
                        getManagerDashboardOverlapSiteId?.yesterdayOverlapRequestAmount -
                          getManagerDashboardOverlapSiteId?.theDayBeforeYesterdayOverlapRequestAmount,
                      )}
                      원
                    </span>
                  </div>
                )}
                {getManagerDashboardOverlapSiteId?.yesterdayOverlapRequestAmount -
                  getManagerDashboardOverlapSiteId?.theDayBeforeYesterdayOverlapRequestAmount <
                  0 && (
                  <div className='value down'>
                    <span>
                      {formatNumberComma(
                        getManagerDashboardOverlapSiteId?.yesterdayOverlapRequestAmount -
                          getManagerDashboardOverlapSiteId?.theDayBeforeYesterdayOverlapRequestAmount,
                      )}
                      원
                    </span>
                  </div>
                )}
                {getManagerDashboardOverlapSiteId?.yesterdayOverlapRequestAmount -
                  getManagerDashboardOverlapSiteId?.theDayBeforeYesterdayOverlapRequestAmount ===
                  0 && (
                  <div className='value neutral'>
                    <span>-</span>
                  </div>
                )}
                <div className=''>
                  <span className='card_count'>
                    <b>
                      {formatNumberComma(
                        getManagerDashboardOverlapSiteId?.yesterdayOverlapRequestAmount,
                      ) ?? 0}
                    </b>
                    원
                  </span>
                </div>
              </div>
            </article>
          </div>
        </div>

        <div className='flex_row_center g-16px mb-16px h-322px'>
          <div className='dash_card_wrap grey'>
            <article className='dash_card3 mini'>
              <div className='card_left'>
                <p className='card_title w-125px'>자재 금액 합계</p>
                <div className='card_icon lv2-3' />
              </div>
              <div className='card_right'>
                {/* {getManagerDashboardMaterialDataTotalPriceSiteId?.yesterdayMaterialDataPrice -
                  getManagerDashboardMaterialDataTotalPriceSiteId?.theDayBeforeYesterdayMaterialDataPrice >
                  0 && (
                  <div className='value up'>
                    <span>
                      {formatNumberComma(
                        getManagerDashboardMaterialDataTotalPriceSiteId?.yesterdayMaterialDataPrice -
                          getManagerDashboardMaterialDataTotalPriceSiteId?.theDayBeforeYesterdayMaterialDataPrice,
                      )}
                      원
                    </span>
                  </div>
                )}
                {getManagerDashboardMaterialDataTotalPriceSiteId?.yesterdayMaterialDataPrice -
                  getManagerDashboardMaterialDataTotalPriceSiteId?.theDayBeforeYesterdayMaterialDataPrice <
                  0 && (
                  <div className='value down'>
                    <span>
                      {formatNumberComma(
                        getManagerDashboardMaterialDataTotalPriceSiteId?.yesterdayMaterialDataPrice -
                          getManagerDashboardMaterialDataTotalPriceSiteId?.theDayBeforeYesterdayMaterialDataPrice,
                      )}
                      원
                    </span>
                  </div>
                )}
                {getManagerDashboardMaterialDataTotalPriceSiteId?.yesterdayMaterialDataPrice -
                  getManagerDashboardMaterialDataTotalPriceSiteId?.theDayBeforeYesterdayMaterialDataPrice ===
                  0 && (
                  <div className='value neutral'>
                    <span>-</span>
                  </div>
                )} */}
                <div className=''>
                  <span className='card_count'>
                    <b>
                      {formatNumberComma(
                        getManagerDashboardMaterialDataTotalPriceSiteId?.yesterdayMaterialDataPrice,
                      ) ?? 0}
                    </b>
                    원
                  </span>
                </div>
              </div>
            </article>
            <article className='dash_card3 mini'>
              <div className='card_left'>
                <p className='card_title'>누적 요청</p>
                <div className='card_icon lv2-4' />
              </div>
              <div className='card_right'>
                {/* {getManagerDashboardTotalRequestSiteId?.yesterdayTotalRequest -
                  getManagerDashboardTotalRequestSiteId?.theDayBeforeYesterdayTotalRequest >
                  0 && (
                  <div className='value up'>
                    <span>
                      {formatNumberComma(
                        getManagerDashboardTotalRequestSiteId?.yesterdayTotalRequest -
                          getManagerDashboardTotalRequestSiteId?.theDayBeforeYesterdayTotalRequest,
                      )}
                      건 처리
                    </span>
                  </div>
                )}
                {getManagerDashboardTotalRequestSiteId?.yesterdayTotalRequest -
                  getManagerDashboardTotalRequestSiteId?.theDayBeforeYesterdayTotalRequest <
                  0 && (
                  <div className='value down'>
                    <span>
                      {formatNumberComma(
                        getManagerDashboardTotalRequestSiteId?.yesterdayTotalRequest -
                          getManagerDashboardTotalRequestSiteId?.theDayBeforeYesterdayTotalRequest,
                      )}
                      건 처리
                    </span>
                  </div>
                )}
                {getManagerDashboardTotalRequestSiteId?.yesterdayTotalRequest -
                  getManagerDashboardTotalRequestSiteId?.theDayBeforeYesterdayTotalRequest ===
                  0 && (
                  <div className='value neutral'>
                    <span>-</span>
                  </div>
                )} */}
                <div className=''>
                  <span className='card_count'>
                    <b>
                      {formatNumberComma(
                        getManagerDashboardTotalRequestSiteId?.yesterdayTotalRequest,
                      ) ?? 0}
                    </b>
                    건 처리
                  </span>
                </div>
              </div>
            </article>
            <article className='dash_card3 mini'>
              <div className='card_left'>
                <p className='card_title'>지급 완료 금액</p>
                <div className='card_icon lv2-5' />
              </div>
              <div className='card_right'>
                {/* {getManagerDashboardTotalPaymentSiteId?.yesterdayTotalPaymentAmount -
                  getManagerDashboardTotalPaymentSiteId?.theDayBeforeYesterdayTotalPaymentAmount >
                  0 && (
                  <div className='value up'>
                    <span>
                      {formatNumberComma(
                        getManagerDashboardTotalPaymentSiteId?.yesterdayTotalPaymentAmount -
                          getManagerDashboardTotalPaymentSiteId?.theDayBeforeYesterdayTotalPaymentAmount,
                      )}
                      원
                    </span>
                  </div>
                )}
                {getManagerDashboardTotalPaymentSiteId?.yesterdayTotalPaymentAmount -
                  getManagerDashboardTotalPaymentSiteId?.theDayBeforeYesterdayTotalPaymentAmount <
                  0 && (
                  <div className='value down'>
                    <span>
                      {formatNumberComma(
                        getManagerDashboardTotalPaymentSiteId?.yesterdayTotalPaymentAmount -
                          getManagerDashboardTotalPaymentSiteId?.theDayBeforeYesterdayTotalPaymentAmount,
                      )}
                      원
                    </span>
                  </div>
                )}
                {getManagerDashboardTotalPaymentSiteId?.yesterdayTotalPaymentAmount -
                  getManagerDashboardTotalPaymentSiteId?.theDayBeforeYesterdayTotalPaymentAmount ===
                  0 && (
                  <div className='value neutral'>
                    <span>-</span>
                  </div>
                )} */}
                <div className=''>
                  <span className='card_count'>
                    <b>
                      {formatNumberComma(
                        getManagerDashboardTotalPaymentSiteId?.yesterdayTotalPaymentAmount,
                      ) ?? 0}
                    </b>
                    원
                  </span>
                </div>
              </div>
            </article>
          </div>

          <section className='main_contents h-100'>
            <ExperienceMonthlyMixedChart
              mode='dual'
              chartTitle={
                <>
                  <span className='point'>월별</span> 처리 현황
                </>
              }
              barLegend='지급 완료'
              lineLegend='요청 건수'
              barData={managerHandlingSeries.paymentBar}
              lineData={managerHandlingSeries.requestLine}
            />
          </section>
        </div>

        <div className='flex_row_center g-16px h-322px'>
          <div className='dash_card_wrap orange'>
            <article className='dash_card2'>
              <div className='card_title_line'>
                <p className='card_title'>과지급 품목</p>
                <DashboardMetricHelpButton
                  tooltipId={DASHBOARD_TOOLTIP_OVERPAYMENT}
                  ariaLabel='과지급 품목 설명'
                />
              </div>
              <div className='card_bottom'>
                {/* {getManagerDashboardMaterialOverPaymentSiteId?.[0]
                  ?.yesterdayOverPaymentCount -
                  getManagerDashboardMaterialOverPaymentSiteId?.[0]
                    ?.theDayBeforeYesterdayOverPaymentCount >
                  0 && (
                  <div className='value up'>
                    <span>
                      {formatNumberComma(
                        getManagerDashboardMaterialOverPaymentSiteId?.[0]
                          ?.yesterdayOverPaymentCount -
                          getManagerDashboardMaterialOverPaymentSiteId?.[0]
                            ?.theDayBeforeYesterdayOverPaymentCount,
                      )}
                      건
                    </span>
                  </div>
                )}
                {getManagerDashboardMaterialOverPaymentSiteId?.[0]
                  ?.yesterdayOverPaymentCount -
                  getManagerDashboardMaterialOverPaymentSiteId?.[0]
                    ?.theDayBeforeYesterdayOverPaymentCount <
                  0 && (
                  <div className='value down'>
                    <span>
                      {formatNumberComma(
                        getManagerDashboardMaterialOverPaymentSiteId?.[0]
                          ?.theDayBeforeYesterdayOverPaymentCount -
                          getManagerDashboardMaterialOverPaymentSiteId?.[0]
                            ?.yesterdayOverPaymentCount,
                      )}
                      건
                    </span>
                  </div>
                )}
                {getManagerDashboardMaterialOverPaymentSiteId?.[0]
                  ?.yesterdayOverPaymentCount -
                  getManagerDashboardMaterialOverPaymentSiteId?.[0]
                    ?.theDayBeforeYesterdayOverPaymentCount ===
                  0 && (
                  <div className='value neutral'>
                    <span>-</span>
                  </div>
                )} */}
                <div className='flex_row_between_center'>
                  <div className='card_icon lv2-1' />
                  <span className='card_count'>
                    <b>
                      {formatNumberComma(
                        getManagerDashboardMaterialOverPaymentSiteId?.[0]
                          ?.yesterdayOverPaymentCount ?? 0,
                      )}
                    </b>
                    개의 품목
                  </span>
                </div>
              </div>
            </article>
            <article className='dash_card2'>
              <p className='card_title'>과지급 금액</p>
              <div className='card_bottom'>
                {/* {getManagerDashboardMaterialOverPaymentSiteId?.[0]
                  ?.yesterdayOverPaymentAmount -
                  getManagerDashboardMaterialOverPaymentSiteId?.[0]
                    ?.theDayBeforeYesterdayOverPaymentAmount >
                  0 && (
                  <div className='value up'>
                    <span>
                      {formatNumberComma(
                        getManagerDashboardMaterialOverPaymentSiteId?.[0]
                          ?.yesterdayOverPaymentAmount -
                          getManagerDashboardMaterialOverPaymentSiteId?.[0]
                            ?.theDayBeforeYesterdayOverPaymentAmount,
                      )}
                      원
                    </span>
                  </div>
                )}
                {getManagerDashboardMaterialOverPaymentSiteId?.[0]
                  ?.yesterdayOverPaymentAmount -
                  getManagerDashboardMaterialOverPaymentSiteId?.[0]
                    ?.theDayBeforeYesterdayOverPaymentAmount <
                  0 && (
                  <div className='value down'>
                    <span>
                      {formatNumberComma(
                        getManagerDashboardMaterialOverPaymentSiteId?.[0]
                          ?.theDayBeforeYesterdayOverPaymentAmount -
                          getManagerDashboardMaterialOverPaymentSiteId?.[0]
                            ?.yesterdayOverPaymentAmount,
                      )}
                      원
                    </span>
                  </div>
                )}
                {getManagerDashboardMaterialOverPaymentSiteId?.[0]
                  ?.yesterdayOverPaymentAmount -
                  getManagerDashboardMaterialOverPaymentSiteId?.[0]
                    ?.theDayBeforeYesterdayOverPaymentAmount ===
                  0 && (
                  <div className='value neutral'>
                    <span>-</span>
                  </div>
                )} */}
                <div className='flex_row_between_center'>
                  <div className='card_icon lv1-2' />
                  <span className='card_count'>
                    총
                    <b>
                      {formatNumberComma(
                        getManagerDashboardMaterialOverPaymentSiteId?.[0]
                          ?.yesterdayOverPaymentAmount ?? 0,
                      )}
                    </b>
                    원
                  </span>
                </div>
              </div>
            </article>
          </div>

          <section className='main_contents h-100'>
            <ExperienceCategoryTwoBarChart
              categories={overpaymentCategories}
              hasCompletedPayments={hasCompletedPayments}
            />
          </section>
        </div>
      </div>
    </>
  );
};

export default DashboardLv2Lv3;
