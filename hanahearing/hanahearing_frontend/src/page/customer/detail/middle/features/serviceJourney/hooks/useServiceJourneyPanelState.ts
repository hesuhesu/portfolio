import { useEffect, useMemo, useState } from 'react';
import { useAtom } from 'jotai';
import type { ServiceJourneyRes } from '../../../hooks/serviceJourney/useGetServiceJourney';
import { serviceJourneySelectStepRequestAtom } from '../../../state/serviceJourneySelectStepAtom';
import {
  computeJourneyChecklistProgress,
  computeJourneyChecklistScore,
  isJourneyComplete,
} from '../view/serviceJourneyPanelView';
import {
  deriveJourneyAnchorUi,
  SALE_OR_EXPERIENCE_ANCHOR_STEP,
} from '../policy/serviceJourneyAnchorUi';
import {
  JOURNEY_STEP_META,
  TOTAL_JOURNEY_STEPS,
} from '../model/serviceJourneyStepMeta';

type UseServiceJourneyPanelStateArgs = {
  journey: ServiceJourneyRes | null | undefined;
};

// 서비스여정 패널의 파생 상태를 한곳에서 계산해 Panel은 조립에만 집중한다.
export default function useServiceJourneyPanelState({
  journey,
}: UseServiceJourneyPanelStateArgs) {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [isAccordionOpen, setIsAccordionOpen] = useState(true);
  const [selectStepRequest, setSelectStepRequest] = useAtom(
    serviceJourneySelectStepRequestAtom,
  );

  const currentStepNo = journey?.currentStepNo ?? 1;
  const journeyComplete = isJourneyComplete(journey);
  const nextStepNo = journeyComplete
    ? null
    : Math.min(currentStepNo + 1, TOTAL_JOURNEY_STEPS);
  const nextStepMeta =
    nextStepNo != null
      ? JOURNEY_STEP_META.find((meta) => meta.stepNo === nextStepNo)
      : null;

  useEffect(() => {
    if (journey?.currentStepNo != null && activeStep === null) {
      setActiveStep(journey.currentStepNo);
    }
  }, [journey?.currentStepNo, journey?.serviceJourneyId, activeStep]);

  // 재시작 성공 신호 — currentStepNo 동기화만으로는 사용자가 열어둔 10/12가 유지된다
  useEffect(() => {
    if (selectStepRequest == null) {
      return;
    }
    // 여정 고객이 아직 없으면 적용을 미룬다. 다른 고객이면 신호를 버린다
    if (journey?.customerId == null) {
      return;
    }
    if (
      selectStepRequest.customerId > 0 &&
      selectStepRequest.customerId !== journey.customerId
    ) {
      setSelectStepRequest(null);
      return;
    }
    setActiveStep(selectStepRequest.stepNo);
    setIsAccordionOpen(true);
    setSelectStepRequest(null);
  }, [selectStepRequest, journey?.customerId, setSelectStepRequest]);

  const activeApiStep = useMemo(
    () => journey?.steps?.find((step) => step.stepNo === activeStep),
    [journey?.steps, activeStep],
  );
  const activeTitle = useMemo(
    () =>
      JOURNEY_STEP_META.find((meta) => meta.stepNo === activeStep)?.title ?? '',
    [activeStep],
  );
  const checklistItems = activeApiStep?.items ?? [];
  const accordionStepProgress =
    activeStep != null && activeStep === currentStepNo && !journeyComplete;
  const accordionStepDone =
    activeStep != null && (journeyComplete || activeStep < currentStepNo);

  const { earned: scoreEarned, total: scoreTotal } =
    computeJourneyChecklistScore(journey);
  const scoreLabel = scoreTotal > 0 ? `${scoreEarned}/${scoreTotal}` : '—/—';

  const {
    showHeaderAnchorWarning,
    hideAccordionDetailForAnchor,
    checklistBlockedByAnchor,
  } = deriveJourneyAnchorUi(
    journey,
    journeyComplete,
    currentStepNo,
    activeStep,
  );

  const header = {
    journeyComplete,
    currentStepNo,
    scoreLabel,
    showHeaderAnchorWarning,
    anchorWarningText:
      currentStepNo === SALE_OR_EXPERIENCE_ANCHOR_STEP
        ? '· 체험·판매 미선택'
        : '· 체험 미선택',
  };

  const footerProgress = computeJourneyChecklistProgress(journey);
  const footer = {
    progressBarWidthPercent: footerProgress.ratio * 100,
    progressPercentText: footerProgress.percentText,
    nextStepText: journeyComplete
      ? '여정 완료'
      : currentStepNo >= TOTAL_JOURNEY_STEPS
        ? '완료'
        : `STEP ${nextStepNo}${nextStepMeta ? ` · ${nextStepMeta.title}` : ''}`,
  };

  const timeline = {
    activeStep,
    onStepClick: (stepNo: number) => {
      setActiveStep(stepNo);
      setIsAccordionOpen(true);
    },
  };

  const accordion = {
    activeStep,
    activeTitle,
    activeApiStep,
    checklistItems,
    currentStepNo,
    isAccordionOpen,
    toggleAccordion: () => setIsAccordionOpen((prev) => !prev),
    /** 완료 처리 후 다음 스텝 UI 이동(12는 호출하지 않음) */
    goToStep: (stepNo: number) => {
      if (stepNo < 1 || stepNo > TOTAL_JOURNEY_STEPS) {
        return;
      }
      setActiveStep(stepNo);
      setIsAccordionOpen(true);
    },
    accordionStepProgress,
    accordionStepDone,
    hideAccordionDetailForAnchor,
    checklistBlockedByAnchor,
  };

  return { header, footer, timeline, accordion };
}
