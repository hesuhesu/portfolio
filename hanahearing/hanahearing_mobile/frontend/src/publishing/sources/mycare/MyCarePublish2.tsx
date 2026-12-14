import CenterInfoBtnPublish from '@/publishing/common/components/button/CenterInfoBtnPublish';
import LocalNavPublish from '@/publishing/common/components/navigation/LocalNavPublish';
import StepGroup from './components/StepGroup';
import { useState } from 'react';

type StepStatus = 'pending' | 'active' | 'done';

interface Step {
  id: number;
  stepLabel: string; // "STEP 1"
  date: string;
  status: StepStatus;
  title: string;
  subtitle: string;
  detail?: string;
  icon: React.ReactNode;
}

const sec1Steps: Step[] = [
  {
    id: 1,
    stepLabel: 'STEP 1',
    date: '2026.08.10',
    status: 'done',
    title: '예약 · 내원',
    subtitle: '전화상담 · 예약 · 첫 방문',
    detail: '예약 내원 상세내용',
    icon: (
      <img alt="" src={`${import.meta.env.BASE_URL}assets/icons/step1.svg`} />
    ),
  },
  {
    id: 2,
    stepLabel: 'STEP 2',
    date: '2026.08.10',
    status: 'done',
    title: '설문지',
    subtitle: '사전 설문 · K-APHAB 기초 평가',
    detail:
      '일상 청취 환경, 듣기 어려움 정도, 기대 효과를 K-APHAB 설문으로 기록했습니다. 추후 결과 비교의 기준선이 됩니다.',
    icon: (
      <img alt="" src={`${import.meta.env.BASE_URL}assets/icons/step2.svg`} />
    ),
  },
];
const sec2Steps: Step[] = [
  {
    id: 3,
    stepLabel: 'STEP 3',
    date: '2026.08.10',
    status: 'done',
    title: '순음검사',
    subtitle: '청력 정밀 측정',
    detail: '순음검사 상세내용',
    icon: (
      <img alt="" src={`${import.meta.env.BASE_URL}assets/icons/step3.svg`} />
    ),
  },
  {
    id: 4,
    stepLabel: 'STEP 4',
    date: '2026.08.10',
    status: 'done',
    title: '어음 및 특수검사',
    subtitle: '말소리 이해도 평가',
    detail: '어음 및 특수검사 상세내용',
    icon: (
      <img alt="" src={`${import.meta.env.BASE_URL}assets/icons/step4.svg`} />
    ),
  },
];
const sec3Steps: Step[] = [
  {
    id: 5,
    stepLabel: 'STEP 5',
    date: '2026.08.10',
    status: 'done',
    title: '정밀상담',
    subtitle: '검사 결과 안내 · 케어 서비스 설명',
    detail: '정밀상담 상세내용',
    icon: (
      <img alt="" src={`${import.meta.env.BASE_URL}assets/icons/step5.svg`} />
    ),
  },
  {
    id: 6,
    stepLabel: 'STEP 6',
    date: '2026.08.10',
    status: 'done',
    title: '브랜드 체험',
    subtitle: '가상음향 체험 · 브랜드 비교 청음',
    detail: '브랜드 체험 상세내용',
    icon: (
      <img alt="" src={`${import.meta.env.BASE_URL}assets/icons/step6.svg`} />
    ),
  },
  {
    id: 7,
    stepLabel: 'STEP 7',
    date: '2026.08.10',
    status: 'done',
    title: '구매',
    subtitle: '제품 선택 · 결제 · 계약서 수령',
    detail: '구매 상세내용',
    icon: (
      <img alt="" src={`${import.meta.env.BASE_URL}assets/icons/step7.svg`} />
    ),
  },
];
const sec4Steps: Step[] = [
  {
    id: 8,
    stepLabel: 'STEP 8',
    date: '2026.08.10',
    status: 'done',
    title: '착용',
    subtitle: '첫 착용 · 사용법 교육 · 앱 연동',
    detail: '착용 상세내용',
    icon: (
      <img alt="" src={`${import.meta.env.BASE_URL}assets/icons/step8.svg`} />
    ),
  },
  {
    id: 9,
    stepLabel: 'STEP 9',
    date: '2026.08.10',
    status: 'active',
    title: '기록 바탕 상담',
    subtitle: '착용 후 약 1개월 · 맞춤 조절',
    detail: '기록 바탕 상담 상세내용',
    icon: (
      <img alt="" src={`${import.meta.env.BASE_URL}assets/icons/step9.svg`} />
    ),
  },
  {
    id: 10,
    stepLabel: 'STEP 10',
    date: '2026.08.10',
    status: 'pending',
    title: '착용 후 검사',
    subtitle: '착용 후 약 2개월 · 효과 확인',
    detail: '착용 후 검사 상세내용',
    icon: (
      <img alt="" src={`${import.meta.env.BASE_URL}assets/icons/step10.svg`} />
    ),
  },
  {
    id: 11,
    stepLabel: 'STEP 11',
    date: '2026.08.10',
    status: 'pending',
    title: '착용 후 검사',
    subtitle: '착용 후 약 3개월 · 정밀 검증',
    detail: '착용 후 검사 상세내용',
    icon: (
      <img alt="" src={`${import.meta.env.BASE_URL}assets/icons/step11.svg`} />
    ),
  },
  {
    id: 12,
    stepLabel: 'STEP 12',
    date: '2026.08.10',
    status: 'pending',
    title: '👑 정기관리',
    subtitle: '6개월마다 · 지속 관리',
    detail: '👑 정기관리 상세내용',
    icon: (
      <img alt="" src={`${import.meta.env.BASE_URL}assets/icons/step12.svg`} />
    ),
  },
];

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

