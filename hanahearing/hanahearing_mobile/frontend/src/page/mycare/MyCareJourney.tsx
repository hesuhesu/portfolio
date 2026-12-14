import { useEffect, useMemo, useState } from 'react';
import PrivatePageChrome from '@/common/navigation/PrivatePageChrome';
import {
  getActiveCode,
  subscribeDeviceStore,
} from '@/common/utils/deviceStore';
import StepGroup from './features/StepGroup';
import {
  buildEmptyJourneySteps,
  computeJourneyProgress,
  groupStepsBySection,
  isRoadmapSectionDone,
  resolveRoadmapItemClass,
} from './careJourneyUtils';
import { useGetCareJourney } from './hooks/useGetCareJourney';
import { careJourneyDetailItems } from './myCareJourneyContent';
import {
  ROADMAP_SECTION_LABELS,
  SECTION_CSS_CLASS,
  SECTION_DESCRIPTIONS,
  SERVICE_JOURNEY_SECTION_ORDER,
} from './model/journeyStepMeta';

/** 12단계 케어 여정 — PC service-journey API 연동 */
function MyCareJourney() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCode, setActiveCode] = useState(() => getActiveCode());
  const { data: journey, isLoading, isError } = useGetCareJourney(activeCode);

  useEffect(() => subscribeDeviceStore(() => setActiveCode(getActiveCode())), []);

  const progress = useMemo(
    () => computeJourneyProgress(journey ?? null),
    [journey],
  );
  const sections = useMemo(
    () =>
      journey ? groupStepsBySection(journey) : buildEmptyJourneySteps(),
    [journey],
  );

  return (
    <>
      <PrivatePageChrome />

      <div className="flex_row_between_center mb-12px">
        <p className="fw-600 lh-140">12단계 케어 여정</p>
      </div>

      <section className="care_step_progress mb-12px">
        <div className="flex_row_between">
          <div className="flex_col g-4px">
            <span className="f-14px lh-140 t-c2">완료된 단계</span>
            <div className="flex_row_center g-14px">
              <b className="f-24px lh-140 t-white">
                {isLoading ? '—' : `${progress.completedCount}/${progress.total} 단계`}
              </b>
              <div className={`progress_status ${progress.statusClass}`.trim()}>
                {isLoading ? '—' : progress.statusLabel}
              </div>
            </div>
          </div>
          <div className="flex_col align-items-end g-4px">
            <span className="f-14px lh-140 t-c2">진행률</span>
            <span className="fw-700 lh-140 t-white">
              <b className="f-28px">{isLoading ? '—' : progress.progressPercent}</b>%
            </span>
          </div>
        </div>
      </section>

      <section className="journey_roadmap mb-15px">
        <div className="roadmap_header">🗺️ 여정 로드맵</div>
        <div className="roadmap_progress">
          <div className="grid_4_wrap mb-12px">
            {ROADMAP_SECTION_LABELS.map((label, index) => {
              const secClass = SECTION_CSS_CLASS[SERVICE_JOURNEY_SECTION_ORDER[index]];
              const done = isRoadmapSectionDone(index, journey ?? null);
              return (
                <div className="flex_col_center g-6px" key={label}>
                  <div
                    className={`roadmap_icon ${secClass}${done ? ' done' : ''}`}
                    aria-hidden="true"
                  />
                  <span className="f-14px lh-140">{label}</span>
                </div>
              );
            })}
          </div>
          <div className="grid_12_wrap g-7px">
            {Array.from({ length: 12 }, (_, index) => {
              const stepNo = index + 1;
              const itemClass = resolveRoadmapItemClass(stepNo, journey ?? null);
              return (
                <div
                  key={stepNo}
                  className={`roadmap_progress_item${itemClass ? ` ${itemClass}` : ''}`}
                />
              );
            })}
          </div>
        </div>
      </section>

      {isLoading ? (
        <p className="f-14px lh-140 t-grey">케어 여정을 불러오는 중입니다.</p>
      ) : null}

      {isError ? (
        <p className="f-14px lh-140 t-grey">
          케어 여정을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.
        </p>
      ) : null}

      {!isLoading && !isError && !journey ? (
        <p className="f-14px lh-140 t-grey mb-15px">
          아직 등록된 케어 여정이 없습니다. 센터 방문 후 여정이 시작됩니다.
        </p>
      ) : null}

      <div className="flex_col w-100 g-20px">
        {sections.map(({ sectionTitle, steps }) => (
          <section className="jstep_sec w-100" key={sectionTitle}>
            <div className="flex_row_center_wrap g-12px mb-12px">
              <div
                className={`jstep_title ${SECTION_CSS_CLASS[sectionTitle as keyof typeof SECTION_CSS_CLASS]}`}
              >
                {sectionTitle === '사전 단계'
                  ? '사전단계'
                  : sectionTitle === '상담·피팅'
                    ? '상담 · 피팅'
                    : sectionTitle}
              </div>
              <p className="f-14px lh-140 t-grey">
                {SECTION_DESCRIPTIONS[sectionTitle as keyof typeof SECTION_DESCRIPTIONS]}
              </p>
            </div>
            {sectionTitle === '사후관리' ? (
              <div className="guide_wrap orange mb-12px">
                <div className="guide_title">핵심 단계</div>
                <p className="guide_text">
                  사후관리와 정기케어는 보청기 성공의 핵심입니다. 무상으로 제공되는
                  전문 관리를 통해 최적의 청취 경험을 유지하세요.
                </p>
              </div>
            ) : null}
            <StepGroup steps={steps} />
          </section>
        ))}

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
              type="button"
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
            {isOpen ? (
              <div className="flex_col g-9px mt-12px">
                {careJourneyDetailItems.map((item, index) => (
                  <article className="detail_item" key={item.title}>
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
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}

export default MyCareJourney;
