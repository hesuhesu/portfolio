import AccordionPublish from '@/publishing/common/components/accordion/AccordionPublish';
import CenterInfoBtnPublish from '@/publishing/common/components/button/CenterInfoBtnPublish';
import MyHearingChart from '@/publishing/common/components/charts/MyHearingChart';
import { useState } from 'react';

const detailItems = [
  {
    title: '👂🏻 청력 평가',
    desc: '순음·어음 검사로 청력 변화를 정기 측정하고 보청기 성능을 최적화합니다.',
  },
  {
    title: '📶 주파수 피팅',
    desc: '청력 상태와 환경에 맞춰 보청기 주파수를 360도 음향 스피커로 세밀 조정합니다.',
  },
  {
    title: '🦻🏻 착용 후 청취력 평가',
    desc: '보청기 착용 후 말소리 이해도와 소리 인식도를 분석하여 세부 조정합니다.',
  },
  {
    title: '🛠️ 망손잡이 파손 수리',
    desc: '사용 중 마모·파손된 손잡이를 빠르고 신속하게 수리합니다.',
  },
  {
    title: '🔩 ️쉘 코팅·크랙 수리',
    desc: '외부 쉘의 크랙이나 마모를 보수하고 코팅 처리로 내구성을 강화합니다.',
  },
  {
    title: '🔀 이어몰드·이어돔 교체',
    desc: '변형된 이어몰드와 마모된 RIC 이어돔을 무상 수리·교체합니다.',
  },
  {
    title: '🚪 도어락 파손 수리',
    desc: '파손된 도어락을 신속히 수리하여 보청기가 정상 작동하도록 합니다.',
  },
  {
    title: '🧹 제습·청소',
    desc: '내부 습기와 먼지를 주기적으로 제거하여 깨끗하고 선명한 소리를 유지합니다.',
  },
];