const MyCarePublish2 = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <section className="top_sec ptb-16px flex_row_between_center">
        <a className="prev_nav">나가기</a>
        <CenterInfoBtnPublish />
      </section>

      <LocalNavPublish
        menu1="홈"
        menu2="내 케어"
        menu3="12단계 케어 여정"
        className="mb-16px"
      />

      <p className="fw-600 lh-140 mb-12px d-block">12단계 케어 여정</p>

      <section className="care_step_progress mb-12px">
        <div className="flex_row_between">
          <div className="flex_col g-4px">
            <span className="f-14px lh-140 t-c2">완료된 단계</span>
            <div className="flex_row_center g-14px">
              <b className="f-24px lh-140 t-white">8/12 단계</b>
              {/* 진행전 - 진행중 active 진행완료 done 상태 className 추가*/}
              <div className="progress_status ">진행전</div>
            </div>
          </div>
          <div className="flex_col align-items-end g-4px">
            <span className="f-14px lh-140 t-c2">진행률</span>
            <span className="fw-700 lh-140 t-white">
              <b className="f-28px">67</b>%
            </span>
          </div>
        </div>
      </section>

      <section className="journey_roadmap mb-15px">
        <div className="roadmap_header">🗺️ 여정 로드맵</div>
        <div className="roadmap_progress">
          <div className="grid_4_wrap mb-12px">
            <div className="flex_col_center g-6px">
              {/* 각 영역 전체 완료될 경우 roadmap_icon에 done className 추가 */}
              <div className="roadmap_icon sec1 done" aria-hidden="true" />
              <span className="f-14px lh-140">사전단계</span>
            </div>
            <div className="flex_col_center g-6px">
              <div className="roadmap_icon sec2" aria-hidden="true" />
              <span className="f-14px lh-140">검사</span>
            </div>
            <div className="flex_col_center g-6px">
              <div className="roadmap_icon sec3" aria-hidden="true" />
              <span className="f-14px lh-140">구매 · 착용</span>
            </div>
            <div className="flex_col_center g-6px">
              <div className="roadmap_icon sec4" aria-hidden="true" />
              <span className="f-14px lh-140">사후관리</span>
            </div>
          </div>
          <div className="grid_12_wrap g-7px">
            <div className="roadmap_progress_item done" />
            <div className="roadmap_progress_item done" />
            <div className="roadmap_progress_item active" />
            <div className="roadmap_progress_item" />
            <div className="roadmap_progress_item" />
            <div className="roadmap_progress_item" />
            <div className="roadmap_progress_item" />
            <div className="roadmap_progress_item" />
            <div className="roadmap_progress_item" />
            <div className="roadmap_progress_item" />
            <div className="roadmap_progress_item" />
            <div className="roadmap_progress_item" />
          </div>
        </div>
      </section>

      <div className="flex_col w-100 g-20px">
        <section className="jstep_sec w-100">
          <div className="flex_row_center_wrap g-12px mb-12px">
            <div className="jstep_title sec1">사전단계</div>
            <p className="f-14px lh-140 t-grey">정밀 평가부터 체험 피팅까지</p>
          </div>
          <StepGroup steps={sec1Steps} />
        </section>
        <section className="jstep_sec w-100">
          <div className="flex_row_center_wrap g-12px mb-12px">
            <div className="jstep_title sec2">검사</div>
            <p className="f-14px lh-140 t-grey">정확한 청력 진단을 위한 검사</p>
          </div>
          <StepGroup steps={sec2Steps} />
        </section>
        <section className="jstep_sec w-100">
          <div className="flex_row_center_wrap g-12px mb-12px">
            <div className="jstep_title sec3">상담 · 피팅</div>
            <p className="f-14px lh-140 t-grey">맞춤 피팅과 첫 적응</p>
          </div>
          <StepGroup steps={sec3Steps} />
        </section>
        <section className="jstep_sec w-100">
          <div className="flex_row_center_wrap g-12px mb-12px">
            <div className="jstep_title sec4">사후관리</div>
            <p className="f-14px lh-140 t-grey">평생 함께하는 청각 파트너</p>
          </div>
          <div className="guide_wrap orange mb-12px">
            <div className="guide_title">핵심 단계</div>
            <p className="guide_text">
              사후관리와 정기케어는 보청기 성공의 핵심입니다. 무상으로 제공되는
              전문 관리를 통해 최적의 청취 경험을 유지하세요.
            </p>
          </div>
          <StepGroup steps={sec4Steps} />
        </section>

        <div className="orange_wrap pd-12px">
          <b className="f-16px lh-140 check_icon mb-8px">
            하나히어링이 끝까지 함께합니다.
          </b>
          <p className="f-14px lh-140 t-grey mb-12px">
            전국 어디서나 정기 점검, 피팅 재 조정, 8대 무상 사후관리를 전국 어느
            센터에서든 받으실 수 있습니다.
          </p>
          <div className="line_wrap">
            <div className="grid_2_wrap g-10px mb-12px">
              <article className="grey_wrap ptb-12px plr-15px flex_center_center h-stretch">
                <span className="fw-500 f-16px lh-140 t-center word_wrap">
                  👂🏻 청력 평가
                </span>
              </article>
              <article className="grey_wrap ptb-12px plr-15px flex_center_center h-stretch">
                <span className="fw-500 f-16px lh-140 t-center word_wrap">
                  📶 주파수 피팅
                </span>
              </article>
              <article className="grey_wrap ptb-12px plr-18px flex_center_center h-stretch">
                <span className="fw-500 f-16px lh-140 t-center word_wrap">
                  🦻🏻 착용 후 청취력 평가
                </span>
              </article>
              <article className="grey_wrap ptb-12px plr-18px flex_center_center h-stretch">
                <span className="fw-500 f-16px lh-140 t-center word_wrap">
                  🛠️ 망손잡이 파손 수리
                </span>
              </article>
              <article className="grey_wrap ptb-12px plr-18px flex_center_center h-stretch">
                <span className="fw-500 f-16px lh-140 t-center word_wrap">
                  🔩 ️쉘 코팅· 크랙 수리
                </span>
              </article>
              <article className="grey_wrap ptb-12px plr-18px flex_center_center h-stretch">
                <span className="fw-500 f-16px lh-140 t-center word_wrap">
                  🔀 이어몰드· 이어돔 교체
                </span>
              </article>
              <article className="grey_wrap ptb-12px plr-18px flex_center_center h-stretch">
                <span className="fw-500 f-16px lh-140 t-center word_wrap">
                  🚪 도어락 파손 수리
                </span>
              </article>
              <article className="grey_wrap ptb-12px plr-18px flex_center_center h-stretch">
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
                      <span className="fw-500 f-16px lh-140">{item.title}</span>
                      <p className="f-14px lh-140 t-grey">{item.desc}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default MyCarePublish2;
