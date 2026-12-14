import DashboardCardPublish from '../../common/components/card/DashboardCardPublish';
import LineBarChartPublish2 from '../../common/components/charts/LineBarChartPublish2';
import TwoBarChartPublish from '../../common/components/charts/TwoBarChartPublish';

const DashboardPublishLv3 = () => {
  return (
    <>
      <div className='main_contents_sec'>
        <div className='flex_row_center g-16px mb-15px h-287px'>
          <section className='main_contents h-100'>
            <div className='sec_card_title mb-20px'>
              <span>자재 요청 현황</span>
            </div>
            <div className='flex_row_center g-15px mb-12px '>
              <DashboardCardPublish
                color='grey'
                cardTitle='지급요청'
                cardIconClass='lv2-1'
                count='14'
                unit='건'
                mark
              />
              <DashboardCardPublish
                color='orange'
                cardTitle='구매요청'
                cardIconClass='lv2-2'
                count='3'
                unit='건'
                mark
              />
              <DashboardCardPublish
                color='grey'
                cardTitle='반려'
                cardIconClass='lv2-3'
                count='3'
                unit='건'
                mark
              />
            </div>
            <div className='flex_row_center g-15px'>
              <DashboardCardPublish
                color='orange'
                cardTitle='지급완료'
                cardIconClass='lv2-4'
                count='85'
                unit='건'
              />
              <DashboardCardPublish
                color='grey'
                cardTitle='발주완료'
                cardIconClass='lv2-5'
                count='3'
                unit='건'
                mark
              />
              <DashboardCardPublish
                color='orange'
                cardTitle='취소'
                cardIconClass='lv2-6'
                count='0'
                unit='건'
              />
            </div>
          </section>

          <section className='main_contents h-100'>
            <div className='sec_card_title mb-20px'>
              <span>멤버 현황</span>
            </div>
            <div className='flex_row_center g-15px mb-12px '>
              <DashboardCardPublish
                color='grey'
                cardTitle='대표 관리자'
                cardIconClass='lv2-7'
                count='14'
                unit='명'
              />
              <DashboardCardPublish
                color='orange'
                cardTitle='관리자'
                cardIconClass='lv2-8'
                count='3'
                unit='명'
              />
              <DashboardCardPublish
                color='grey'
                cardTitle='팀원'
                cardIconClass='lv2-9'
                count='3'
                unit='명'
              />
            </div>
            <div className='flex_row_center g-15px'>
              <DashboardCardPublish
                color='orange'
                cardTitle='팀수'
                cardIconClass='lv2-10'
                count='85'
                unit='팀'
              />
              <DashboardCardPublish
                color='grey'
                cardTitle='대기'
                cardIconClass='lv2-11'
                count='3'
                unit='명'
              />
              <DashboardCardPublish
                color='orange'
                cardTitle='거절'
                cardIconClass='lv2-12'
                count='0'
                unit='명'
              />
            </div>
          </section>

          <div className='dash_card_wrap grey g-11px'>
            <article className='dash_card3 h-118px'>
              <div className='card_left'>
                <p className='card_title alert_icon'>중복 요청 의심</p>
                <div className='card_icon lv2-1' />
              </div>
              <div className='card_right'>
                <div className='value down'>
                  <span>12건</span>
                </div>
                <div className=''>
                  <span className='card_count'>
                    <b>158</b>건 알림
                  </span>
                </div>
              </div>
            </article>
            <article className='dash_card3 h-118px'>
              <div className='card_left'>
                <p className='card_title'>중복 의심 금액</p>
                <div className='card_icon lv2-2' />
              </div>
              <div className='card_right'>
                <div className='value up'>
                  <span>260,000원</span>
                </div>
                <div className=''>
                  <span className='card_count'>
                    <b>25,000,000</b>원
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
                <p className='card_title'>자재 금액 합계</p>
                <div className='card_icon lv2-3' />
              </div>
              <div className='card_right'>
                <div className='value up'>
                  <span>260,000원</span>
                </div>
                <div className=''>
                  <span className='card_count'>
                    총<b>5,225,000,000</b>원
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
                <div className='value down'>
                  <span>12건</span>
                </div>
                <div className=''>
                  <span className='card_count'>
                    <b>1,825</b>건 처리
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
                <div className='value up'>
                  <span>260,000원</span>
                </div>
                <div className=''>
                  <span className='card_count'>
                    총<b>1,725,000,000</b>원
                  </span>
                </div>
              </div>
            </article>
          </div>

          <section className='main_contents h-100'>
            <LineBarChartPublish2 />
          </section>
        </div>

        <div className='flex_row_center g-16px h-322px'>
          <div className='dash_card_wrap orange'>
            <article className='dash_card2'>
              <p className='card_title'>과요청 품목</p>
              <div className='card_bottom'>
                <div className='value down'>
                  <span>12건</span>
                </div>
                <div className='flex_row_between_center'>
                  <div className='card_icon lv2-1' />
                  <span className='card_count'>
                    <b>25</b>개의 품목
                  </span>
                </div>
              </div>
            </article>
            <article className='dash_card2'>
              <p className='card_title'>과요청 금액</p>
              <div className='card_bottom'>
                <div className='value up'>
                  <span>260,000원</span>
                </div>
                <div className='flex_row_between_center'>
                  <div className='card_icon lv1-2' />
                  <span className='card_count'>
                    총<b>25,000,000</b>원
                  </span>
                </div>
              </div>
            </article>
          </div>

          <section className='main_contents h-100'>
            <TwoBarChartPublish />
          </section>
        </div>
      </div>
    </>
  );
};

export default DashboardPublishLv3;