const HomePublish1 = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <section className="top_sec pt-16px pb-8px flex_row_between_center">
        <span className="user_name">
          <b>홍길동</b>님
        </span>
        <CenterInfoBtnPublish />
      </section>

      <article className="maincard earn_maincard mb-16px">
        <b className="earn_main_text">
          청취 기록
          <br />
          시작!
        </b>
        <div className="earn_info">200원 적립</div>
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
      </article>

      <button className="shadow_wrap earn_card mb-16px">
        <span className="fw-700 f-18px lh-140 t-orange3">적립금</span>
        <div className="flex_row_center g-14px">
          <b className="f-20px lh-140 t-right t-brown">2,450원</b>
          <div className="s_arrow yellow" aria-hidden="true" />
        </div>
      </button>

      <article className="shadow_wrap ptb-16px plr-20px flex_row_between_center flex_wrap g-10px mb-16px">
        <div className="flex_row_center g-14px">
          <div className="date_icon" aria-hidden="true" />
          <div className="flex_col g-6px">
            <b className="f-18px lh-140">다음 점검일</b>
            <p className="f-14px lh-140 t-grey">매장 정기 점검 일정</p>
          </div>
        </div>
        <span className="d-day red">D-14</span>
      </article>

      <div className="grid_2_wrap g-12px mb-16px home_quick_cards">
        <button className="grey_wrap flex_col justify_start g-14px h-stretch">
          <div className="flex_row_between_center">
            <span className="greybg_title">
              <img
                alt="문서 아이콘"
                src={`${import.meta.env.BASE_URL}assets/icons/ico_doc.svg`}
                aria-hidden="true"
              />
              <span className="greybg_title__text">
                문서함(<b>3</b>)
              </span>
            </span>
            <div className="s_arrow" aria-hidden="true" />
          </div>
          <p className="t-left f-14px lh-140 t-grey3 word_wrap">
            계약서 · 보증서 · 영수증
          </p>
        </button>
        <button className="grey_wrap flex_col justify_start g-7px h-stretch">
          <div className="flex_row_between_center">
            <span className="greybg_title">
              <img
                alt="전화기 아이콘"
                src={`${import.meta.env.BASE_URL}assets/icons/ico_call.svg`}
                className="mr-6px"
                aria-hidden="true"
              />
              센터전화
            </span>
            <div className="s_arrow" aria-hidden="true" />
          </div>
          <b className="f-15px lh-140 t-grey3 word_wrap t-left">
            010-9007-4503
          </b>
          <p className="t-left f-14px lh-140 t-grey3 word_wrap">
            평일 9:00 - 18:00
          </p>
        </button>
      </div>

      <div className="flex_col g-12px">
        <AccordionPublish
          header={
            <div className="flex_row_center g-8px">
              <img
                alt="보청기 아이콘"
                src={`${import.meta.env.BASE_URL}assets/icons/img_home_accord1.svg`}
                aria-hidden="true"
              />
              <b className="f-18px lh-140">보청기</b>
            </div>
          }
        >
          <div className="grid_2_wrap g-12px">
            <button className="radius16_wrap gradient col_span_2">
              <div className="flex_row_between_center">
                <div className="flex_col g-8px">
                  <b className="t-white lh-140 f-16px">첫 착용 가이드</b>
                  <p className="f-14px lh-140 t-white">천천히 시작해볼까요?</p>
                </div>
                <div className="s_arrow white" aria-hidden="true" />
              </div>
            </button>
            <button className="grey_wrap pl-22px ptb-16px pr-16px">
              <div className="flex_row_between_center">
                <span className="fw-500 f-16px t-left">관리</span>
                <div className="s_arrow" aria-hidden="true" />
              </div>
            </button>
            <button className="grey_wrap pl-22px ptb-16px pr-16px">
              <div className="flex_row_between_center">
                <span className="fw-500 f-16px t-left">보증</span>
                <span className="d-day red">D-14</span>
              </div>
            </button>
            <article className="shadow_wrap ptb-16px col_span_2 flex_row_between_center">
              <div className="flex_row_center g-14px">
                <div className="date_icon" aria-hidden="true" />
                <div className="flex_col g-6px">
                  <b className="f-18px lh-140">급여 재신청</b>
                  <p className="f-14px lh-140 t-grey word_wrap t-left">
                    2026년 2월 15일 가능
                  </p>
                </div>
              </div>
              <span className="d-day blue">D-298</span>
            </article>
            <article className="shadow_wrap ptb-16px col_span_2 flex_row_between_center">
              <div className="flex_row_center g-14px">
                <div className="guard_icon" aria-hidden="true" />
                <div className="flex_col g-6px">
                  <b className="f-18px lh-140">보증 만료 예정</b>
                  <p className="f-14px lh-140 t-grey word_wrap t-left">
                    리사운드 키 4 · 좌측
                  </p>
                </div>
              </div>
              <span className="d-day red">D-143</span>
            </article>
          </div>
        </AccordionPublish>
        <AccordionPublish
          header={
            <div className="flex_row_center g-8px">
              <img
                alt="내 케어 아이콘"
                src={`${import.meta.env.BASE_URL}assets/icons/img_home_accord2.svg`}
                aria-hidden="true"
              />
              <b className="f-18px lh-140">내 케어</b>
            </div>
          }
        >
          <div className="grid_1_wrap g-12px">
            <article className="hearing_chart_wrap">
              <div className="hearing_header">
                <div className="flex_col g-4px">
                  <b className="lh-140 t-white">내 청력 개선</b>
                  <p className="f-14px lh-140 t-white">2026년 2월 15일 가능</p>
                </div>
                <div className="op_wrap">
                  <b className="f-20px lh-140 t-white t-right">+29dB</b>
                  <span className="f-12px lh-140 t-white t-right">
                    착용 개선
                  </span>
                </div>
              </div>
              <div className="hearing_contents">
                <MyHearingChart />
                <p className="f-14px t-center lh-140 t-grey mtb-10px">
                  250 · 500 · 1k · 2k · 4k · 8k Hz
                </p>
                <div className="shadow_wrap line ptb-12px">
                  <p className="fw-700 f-14px lh-140 t-center mb-10px">
                    💬 말소리 이해 능력
                  </p>
                  <div className="flex_row justify_center g-60px">
                    <div className="flex_col_center">
                      <span className="t-teal f-14px lh-140 fw-700">
                        <b className="f-20px">68</b>%
                      </span>
                      <span className="f-14px lh-140 t-grey">일반 환경</span>
                      <span className="fw-500 f-13px lh-140 t-green">
                        +9% 개선
                      </span>
                    </div>
                    <div className="flex_col_center">
                      <span className="t-orange3 f-14px lh-140 fw-700">
                        <b className="f-20px">44</b>%
                      </span>
                      <span className="f-14px lh-140 t-grey">소음 환경</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <button className="radius16_wrap navy">
              <div className="flex_row_between_center">
                <div className="flex_col g-4px">
                  <b className="t-white lh-140 f-16px">12단계 케어 여정</b>
                  <p className="f-14px lh-140 t-c2">체계적인 청각재활</p>
                </div>
                <div className="s_arrow white" aria-hidden="true" />
              </div>
            </button>

            <button className="shadow_wrap ptb-16px flex_row_between_center">
              <div className="flex_row_center g-12px">
                <div className="hearing_icon" aria-hidden="true" />
                <div className="flex_col g-6px">
                  <b className="f-18px lh-140">월간 청력 리포트</b>
                  <p className="f-14px lh-140 t-grey word_wrap t-left">
                    적응도 · 만족도 · 청력 변화 한눈에
                  </p>
                </div>
              </div>
              <div className="s_arrow" aria-hidden="true" />
            </button>
          </div>
        </AccordionPublish>
        <AccordionPublish
          header={
            <div className="flex_row_center g-8px">
              <img
                alt="청각 재활 아이콘"
                src={`${import.meta.env.BASE_URL}assets/icons/img_home_accord3.svg`}
                aria-hidden="true"
              />
              <b className="f-18px lh-140">청각 재활</b>
            </div>
          }
        >
          <div className="grid_2_wrap g-12px">
            <button className="grey_wrap pl-22px ptb-16px pr-16px">
              <div className="flex_row_between_center">
                <span className="fw-500 f-16px t-left">듣기연습</span>
                <div className="s_arrow" aria-hidden="true" />
              </div>
            </button>
            <button className="grey_wrap pl-22px ptb-16px pr-16px">
              <div className="flex_row_between_center">
                <span className="fw-500 f-16px t-left">콘텐츠</span>
                <div className="s_arrow" aria-hidden="true" />
              </div>
            </button>
          </div>
        </AccordionPublish>
        <AccordionPublish
          header={
            <div className="flex_row_center g-8px">
              <img
                alt="더보기 아이콘"
                src={`${import.meta.env.BASE_URL}assets/icons/img_home_accord4.svg`}
                aria-hidden="true"
              />
              <b className="f-18px lh-140">더보기</b>
            </div>
          }
        >
          <div className="orange_wrap">
            <b className="f-16px lh-140 check_icon mb-8px">
              하나히어링이 끝까지 함께합니다.
            </b>
            <p className="f-14px lh-140 t-grey mb-12px">
              전국 어디서나 정기 점검, 피팅 재 조정, 8대 무상 사후관리를 전국
              어느 센터에서든 받으실 수 있습니다.
            </p>
            <div className="line_wrap">
              <div className="grid_2_wrap g-10px mb-12px">
                <article className="grey_wrap ptb-12px plr-5px flex_center_center h-stretch">
                  <span className="fw-500 f-16px lh-140 t-center word_wrap">
                    👂🏻 청력 평가
                  </span>
                </article>
                <article className="grey_wrap ptb-12px plr-5px flex_center_center h-stretch">
                  <span className="fw-500 f-16px lh-140 t-center word_wrap">
                    📶 주파수 피팅
                  </span>
                </article>
                <article className="grey_wrap ptb-12px plr-10px flex_center_center h-stretch">
                  <span className="fw-500 f-16px lh-140 t-center word_wrap">
                    🦻🏻 착용 후 청취력 평가
                  </span>
                </article>
                <article className="grey_wrap ptb-12px plr-10px flex_center_center h-stretch">
                  <span className="fw-500 f-16px lh-140 t-center word_wrap">
                    🛠️ 망손잡이 파손 수리
                  </span>
                </article>
                <article className="grey_wrap ptb-12px plr-10px flex_center_center h-stretch">
                  <span className="fw-500 f-16px lh-140 t-center word_wrap">
                    🔩 ️쉘 코팅· 크랙 수리
                  </span>
                </article>
                <article className="grey_wrap ptb-12px plr-10px flex_center_center h-stretch">
                  <span className="fw-500 f-16px lh-140 t-center word_wrap">
                    🔀 이어몰드· 이어돔 교체
                  </span>
                </article>
                <article className="grey_wrap ptb-12px plr-10px flex_center_center h-stretch">
                  <span className="fw-500 f-16px lh-140 t-center word_wrap">
                    🚪 도어락 파손 수리
                  </span>
                </article>
                <article className="grey_wrap ptb-12px plr-10px flex_center_center h-stretch">
                  <span className="fw-500 f-16px lh-140 t-center word_wrap">
                    🧹 제습·청소
                  </span>
                </article>
              </div>
              <button
                className="detail_btn"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-expanded={isOpen}
              >
                자세히보기
                <div
                  className={`detail_arrow ${isOpen ? 'is-open' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="flex_col g-9px mt-12px">
                  {detailItems.map((item, index) => (
                    <article className="detail_item" key={index}>
                      <img
                        alt={`${index + 1}번`}
                        src={`${import.meta.env.BASE_URL}assets/icons/num-${index + 1}.svg`}
                        className="h-fit"
                      />
                      <div className="flex_col g-5px">
                        <span className="fw-500 f-16px lh-140">
                          {item.title}
                        </span>
                        <p className="f-14px lh-140 t-grey">{item.desc}</p>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </AccordionPublish>
      </div>
    </>
  );
};

export default HomePublish1;
