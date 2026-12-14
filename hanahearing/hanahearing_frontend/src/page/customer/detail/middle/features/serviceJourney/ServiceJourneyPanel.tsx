import { useRef } from 'react';
import useGetServiceJourney from '../../hooks/serviceJourney/useGetServiceJourney';
import useConsultationAiJourneyPollCleanup from '../../hooks/serviceJourney/useConsultationAiJourneyPollCleanup';
import { useJourneyProgressBar } from './hooks/useJourneyProgressBar';
import useServiceJourneyPanelState from './hooks/useServiceJourneyPanelState';
import useServiceJourneyPanelActions from './hooks/useServiceJourneyPanelActions';
import ServiceJourneyStepAccordion from './ServiceJourneyStepAccordion';
import ServiceJourneyTimeline from './ServiceJourneyTimeline';
import './service-journey-header-reset.css';

// 고객 상세의 서비스 여정 UI — 데이터는 useGetServiceJourney·PATCH 훅, 표시 규칙은 serviceJourneyPanelView·앵커는 serviceJourneyAnchorUi
export default function ServiceJourneyPanel() {
  // 상담 저장 후 AI 폴링은 이 패널(고객 상세)이 살아 있는 동안만 유지한다
  useConsultationAiJourneyPollCleanup();
  const stepsRef = useRef<HTMLDivElement | null>(null);
  const { data, isLoading } = useGetServiceJourney();
  const journey = data?.journey;
  const { header, footer, timeline, accordion } = useServiceJourneyPanelState({
    journey,
  });
  const actions = useServiceJourneyPanelActions({
    selectStep: accordion.goToStep,
  });

  const { progressWidth, hasProgressStep } = useJourneyProgressBar(
    stepsRef,
    journey?.serviceJourneyId,
    header.currentStepNo,
    isLoading,
    header.journeyComplete,
  );

  if (isLoading && !journey) {
    return (
      <section className="service_journey mb-20px">
        <div className="journey_header">
          <div className="left">
            <p>🗺️ Patient Journey — 하나히어링 서비스 여정</p>
          </div>
        </div>
        <div className="journey_footer">
          <div className="left">
            <span className="color-555">여정 불러오는 중…</span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="service_journey">
        <div className="journey_header">
          <div className="left">
            <p>🗺️ Patient Journey — 하나히어링 서비스 여정</p>
          </div>
          <div className="right">
            {journey ? (
              <button
                type="button"
                className="sj-header-reset-btn"
                aria-label="8단계부터 초기화"
                title="8단계부터 초기화"
                disabled={actions.restartFromStepPending}
                onClick={() => actions.handleRestartFromStep8(journey)}
              >
                {/* 아이콘만 노출. 문구는 aria-label/title로 전달 */}
                <span className="sj-header-reset-btn__icon" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M10.2 6A4.2 4.2 0 1 1 6 1.8"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M6 .9l1.7 1.7L6 4.3"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
            ) : null}
            <article className="step">
              <div
                className={`step_dot ${header.journeyComplete ? 'done' : 'progress'}`}
              ></div>
              {header.journeyComplete ? (
                <>여정 완료</>
              ) : (
                <>STEP {header.currentStepNo} 진행중</>
              )}
            </article>
            <span className="header_perc">
              {header.scoreLabel}
              {header.showHeaderAnchorWarning ? (
                <span className="ms-8px t-red important-12px d-inline-block">
                  {header.anchorWarningText}
                </span>
              ) : null}
            </span>
          </div>
        </div>

        <div className="journey_main" ref={stepsRef}>
          <ServiceJourneyTimeline
            journey={journey}
            activeStep={timeline.activeStep}
            onStepClick={timeline.onStepClick}
          />

          <div className="main_progress_bar">
            <div
              className={`bar ${hasProgressStep ? 'has-progress' : 'no-progress'}`}
              style={{ width: `${progressWidth}%` }}
            ></div>
          </div>
        </div>

        <div className="journey_footer">
          <div className="left">
            <span>전체 진행</span>
            <div className="footer_progress_bar">
              <div
                className="progress_bar"
                style={{
                  width: `${footer.progressBarWidthPercent}%`,
                }}
              ></div>
            </div>
            <div className="percent">
              <span
                className={`point ${header.journeyComplete ? 'step-done' : 'step-progress'}`}
              >
                {footer.progressPercentText}
              </span>
              %
            </div>
          </div>
          <div className="right">
            <p>
              다음 스텝 :{' '}
              <span className="action-text">{footer.nextStepText}</span>
            </p>
          </div>
        </div>
      </section>

      {accordion.activeStep != null && (
        <ServiceJourneyStepAccordion
          viewModel={{
            activeStep: accordion.activeStep,
            activeTitle: accordion.activeTitle,
            activeApiStep: accordion.activeApiStep,
            checklistItems: accordion.checklistItems,
            journey,
            journeyComplete: header.journeyComplete,
            currentStepNo: accordion.currentStepNo,
            hideAccordionDetailForAnchor:
              accordion.hideAccordionDetailForAnchor,
            checklistBlockedByAnchor: accordion.checklistBlockedByAnchor,
          }}
          uiState={{
            isAccordionOpen: accordion.isAccordionOpen,
            accordionStepProgress: accordion.accordionStepProgress,
            accordionStepDone: accordion.accordionStepDone,
            checklistPending: actions.checklistPending,
            stepMemoPending: actions.stepMemoPending,
          }}
          actions={{
            toggleAccordion: accordion.toggleAccordion,
            goToStep: accordion.goToStep,
            handleModal: actions.handleModal,
            patchChecklist: actions.patchChecklist,
            patchStepMemo: actions.patchStepMemo,
          }}
        />
      )}
    </>
  );
}
