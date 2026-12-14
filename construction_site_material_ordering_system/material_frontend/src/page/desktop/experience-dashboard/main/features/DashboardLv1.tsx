import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { formatNumberComma } from '../../../../../common/utils/formatNumberComma';
import {
  useExperienceAdminHandlingChartSeries,
  useExperienceAdminMemberChartSeries,
  useExperienceGetAdminDashboardTotalPayment,
  useExperienceGetAdminDashboardTotalRequest,
  useExperienceGetAdminDashboardUsage,
} from '../../_local/dashboardExperienceHooks';
import ExperienceMonthlyMixedChart from '../../_local/ExperienceMonthlyMixedChart';

const DashboardLv1 = () => {
  const { goToNavigation } = useGoToNavigation();

  const getAdminDashboardUsage = useExperienceGetAdminDashboardUsage();

  const getAdminDashboardTotalRequest = useExperienceGetAdminDashboardTotalRequest();
  const getAdminDashboardTotalPayment = useExperienceGetAdminDashboardTotalPayment();

  const adminMemberSeries = useExperienceAdminMemberChartSeries();
  const adminHandlingSeries = useExperienceAdminHandlingChartSeries();

  const handleGoToCompanyManagement = () => {
    goToNavigation('experience-worksite-management', {}, false);
  };
  const handleGoToFeedback = () => goToNavigation('experience-dashboard', {}, false);
  const handleGoToAccountManagement = () =>
    goToNavigation('experience-worksite-management', {}, false);

  return (
    <>
      <div className='main_contents_sec'>
        <section className='main_contents mb-16px'>
          <div className='flex_row_center g-15px'>
            <article
              className='dash_card grey'
              onClick={handleGoToCompanyManagement}
            >
              <p className='card_title'>이용 중인 건설사</p>
              <div className='flex_row_between_center'>
                <div className='card_icon lv1-1' />
                <span className='card_count'>
                  <b>{getAdminDashboardUsage?.usageCompanyCount ?? 0}</b>개사
                </span>
              </div>
            </article>
            <article className='dash_card orange'>
              <p className='card_title'>개설된 현장 수</p>
              <div className='flex_row_between_center'>
                <div className='card_icon lv1-2' />
                <span className='card_count'>
                  <b>{getAdminDashboardUsage?.activeSiteCount ?? 0}</b>개
                </span>
              </div>
            </article>
            <article
              className='dash_card grey mark'
              onClick={handleGoToFeedback}
            >
              <p className='card_title'>신규 피드백</p>
              <div className='flex_row_between_center'>
                <div className='card_icon lv1-3' />
                <span className='card_count'>
                  <b>{getAdminDashboardUsage?.waitingInquiryCount ?? 0}</b>개
                </span>
              </div>
            </article>
            <article
              className='dash_card orange mark'
              onClick={handleGoToAccountManagement}
            >
              <p className='card_title'>승인 대기 중인 건설사</p>
              <div className='flex_row_between_center'>
                <div className='card_icon lv1-4' />
                <span className='card_count'>
                  <b>{getAdminDashboardUsage?.waitingCompanyCount ?? 0}</b>개사
                </span>
              </div>
            </article>
            <article className='dash_card grey'>
              <p className='card_title'>이용 중인 회원 수</p>
              <div className='flex_row_between_center'>
                <div className='card_icon lv1-5' />
                <span className='card_count'>
                  <b>{getAdminDashboardUsage?.usageMemberCount ?? 0}</b>명
                </span>
              </div>
            </article>
          </div>
        </section>

        <section className='main_contents mb-16px h-322px'>
          <ExperienceMonthlyMixedChart
            mode='single'
            chartTitle={
              <>
                <span className='point'>월별</span> 회원 현황
              </>
            }
            barLegend='Active 회원'
            lineLegend='신규·대기 계열'
            barData={adminMemberSeries.activeBar}
            lineData={adminMemberSeries.newLine}
          />
        </section>

        <div className='flex_row_center g-16px h-322px'>
          <div className='dash_card_wrap grey'>
            <article className='dash_card2'>
              <p className='card_title'>누적 요청</p>
              <div className='card_bottom'>
                {/* {getAdminDashboardTotalRequest?.yesterdayTotalRequest -
                  getAdminDashboardTotalRequest?.theDayBeforeYesterdayTotalRequest >
                  0 && (
                  <div className='value up'>
                    <span>
                      {formatNumberComma(
                        getAdminDashboardTotalRequest?.yesterdayTotalRequest -
                          getAdminDashboardTotalRequest?.theDayBeforeYesterdayTotalRequest,
                      )}
                      건
                    </span>
                  </div>
                )}
                {getAdminDashboardTotalRequest?.yesterdayTotalRequest -
                  getAdminDashboardTotalRequest?.theDayBeforeYesterdayTotalRequest <
                  0 && (
                  <div className='value down'>
                    <span>
                      {formatNumberComma(
                        getAdminDashboardTotalRequest?.theDayBeforeYesterdayTotalRequest -
                          getAdminDashboardTotalRequest?.yesterdayTotalRequest,
                      )}
                      건
                    </span>
                  </div>
                )}
                {getAdminDashboardTotalRequest?.yesterdayTotalRequest -
                  getAdminDashboardTotalRequest?.theDayBeforeYesterdayTotalRequest ===
                  0 && (
                  <div className='value neutral'>
                    <span>-</span>
                  </div>
                )} */}
                <div className='flex_row_between_center'>
                  <div className='card_icon lv1-1' />
                  <span className='card_count'>
                    <b>
                      {formatNumberComma(
                        getAdminDashboardTotalRequest?.yesterdayTotalRequest ??
                          0,
                      )}
                    </b>
                    건 처리
                  </span>
                </div>
              </div>
            </article>
            <article className='dash_card2'>
              <p className='card_title'>지급 완료 금액</p>
              <div className='card_bottom'>
                {/* {getAdminDashboardTotalPayment?.yesterdayTotalPaymentAmount -
                  getAdminDashboardTotalPayment?.theDayBeforeYesterdayTotalPaymentAmount >
                  0 && (
                  <div className='value up'>
                    <span>
                      {formatNumberComma(
                        getAdminDashboardTotalPayment?.yesterdayTotalPaymentAmount -
                          getAdminDashboardTotalPayment?.theDayBeforeYesterdayTotalPaymentAmount,
                      )}
                      건
                    </span>
                  </div>
                )}
                {getAdminDashboardTotalPayment?.yesterdayTotalPaymentAmount -
                  getAdminDashboardTotalPayment?.theDayBeforeYesterdayTotalPaymentAmount <
                  0 && (
                  <div className='value down'>
                    <span>
                      {formatNumberComma(
                        getAdminDashboardTotalPayment?.theDayBeforeYesterdayTotalPaymentAmount -
                          getAdminDashboardTotalPayment?.yesterdayTotalPaymentAmount,
                      )}
                      원
                    </span>
                  </div>
                )}
                {getAdminDashboardTotalPayment?.yesterdayTotalPaymentAmount -
                  getAdminDashboardTotalPayment?.theDayBeforeYesterdayTotalPaymentAmount ===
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
                        getAdminDashboardTotalPayment?.yesterdayTotalPaymentAmount ??
                          0,
                      )}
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
              barData={adminHandlingSeries.paymentBar}
              lineData={adminHandlingSeries.requestLine}
            />
          </section>
        </div>
      </div>
    </>
  );
};

export default DashboardLv1;
