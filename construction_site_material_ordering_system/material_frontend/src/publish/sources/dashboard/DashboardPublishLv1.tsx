import LineBarChartPublish1 from '../../common/components/charts/LineBarChartPublish1';
import LineBarChartPublish2 from '../../common/components/charts/LineBarChartPublish2';

const DashboardPublishLv1 = () => {
  return (
    <>
      <div className='main_contents_sec'>
        <section className='main_contents mb-16px'>
          <div className='flex_row_center g-15px'>
            <article className='dash_card grey'>
              <p className='card_title'>이용 중인 건설사</p>
              <div className='flex_row_between_center'>
                <div className='card_icon lv1-1' />
                <span className='card_count'>
                  <b>40</b>개사
                </span>
              </div>
            </article>
            <article className='dash_card orange'>
              <p className='card_title'>개설된 현장 수</p>
              <div className='flex_row_between_center'>
                <div className='card_icon lv1-2' />
                <span className='card_count'>
                  <b>168</b>개
                </span>
              </div>
            </article>
            <article className='dash_card grey mark'>
              <p className='card_title'>신규 피드백</p>
              <div className='flex_row_between_center'>
                <div className='card_icon lv1-3' />
                <span className='card_count'>
                  <b>20</b>개
                </span>
              </div>
            </article>
            <article className='dash_card orange mark'>
              <p className='card_title'>승인 대기 중인 건설사</p>
              <div className='flex_row_between_center'>
                <div className='card_icon lv1-4' />
                <span className='card_count'>
                  <b>2</b>개사
                </span>
              </div>
            </article>
            <article className='dash_card grey'>
              <p className='card_title'>이용 중인 회원 수</p>
              <div className='flex_row_between_center'>
                <div className='card_icon lv1-5' />
                <span className='card_count'>
                  <b>1,680</b>명
                </span>
              </div>
            </article>
          </div>
        </section>

        <section className='main_contents mb-16px h-322px'>
          <LineBarChartPublish1 />
        </section>

        <div className='flex_row_center g-16px h-322px'>
          <div className='dash_card_wrap grey'>
            <article className='dash_card2'>
              <p className='card_title'>누적 요청</p>
              <div className='card_bottom'>
                <div className='value down'>
                  <span>12건</span>
                </div>
                <div className='flex_row_between_center'>
                  <div className='card_icon lv1-1' />
                  <span className='card_count'>
                    <b>1,825</b>건 처리
                  </span>
                </div>
              </div>
            </article>
            <article className='dash_card2'>
              <p className='card_title'>지급 완료 금액</p>
              <div className='card_bottom'>
                <div className='value up'>
                  <span>260,000원</span>
                </div>
                <div className='flex_row_between_center'>
                  <div className='card_icon lv1-2' />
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
      </div>
    </>
  );
};

export default DashboardPublishLv1;
