import {
  formatStepDateLabel,
  getStepStateClass,
} from './view/serviceJourneyPanelView';
import {
  JOURNEY_STEP_META,
  SERVICE_JOURNEY_SECTION_ORDER,
} from './model/serviceJourneyStepMeta';
import type { ServiceJourneyRes } from '../../hooks/serviceJourney/useGetServiceJourney';

type ServiceJourneyTimelineProps = {
  journey: ServiceJourneyRes | null | undefined;
  activeStep: number | null;
  onStepClick: (stepNo: number) => void;
};

// 12스텝 타임라인 그리드 — 클릭 시 아코디언 스텝 동기화
export default function ServiceJourneyTimeline({
  journey,
  activeStep,
  onStepClick,
}: ServiceJourneyTimelineProps) {
  return (
    <>
      {SERVICE_JOURNEY_SECTION_ORDER.map((sectionName, idx) => (
        <div className={`step_sec sec${idx + 1}`} key={sectionName}>
          <span className="step_sec_title">{sectionName}</span>
          {JOURNEY_STEP_META.filter(
            (step) => step.sectionTitle === sectionName,
          ).map((step) => {
            const stateClass = getStepStateClass(step.stepNo, journey);
            const dateLabel = formatStepDateLabel(step.stepNo, journey);
            const selectedClass =
              activeStep === step.stepNo ? 'step-selected' : '';
            return (
              <article
                key={step.stepNo}
                className={`main_step ${stateClass} ${selectedClass}`.trim()}
                onClick={() => onStepClick(step.stepNo)}
              >
                <div className="step_icon">
                  <img
                    src={`${process.env.PUBLIC_URL}/assets/icons/step${step.stepNo}.svg`}
                    alt=""
                  />
                </div>
                <span className="step_text">STEP {step.stepNo}</span>
                <span className="step_title">{step.title}</span>
                <span
                  className={`step_date ${dateLabel === 'D-2' ? 't-red' : ''}`.trim()}
                >
                  {dateLabel}
                </span>
              </article>
            );
          })}
        </div>
      ))}
    </>
  );
}
