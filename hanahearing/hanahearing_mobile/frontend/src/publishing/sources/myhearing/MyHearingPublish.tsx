import CenterInfoBtnPublish from '@/publishing/common/components/button/CenterInfoBtnPublish';
import AudiogramChartPublish from '@/publishing/sources/myhearing/components/AudiogramChartPublish';
import LocalNavPublish from '@/publishing/common/components/navigation/LocalNavPublish';
import { useState } from 'react';
import CircularGauge from './components/CircularGauge';
import HearingComparisonChart from './components/HearingComparisonChart';
import CircularGaugeV2 from './components/CircularGaugeV2';
import MiniProgress from './components/MiniProgress';

const MyHearingPublish = () => {
  const [activeTab, setActiveTab] = useState('hearing');

  return (
    <>
      <section className="top_sec ptb-16px flex_row_between_center">
        <a className="prev_nav">나가기</a>
        <CenterInfoBtnPublish />
      </section>

      <LocalNavPublish
        menu1="홈"
        menu2="내 청력 · 보청기"
        className="mb-16px"
      />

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
          onClick={() => setActiveTab('hearing')}
        >
          내 청력
        </button>
        <button
          className={`tabmenu_btn maxw-100px ${activeTab === 'device' ? 'active' : ''}`}
          onClick={() => setActiveTab('device')}
        >
          내 보청기
        </button>
        <button
          className={`tabmenu_btn maxw-113px ${activeTab === 'report' ? 'active' : ''}`}
          onClick={() => setActiveTab('report')}
        >
          월간 리포트
        </button>
      </section>

      {activeTab === 'hearing' && (
        <>
          <p className="date_text mb-16px">2026.03.15 검사 결과</p>

          <div className="flex_col_center w-100 g-12px mb-25px">
            <div className="flex_row_center g-12px">
              <div className="circle_status before">전</div>
              <b className="f-18px lh-140">보청기 착용전</b>
            </div>

            <section className="shadow_wrap pd-16px">
              <span className="hearing_title a1 mb-16px">청력 수준</span>
              <div className="grid_2_wrap g-12px">
                <article className="line_wrap pd-12px blue flex_col_center">
                  <span className="fw-700 lh-140 mb-6px">좌측</span>
                  <b className="f-28px lh-140 t-navy mb-4px">45</b>
                  <p className="f-14px lh-140 t-grey">dB · 중등도 난청</p>
                </article>
                <article className="line_wrap pd-12px pink flex_col_center">
                  <span className="fw-700 lh-140 mb-6px">우측</span>
                  <b className="f-28px lh-140 t-orange4 mb-4px">40</b>
                  <p className="f-14px lh-140 t-grey">dB · 경·중등도</p>
                </article>
                <article className="shadow_wrap line col_span_2 pt-11px pb-16px flex_col_center g-14px">
                  <b className="f-14px lh-140">💬 말소리 이해 능력</b>
                  <div className="flex_row g-50px">
                    <div className="flex_col_center g-1px">
                      <CircularGauge
                        percent={75}
                        label="일반 환경"
                        color="#00577D"
                        trackColor="#9AA3AF"
                      />
                      <span className="fw-500 f-13px lh-400 t-grey">
                        63dB 제시
                      </span>
                    </div>
                    <div className="flex_col_center g-1px">
                      <CircularGauge
                        percent={44}
                        label="소음 환경"
                        color="#FD9000"
                        trackColor="#FFD9A8"
                      />
                      <span className="fw-500 f-13px lh-400 t-grey">
                        68dB 제시
                      </span>
                    </div>
                  </div>
                </article>
              </div>
            </section>

            <section className="shadow_wrap pd-16px">
              <div className="flex_row_between_center mb-16px">
                <span className="hearing_title a2">오디오그램</span>
                <span className="f-14px lh-140 t-grey">2026.03.15</span>
              </div>
              <article className="line_wrap br_d9 pd-9px aspect_1_1">
                <AudiogramChartPublish />
              </article>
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
              <section className="shadow_wrap pd-16px">
                <span className="hearing_title a1 mb-16px">청력 수준</span>
                <div className="grid_2_wrap g-12px">
                  <article className="line_wrap pd-12px blue flex_col_center">
                    <span className="fw-700 lh-140 mb-6px">좌측</span>
                    <b className="f-28px lh-140 t-navy mb-4px">45</b>
                    <p className="f-14px lh-140 t-grey">dB · 중등도 난청</p>
                  </article>
                  <article className="line_wrap pd-12px pink flex_col_center">
                    <span className="fw-700 lh-140 mb-6px">우측</span>
                    <b className="f-28px lh-140 t-orange4 mb-4px">40</b>
                    <p className="f-14px lh-140 t-grey">dB · 경·중등도</p>
                  </article>
                  <article className="shadow_wrap line col_span_2 pt-11px pb-16px flex_col_center g-14px">
                    <b className="f-14px lh-140">💬 말소리 이해 능력</b>
                    <div className="flex_row g-50px">
                      <div className="flex_col_center g-1px">
                        <CircularGauge
                          percent={75}
                          label="일반 환경"
                          color="#00577D"
                          trackColor="#9AA3AF"
                        />
                        <span className="fw-500 f-13px lh-400 t-grey">
                          63dB 제시
                        </span>
                      </div>
                      <div className="flex_col_center g-1px">
                        <CircularGauge
                          percent={44}
                          label="소음 환경"
                          color="#FD9000"
                          trackColor="#FFD9A8"
                        />
                        <span className="fw-500 f-13px lh-400 t-grey">
                          68dB 제시
                        </span>
                      </div>
                    </div>
                  </article>
                </div>
              </section>

              <section className="shadow_wrap pd-16px">
                <span className="hearing_title a3 mb-16px">
                  착용 전후 비교 (FF 검사)
                </span>
                <div className="grid_2_wrap g-12px">
                  <article className="line_wrap blue ptb-9px plr-20px flex_row_between_center col_span_2">
                    <span className="fw-700 lh-140">평균 착용 이득</span>
                    <b className="f-24px lh-140 t-navy">+28 dB</b>
                  </article>
                  <article className="line_wrap br_d9 pd-9px aspect_1_1 col_span_2">
                    <HearingComparisonChart />
                  </article>
                  <article className="line_wrap grey pd-12px flex_col_center g-8px">
                    <p className="f-14px lh-140 t-grey">어음이해도 (전)</p>
                    <span className="fw-700 f-14px lh-140 t-grey">
                      <b className="f-28px">45</b>%
                    </span>
                  </article>
                  <article className="line_wrap green pd-12px flex_col_center g-8px">
                    <p className="f-14px lh-140 t-grey">어음이해도 (후)</p>
                    <span className="fw-700 f-14px lh-140 t-green">
                      <b className="f-28px">84</b>%
                    </span>
                  </article>
                </div>
              </section>

              <section className="shadow_wrap gradient pd-16px">
                <span className="hearing_title justify_center a4 mb-16px">
                  보청기 착용 후 개선 결과
                </span>
                <div className="grid_2_wrap g-12px">
                  <article className="line_wrap grey pd-12px flex_col_center g-8px">
                    <p className="f-14px lh-140 t-grey">착용 후 개선</p>
                    <span className="fw-700 f-14px lh-140 t-teal">
                      <b className="f-28px">+28dB</b>
                    </span>
                  </article>
                  <article className="line_wrap orange pd-12px flex_col_center g-8px">
                    <p className="f-14px lh-140 t-grey">말소리 이해 향상</p>
                    <span className="fw-700 f-14px lh-140 t-orange3">
                      <b className="f-28px">+16</b>%
                    </span>
                  </article>
                </div>
              </section>
            </div>
          </div>
        </>
      )}

      {activeTab === 'device' && (
        <>
          <section className="hc_wrap mb-12px">
            <div className="header_sec teal flex_row g-12px">
              <div className="white_op_wrap ear_icon r-ear">
                <b className="f-20px lh-140 t-white">우측 R</b>
              </div>
              <div className="flex_col g-4px">
                <b className="lh-140 t-white word_wrap">시그니아 Silk IX 7IX</b>
                <p className="lh-140 t-white">ITC · CIC 타입</p>
              </div>
            </div>
            <div className="contents_sec">
              <div className="grid_2_wrap ptb-16px br-bottom">
                <div className="flex_col_center g-4px br-right">
                  <span className="f-14px lh-140 t-grey">일반 환경</span>
                  <b className="lh-140">2026.11.20</b>
                </div>
                <div className="flex_col_center g-4px">
                  <span className="f-14px lh-140 t-grey">구매 센터</span>
                  <b className="lh-140">강남센터</b>
                </div>
              </div>

              <button className="flex_row_between_center ptb-12px plr-15px br-bottom">
                <div className="flex_row_center g-14px">
                  <img
                    alt=""
                    src={`${import.meta.env.BASE_URL}assets/icons/doc_icon3.svg`}
                    aria-hidden="true"
                  />
                  <div className="flex_col g-6px">
                    <b className="f-18px lh-140">보증 관리</b>
                    <p className="f-14px lh-140 t-grey word_wrap">
                      만료 D-502 · 2028.11.20까지
                    </p>
                  </div>
                </div>
                <div className="s_arrow" aria-hidden="true" />
              </button>

              <article className="flex_row_center g-14px ptb-12px plr-15px br-bottom">
                <img
                  alt=""
                  src={`${import.meta.env.BASE_URL}assets/icons/exchange_ico2.svg`}
                  aria-hidden="true"
                />
                <div className="flex_col g-6px">
                  <b className="f-18px lh-140">수리 / AS 이력</b>
                  <p className="f-14px lh-140 t-grey word_wrap">이력없음</p>
                </div>
              </article>

              <button className="flex_row_between_center ptb-12px plr-15px">
                <div className="flex_row_center g-14px">
                  <img
                    alt=""
                    src={`${import.meta.env.BASE_URL}assets/icons/ico_document.svg`}
                    aria-hidden="true"
                  />
                  <div className="flex_col g-6px">
                    <b className="f-18px lh-140">문서함</b>
                    <p className="f-14px lh-140 t-grey word_wrap">
                      구매계약서 · 인도완료증 · 서류 보기
                    </p>
                  </div>
                </div>
                <div className="s_arrow" aria-hidden="true" />
              </button>
            </div>
          </section>

          <section className="hc_wrap mb-12px">
            <div className="header_sec green flex_row g-12px">
              <div className="white_op_wrap ear_icon l-ear">
                <b className="f-20px lh-140 t-white">좌측 L</b>
              </div>
              <div className="flex_col g-4px">
                <b className="lh-140 t-white word_wrap">
                  포낙 Audéo Lumity L90
                </b>
                <p className="lh-140 t-white">RIE · 오픈형</p>
              </div>
            </div>
            <div className="contents_sec">
              <div className="grid_2_wrap ptb-16px br-bottom">
                <div className="flex_col_center g-4px br-right">
                  <span className="f-14px lh-140 t-grey">일반 환경</span>
                  <b className="lh-140">2026.11.20</b>
                </div>
                <div className="flex_col_center g-4px">
                  <span className="f-14px lh-140 t-grey">구매 센터</span>
                  <b className="lh-140">강남센터</b>
                </div>
              </div>

              <button className="flex_row_between_center ptb-12px plr-15px br-bottom">
                <div className="flex_row_center g-14px">
                  <img
                    alt=""
                    src={`${import.meta.env.BASE_URL}assets/icons/doc_icon3.svg`}
                    aria-hidden="true"
                  />
                  <div className="flex_col g-6px">
                    <b className="f-18px lh-140">보증 관리</b>
                    <p className="f-14px lh-140 t-grey word_wrap">
                      만료 D-502 · 2028.11.20까지
                    </p>
                  </div>
                </div>
                <div className="s_arrow" aria-hidden="true" />
              </button>

              <article className="flex_row_center g-14px ptb-12px plr-15px br-bottom">
                <img
                  alt=""
                  src={`${import.meta.env.BASE_URL}assets/icons/exchange_ico2.svg`}
                  aria-hidden="true"
                />
                <div className="flex_col g-6px">
                  <b className="f-18px lh-140">수리 / AS 이력</b>
                  <p className="f-14px lh-140 t-grey word_wrap">이력없음</p>
                </div>
              </article>

              <button className="flex_row_between_center ptb-12px plr-15px">
                <div className="flex_row_center g-14px">
                  <img
                    alt=""
                    src={`${import.meta.env.BASE_URL}assets/icons/ico_document.svg`}
                    aria-hidden="true"
                  />
                  <div className="flex_col g-6px">
                    <b className="f-18px lh-140">문서함</b>
                    <p className="f-14px lh-140 t-grey word_wrap">
                      구매계약서 · 인도완료증 · 서류 보기
                    </p>
                  </div>
                </div>
                <div className="s_arrow" aria-hidden="true" />
              </button>
            </div>
          </section>

          <section className="hc_wrap">
            <button className="header_sec lightblue flex_row_between_center g-12px">
              <div className="flex_row_center g-14px">
                <img
                  alt=""
                  src={`${import.meta.env.BASE_URL}assets/icons/s_icon4.svg`}
                  aria-hidden="true"
                />
                <div className="flex_col g-4px">
                  <b className="f-18px lh-140">급여 현황</b>
                  <p className="f-14px lh-140 word_wrap">
                    급여 신청 4단계 진행 중
                  </p>
                </div>
              </div>
              <div className="s_arrow" aria-hidden="true" />
            </button>
            <div className="contents_sec">
              <div className="grid_2_wrap ptb-16px">
                <div className="flex_col_center g-4px br-right">
                  <span className="f-14px lh-140 t-grey">수령 금액</span>
                  <b className="lh-140">1,179,000원</b>
                </div>
                <div className="flex_col_center g-4px">
                  <span className="f-14px lh-140 t-grey">재신청 가능일</span>
                  <b className="lh-140">2029.11.20</b>
                  <span className="fw-500 f-13px lh-140 t-green">D-1,326</span>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
      {activeTab === 'report' && (
        <>
          <div className="flex_col w-100 g-12px">
            <article className="radius16_wrap orange flex_row_between_center ptb-20px plr-24px">
              <div className="flex_row_center g-14px">
                <img
                  alt="트로피 아이콘"
                  src={`${import.meta.env.BASE_URL}assets/icons/ico_trophy.svg`}
                  aria-hidden="true"
                />
                <div className="flex_col g-4px">
                  <b className="f-14px lh-140 t-orange3">이번달 최고 성과</b>
                  <p className="fw-700 f-16px lh-140 t-brown">착용률 +14%</p>
                </div>
              </div>
              <img
                alt="상승 그래프 아이콘"
                src={`${import.meta.env.BASE_URL}assets/icons/ico_graphUp.svg`}
              />
            </article>

            <section className="shadow_wrap pd-16px">
              <span className="hearing_title b1 mb-16px">보청기 적응 종합</span>
              <div className="flex_center_center g-25px mb-16px">
                <CircularGaugeV2
                  percent={79}
                  label="착용률"
                  color="#00577D"
                  trackColor="#9AA3AF"
                />
                <div className="flex_col">
                  <article className="flex_col">
                    <span className="fw-500 f-13px lh-140 t-grey">만족도</span>
                    <span className="f-18px lh-140">
                      <b className="f-24px">3.8</b>/5
                    </span>
                  </article>
                  <article className="flex_col">
                    <span className="fw-500 f-13px lh-140 t-grey">이해도</span>
                    <span className="f-18px lh-140">
                      <b className="f-24px">3.5</b>/5
                    </span>
                  </article>
                  <article className="flex_col">
                    <span className="fw-500 f-13px lh-140 t-grey">
                      청취 노력
                    </span>
                    <span className="f-18px lh-140">
                      <b className="f-24px">2.9</b>/5
                    </span>
                  </article>
                </div>
              </div>
              <span className="lh-140 m-auto t-center d-block">
                총 <b>47회</b> 기록 중 <b className="point">37회</b> 착용
              </span>
            </section>

            <section className="shadow_wrap ptb-16px plr-0px">
              <div className="flex_row_between_center mb-16px plr-16px">
                <span className="hearing_title a1">청력 검사</span>
                <span className="f-14px lh-140 t-grey">2026.03.15</span>
              </div>
              <div className="grid_2_wrap g-12px mb-16px plr-16px">
                <article className="line_wrap pd-12px blue flex_col_center">
                  <span className="fw-700 lh-140 mb-6px">좌측</span>
                  <b className="f-28px lh-140 t-navy mb-4px">45</b>
                  <p className="f-14px lh-140 t-grey">dB · 중등도 난청</p>
                </article>
                <article className="line_wrap pd-12px pink flex_col_center">
                  <span className="fw-700 lh-140 mb-6px">우측</span>
                  <b className="f-28px lh-140 t-orange4 mb-4px">40</b>
                  <p className="f-14px lh-140 t-grey">dB · 경·중등도</p>
                </article>
              </div>
              <article className="flex_col_center g-12px">
                <b className="f-14px lh-140">어음 인지도 (WRS)</b>
                <div className="grid_2_wrap">
                  <div className="flex_col_center g-4px br-right">
                    <span className="f-14px lh-140 t-grey">착용 전</span>
                    <b className="f-20px lh-140">54%</b>
                  </div>
                  <div className="flex_col_center g-4px">
                    <span className="f-14px lh-140 t-grey">착용 후</span>
                    <b className="f-20px lh-140 t-green2">84%</b>
                  </div>
                </div>
              </article>
            </section>

            <section className="shadow_wrap pd-16px">
              <span className="hearing_title b2 mb-19px">환경별 만족도</span>
              <div className="flex_col w-100 g-12px">
                <MiniProgress
                  title="집"
                  count={
                    <>
                      <span className="fw-600 lh-140 f-16px">4.2/5</span>
                      <span className="minw-40px progress_count">(18회)</span>
                    </>
                  }
                  width="80%"
                  barColor="#62D896"
                />
                <MiniProgress
                  title="식당/카페"
                  count={
                    <>
                      <span className="fw-600 lh-140 f-16px">4.2/5</span>
                      <span className="minw-40px progress_count">(18회)</span>
                    </>
                  }
                  width="80%"
                  barColor="#62D896"
                />
                <MiniProgress
                  title="대화"
                  count={
                    <>
                      <span className="fw-600 lh-140 f-16px">3.9/5</span>
                      <span className="minw-40px progress_count">(8회)</span>
                    </>
                  }
                  width="80%"
                  barColor="#62D896"
                />
                <MiniProgress
                  title="TV 시청"
                  count={
                    <>
                      <span className="fw-600 lh-140 f-16px">4/5</span>
                      <span className="minw-40px progress_count">(7회)</span>
                    </>
                  }
                  width="80%"
                  barColor="#62D896"
                />
                <MiniProgress
                  title="야외"
                  count={
                    <>
                      <span className="fw-600 lh-140 f-16px">2.8/5</span>
                      <span className="minw-40px progress_count">(5회)</span>
                    </>
                  }
                  width="60%"
                  barColor="#62D896"
                />
              </div>
            </section>

            <section className="shadow_wrap pd-16px">
              <span className="hearing_title b3 mb-19px">
                활동별 말소리 이해도
              </span>
              <div className="flex_col w-100 g-12px">
                <MiniProgress
                  title="1:1 대화"
                  count={
                    <>
                      <span className="fw-600 lh-140 f-16px">4.2/5</span>
                      <span className="minw-40px progress_count">(18회)</span>
                    </>
                  }
                  width="80%"
                  barColor="#6D8DE4"
                />
                <MiniProgress
                  title="TV 시청"
                  count={
                    <>
                      <span className="fw-600 lh-140 f-16px">4.2/5</span>
                      <span className="minw-40px progress_count">(18회)</span>
                    </>
                  }
                  width="80%"
                  barColor="#6D8DE4"
                />
                <MiniProgress
                  title="전화 통화"
                  count={
                    <>
                      <span className="fw-600 lh-140 f-16px">3.9/5</span>
                      <span className="minw-40px progress_count">(8회)</span>
                    </>
                  }
                  width="80%"
                  barColor="#6D8DE4"
                />
                <MiniProgress
                  title="그룹 대화"
                  count={
                    <>
                      <span className="fw-600 lh-140 f-16px">4/5</span>
                      <span className="minw-40px progress_count">(7회)</span>
                    </>
                  }
                  width="80%"
                  barColor="#6D8DE4"
                />
                <MiniProgress
                  title="강연/종교활동"
                  count={
                    <>
                      <span className="fw-600 lh-140 f-16px">2.8/5</span>
                      <span className="minw-40px progress_count">(5회)</span>
                    </>
                  }
                  width="60%"
                  barColor="#6D8DE4"
                />
              </div>
            </section>

            <section className="shadow_wrap pd-16px">
              <span className="hearing_title b4 mb-16px">
                시간대별 착용 패턴
              </span>
              <div className="grid_4_wrap g-10px">
                <article className="bar-item">
                  <div className="bar-track">
                    <div className="bar-fill" style={{ height: '100%' }}></div>
                  </div>
                  <div className="bar-label">오전(9-12)</div>
                  <div className="bar-value">12회</div>
                </article>
                <article className="bar-item">
                  <div className="bar-track">
                    <div className="bar-fill" style={{ height: '70%' }}></div>
                  </div>
                  <div className="bar-label">점심(12-14)</div>
                  <div className="bar-value">9회</div>
                </article>
                <article className="bar-item">
                  <div className="bar-track">
                    <div className="bar-fill" style={{ height: '80%' }}></div>
                  </div>
                  <div className="bar-label">오후(14-18)</div>
                  <div className="bar-value">10회</div>
                </article>
                <article className="bar-item">
                  <div className="bar-track">
                    <div className="bar-fill" style={{ height: '50%' }}></div>
                  </div>
                  <div className="bar-label">저녁(18-22)</div>
                  <div className="bar-value">6회</div>
                </article>
              </div>
            </section>

            <section className="shadow_wrap pd-16px">
              <span className="hearing_title b5 mb-19px">불편 증상 TOP</span>
              <div className="flex_col w-100 g-12px">
                <div className="flex_row_center w-100 g-12px">
                  <img
                    alt="TOP 1"
                    src={`${import.meta.env.BASE_URL}assets/icons/circlenum-1.svg`}
                  />
                  <MiniProgress
                    title="울림/반향"
                    count="8회"
                    width="100%"
                    barColor="#E46D6D"
                  />
                </div>
                <div className="flex_row_center w-100 g-12px">
                  <img
                    alt="TOP 2"
                    src={`${import.meta.env.BASE_URL}assets/icons/circlenum-2.svg`}
                  />
                  <MiniProgress
                    title="소음 환경"
                    count="6회"
                    width="80%"
                    barColor="#E46D6D"
                  />
                </div>
                <div className="flex_row_center w-100 g-12px">
                  <img
                    alt="TOP 3"
                    src={`${import.meta.env.BASE_URL}assets/icons/circlenum-3.svg`}
                  />
                  <MiniProgress
                    title="본인 목소리"
                    count="4회"
                    width="60%"
                    barColor="#E46D6D"
                  />
                </div>
                <div className="flex_row_center w-100 g-12px">
                  <img
                    alt="TOP 4"
                    src={`${import.meta.env.BASE_URL}assets/icons/circlenum-4.svg`}
                  />
                  <MiniProgress
                    title="바람소리"
                    count="2회"
                    width="40%"
                    barColor="#E46D6D"
                  />
                </div>
              </div>
            </section>

            <section className="shadow_wrap pd-16px">
              <div className="flex_row_between_center mb-16px">
                <span className="hearing_title b6">이번 달 달성 뱃지</span>
                <div className="badge grey">4/4</div>
              </div>
              <div className="grid_2_wrap g-12px">
                <article className="badge_card red active">
                  <div className="badge_icon" aria-hidden="true" />
                  <b className="lh-140">꾸준한 기록</b>
                  <p className="f-14px lh-140 t-grey">
                    이번 달<br />
                    20회 이상 기록
                  </p>
                </article>
                <article className="badge_card green active">
                  <div className="badge_icon" aria-hidden="true" />
                  <b className="lh-140">착용 마스터</b>
                  <p className="f-14px lh-140 t-grey">
                    착용률
                    <br />
                    80% 이상
                  </p>
                </article>
                <article className="badge_card orange">
                  <div className="badge_icon" aria-hidden="true" />
                  <b className="lh-140">만족 달성</b>
                  <p className="f-14px lh-140 t-grey">
                    평균 만족도
                    <br />
                    4.0 이상
                  </p>
                </article>
                <article className="badge_card purple">
                  <div className="badge_icon" aria-hidden="true" />
                  <b className="lh-140">연속 기록왕</b>
                  <p className="f-14px lh-140 t-grey">
                    7일
                    <br />
                    연속 기록
                  </p>
                </article>
              </div>
            </section>

            <section className="line_wrap gradient_purple pd-16px">
              <div className="flex_row_center g-14px mb-12px">
                <img
                  alt=""
                  src={`${import.meta.env.BASE_URL}assets/icons/ico_summation.svg`}
                  aria-hidden="true"
                />
                <span className="fw-700 f-18px lh-140">분석 결과</span>
              </div>

              <div className="flex_col w-100 g-14px">
                <p className="lh-140 preline">
                  🎯 착용률 79%로 적응 단계에 있습니다.
                  <br />
                  하루 1시간만 더 착용하면 뇌의 소리 처리 능력이 눈에 띄게
                  향상됩니다.
                </p>
                <p className="lh-140 preline">
                  💪 청취 노력도가 2.9로 낮아졌습니다.
                  <br />
                  대화할 때 덜 힘들어지고 있다는 뜻이에요!
                  <br />
                  뇌가 소리 처리에 익숙해지고 있는 증거입니다.
                </p>
                <p className="lh-140 preline">
                  🌟 말소리 이해도가 +30% 향상!
                  <br />
                  보청기를 통한 꾸준한 청각 자극이 뇌의 언어 처리 영역을
                  활성화시킨 결과입니다.
                </p>
              </div>
            </section>
          </div>
        </>
      )}
    </>
  );
};

export default MyHearingPublish;
