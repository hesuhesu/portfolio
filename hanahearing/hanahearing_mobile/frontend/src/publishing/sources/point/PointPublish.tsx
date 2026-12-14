import CenterInfoBtnPublish from '@/publishing/common/components/button/CenterInfoBtnPublish';
import DayRecordStatus from '@/publishing/common/components/progress/DayRecordStatus';
import { useState } from 'react';

const PointPublish = () => {
  const [activeTab, setActiveTab] = useState('earn');

  return (
    <>
      <section className="top_sec pt-16px pb-8px flex_row_between_center">
        <a className="prev_nav">나가기</a>
        <CenterInfoBtnPublish />
      </section>

      <section className="shadow_wrap yellow pd-20px mb-20px">
        <div className="flex_row_between mb-20px">
          <div className="flex_col g-4px">
            <p className="fw-700 f-14px lh-140 t-orange3">
              청취 기록으로 모은 포인트
            </p>
            <span className="fw-700 f-20px lh-140 t-brown">
              <b className="f-32px mr-7px">2,450</b>p
            </span>
          </div>
          <div className="flex_col_center g-4px">
            <img
              alt="청취 기록 아이콘"
              src={`${import.meta.env.BASE_URL}assets/icons/s_icon8.svg`}
              aria-hidden="true"
            />
            <span className="fw-500 f-14px lh-140 t-orange3">89회 기록</span>
          </div>
        </div>

        <div className="line_wrap pink earn_record pd-10px">
          <div className="flex_center_center flex_wrap g-14px">
            <img
              alt="적립금 이미지1"
              src={`${import.meta.env.BASE_URL}assets/images/coin.png`}
              aria-hidden="true"
              className="coin_img1"
              width={42}
            />
            <div className="flex_col g-6px">
              <p className="fw-700 f-16px lh-140 t-orange4">
                🔥 12일 연속 기록 중!
              </p>
              <p className="f-12px lh-140 t-orange4">30일 달성 시 +2000P</p>
            </div>
          </div>
          <img
            alt="적립금 이미지2"
            src={`${import.meta.env.BASE_URL}assets/images/coin1.png`}
            aria-hidden="true"
            className="coin_img2"
          />
          <img
            alt="적립금 이미지3"
            src={`${import.meta.env.BASE_URL}assets/images/coin2.png`}
            aria-hidden="true"
            className="coin_img3"
          />
          <img
            alt="적립금 이미지4"
            src={`${import.meta.env.BASE_URL}assets/images/coin3.png`}
            aria-hidden="true"
            className="coin_img4"
          />
        </div>
      </section>

      <section className="tab_menu_wrap mb-16px">
        <button
          className={`tabmenu_btn maxw-133px ${activeTab === 'earn' ? 'active' : ''}`}
          onClick={() => setActiveTab('earn')}
        >
          포인트 적립
        </button>
        <button
          className={`tabmenu_btn maxw-88px ${activeTab === 'exchange' ? 'active' : ''}`}
          onClick={() => setActiveTab('exchange')}
        >
          교환
        </button>
        <button
          className={`tabmenu_btn maxw-88px ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          내역
        </button>
      </section>

      {activeTab === 'earn' && (
        <>
          <section className="shadow_wrap pd-16px mb-12px">
            <div className="flex_row_between_center mb-16px">
              <span className="point_title a1">오늘의 기록</span>
              <span className="badge grey">전체 2/4회</span>
            </div>
            <div className="grid_4_wrap g-10px">
              <article className="grey_wrap record_status done">
                <div className="record_status_icon" />
                <b className="lh-140">1차</b>
                <span className="record_status_text">완료</span>
              </article>
              <article className="grey_wrap record_status done">
                <div className="record_status_icon" />
                <b className="lh-140">2차</b>
                <span className="record_status_text">완료</span>
              </article>
              <article className="grey_wrap record_status">
                <div className="record_status_icon" />
                <b className="lh-140">3차</b>
                <span className="record_status_text">미완료</span>
              </article>
              <article className="grey_wrap record_status">
                <div className="record_status_icon" />
                <b className="lh-140">4차</b>
                <span className="record_status_text">미완료</span>
              </article>
            </div>
          </section>

          <section className="shadow_wrap pd-16px mb-16px">
            <span className="point_title a2 mb-8px">포인트 적립 방법</span>
            <p className="t-left f-14px lh-140 t-grey mb-12px">
              하루 4회 기록으로 포인트를 모을 수 있어요.
              <br />
              (최대 800원/일)
            </p>

            <div className="flex_col g-10px">
              <article className="flex_row_between_center line_wrap pd-16px blue">
                <div className="flex_col g-6px">
                  <b className="lh-140 word_wrap">📝 전체 기록 1회 (10문항)</b>
                  <p className="f-14px lh-140 t-grey word_wrap">
                    착용 후 모든 질문 응답 시 · 하루 4회
                  </p>
                </div>
                <b className="lh-140 nowrap earn_price">+200원</b>
              </article>
              <article className="flex_row_between_center line_wrap pd-16px pink">
                <div className="flex_col g-6px">
                  <b className="lh-140 word_wrap">🎁 100회 기록 달성 보너스</b>
                  <p className="f-14px lh-140 t-grey word_wrap">
                    누적 100회 기록 시
                  </p>
                </div>
                <b className="lh-140 nowrap earn_price">+2,000원</b>
              </article>
            </div>
          </section>

          <section className="shadow_wrap pd-16px mb-16px">
            <span className="point_title a3 mb-8px">누적 기록 보너스</span>
            <p className="t-left f-14px lh-140 t-grey mb-12px">
              기록 횟수가 쌓일수록 더 큰 보너스!
            </p>

            <div className="flex_col g-10px">
              <article className="flex_row_between_center line_wrap pd-16px yellow">
                <div className="flex_col g-6px">
                  <b className="flex_row_center_wrap g-9px lh-140 word_wrap">
                    🏆️ 100회 기록{' '}
                    <span className="badge fw-700 yellow">11회 남음</span>
                  </b>
                  <p className="f-14px lh-140 t-grey word_wrap">
                    누적 100회 기록 달성 시
                  </p>
                </div>
                <b className="lh-140 nowrap earn_price">+2,000P</b>
              </article>
              <article className="flex_row_between_center line_wrap pd-16px blue">
                <div className="flex_col g-6px">
                  <b className="lh-140 word_wrap">💎 200회 기록</b>
                  <p className="f-14px lh-140 t-grey word_wrap">
                    누적 200회 기록 달성 시
                  </p>
                </div>
                <b className="lh-140 nowrap earn_price">+3,000P</b>
              </article>
            </div>
          </section>

          <section className="shadow_wrap pd-16px">
            <div className="flex_row_between_center flex_wrap mb-16px">
              <span className="point_title a4">이번 주 기록 현황</span>
              <span className="f-14px lh-140 t-grey3">하루 4차 설문 기준</span>
            </div>

            <div className="grid_7_wrap g-8px mb-16px">
              <article className="day_item_wrap">
                <span className="fw-700 f-12px t-center t-28">일</span>
                <DayRecordStatus current={4} total={4} />
              </article>
              <article className="day_item_wrap">
                <span className="fw-700 f-12px t-center t-28">월</span>
                <DayRecordStatus current={4} total={4} />
              </article>
              <article className="day_item_wrap">
                <span className="fw-700 f-12px t-center t-28">화</span>
                <DayRecordStatus current={3} total={4} />
              </article>
              <article className="day_item_wrap">
                <span className="fw-700 f-12px t-center t-28">수</span>
                <DayRecordStatus current={4} total={4} />
              </article>
              <article className="day_item_wrap">
                <span className="fw-700 f-12px t-center t-28">목</span>
                <DayRecordStatus current={2} total={4} />
              </article>
              <article className="day_item_wrap">
                <span className="fw-700 f-12px t-center t-28">금</span>
                <DayRecordStatus current={0} total={4} />
              </article>
              <article className="day_item_wrap">
                <span className="fw-700 f-12px t-center t-28">토</span>
                <DayRecordStatus current={0} total={4} />
              </article>
            </div>

            <div className="flex_center_center g-20px">
              <span className="day_status_info complete">완료</span>
              <span className="day_status_info ing">부분 기록</span>
              <span className="day_status_info empty">미기록</span>
            </div>
          </section>
        </>
      )}

      {activeTab === 'exchange' && (
        <>
          <span className="point_title noicon mb-16px">포인트 교환</span>
          <div className="flex_col g-16px mb-20px">
            <article className="line_wrap br_d9 ptb-16px plr-22px">
              <div className="flex_row_center g-20px mb-14px">
                <img
                  alt="포인트 환전 아이콘"
                  src={`${import.meta.env.BASE_URL}assets/icons/exchange_ico1.svg`}
                  aria-hidden="true"
                />
                <div className="flex_col g-6px">
                  <b className="f-18px lh-140">포인트 환전</b>
                  <p className="f-14px lh-140 t-grey">
                    보유 포인트를 현금으로 환전 (1P = 1원)
                  </p>
                </div>
              </div>
              <div className="flex_row_between_center">
                <div className="left" />
                <button className="mini_btn navy">환전하기</button>
              </div>
            </article>

            <article className="line_wrap br_d9 ptb-16px plr-22px">
              <div className="flex_row_center g-20px mb-14px">
                <img
                  alt="포인트 교환 아이콘"
                  src={`${import.meta.env.BASE_URL}assets/icons/exchange_ico2.svg`}
                  aria-hidden="true"
                />
                <div className="flex_col g-6px">
                  <b className="f-18px lh-140">포인트 교환</b>
                  <p className="f-14px lh-140 t-grey">
                    보청기 수리 1회 무상 제공
                  </p>
                </div>
              </div>
              <div className="flex_row_between_center">
                <div className="left fw-700 lh-140 t-orange4">1,000P</div>
                <button className="mini_btn navy">교환하기</button>
              </div>
            </article>

            <article className="line_wrap br_d9 ptb-16px plr-22px">
              <div className="flex_row_center g-20px mb-14px">
                <img
                  alt="업그레이드 아이콘"
                  src={`${import.meta.env.BASE_URL}assets/icons/exchange_ico3.svg`}
                  aria-hidden="true"
                />
                <div className="flex_col g-6px">
                  <b className="f-18px lh-140">업그레이드 할인 쿠폰</b>
                  <p className="f-14px lh-140 t-grey">
                    보청기 업그레이드 시 10% 할인 적용
                  </p>
                </div>
              </div>
              <div className="flex_row_between_center">
                <div className="left fw-700 lh-140 t-orange4">2,000P</div>
                <button className="mini_btn navy">교환하기</button>
              </div>
            </article>
          </div>

          <span className="point_title noicon mb-16px">내 쿠폰함</span>
          <div className="flex_col g-16px">
            <button className="line_wrap br_d9 ptb-16px plr-22px flex_row_between_center">
              <div className="flex_row_center g-20px">
                <img
                  alt="포인트 교환 아이콘"
                  src={`${import.meta.env.BASE_URL}assets/icons/exchange_ico2.svg`}
                  aria-hidden="true"
                />
                <div className="flex_col g-6px">
                  <b className="f-18px lh-140">무상 수리 쿠폰</b>
                  <p className="f-14px lh-140 t-grey word_wrap t-left">
                    유효기간: 2026.06.15까지
                  </p>
                </div>
              </div>
              <div className="s_arrow" aria-hidden="true" />
            </button>
          </div>
        </>
      )}
      {activeTab === 'history' && (
        <>
          <div className="flex_col w-100 g-10px">
            <article className="line_wrap br_d9 history_item">
              <div className="flex_row_center g-14px">
                <div className="history_icon sun" aria-hidden="true" />
                <div className="flex_col g-6px">
                  <b className="f-18px lh-140">청취 상태 기록</b>
                  <div className="flex_row_center g-6px">
                    <span className="f-14px lh-140 t-day">낮</span>
                    <span className="f-14px lh-140 t-grey">오늘</span>
                  </div>
                </div>
              </div>
              <b className="lh-140 plus">+200</b>
            </article>
            <article className="line_wrap br_d9 history_item">
              <div className="flex_row_center g-14px">
                <div className="history_icon moon" aria-hidden="true" />
                <div className="flex_col g-6px">
                  <b className="f-18px lh-140">청취 상태 기록</b>
                  <div className="flex_row_center g-6px">
                    <span className="f-14px lh-140 t-night">저녁 · 미착용</span>
                    <span className="f-14px lh-140 t-grey">3일전</span>
                  </div>
                </div>
              </div>
              <b className="lh-140 plus">+200</b>
            </article>
            <article className="line_wrap br_d9 history_item">
              <div className="flex_row_center g-14px">
                <div className="history_icon coupon" aria-hidden="true" />
                <div className="flex_col g-6px">
                  <b className="f-18px lh-140">커피 쿠폰 교환</b>
                  <div className="flex_row_center g-6px">
                    <span className="f-14px lh-140 t-grey">4일전</span>
                  </div>
                </div>
              </div>
              <b className="lh-140 minus">-500</b>
            </article>
          </div>
        </>
      )}
    </>
  );
};

export default PointPublish;
