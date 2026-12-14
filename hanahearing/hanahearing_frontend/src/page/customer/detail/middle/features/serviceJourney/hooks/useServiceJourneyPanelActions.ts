import { useModal } from '../../../../../../../common/hooks/useModal';
import type { ServiceJourneyRes } from '../../../hooks/serviceJourney/useGetServiceJourney';
import usePatchServiceJourneyChecklist from '../../../hooks/serviceJourney/usePatchServiceJourneyChecklist';
import usePatchServiceJourneyStepMemo from '../../../hooks/serviceJourney/usePatchServiceJourneyStepMemo';
import usePostServiceJourneyRestartFromStep from '../../../hooks/serviceJourney/usePostServiceJourneyRestartFromStep';
import { JOURNEY_RESTART_SELECT_STEP_NO } from '../../../state/serviceJourneySelectStepAtom';
import { isJourneyStep8NotStarted } from '../logic/isJourneyStep8NotStarted';

type UseServiceJourneyPanelActionsArgs = {
  /** 헤더 초기화 성공 후 아코디언·타임라인을 열 스텝으로 맞춘다 */
  selectStep?: (stepNo: number) => void;
};

// 패널에서 사용하는 mutation/pending/ui 액션을 한 묶음으로 제공한다.
export default function useServiceJourneyPanelActions(
  args?: UseServiceJourneyPanelActionsArgs,
) {
  const { handleModal } = useModal();
  const { mutateAsync: patchChecklist, isPending: checklistPending } =
    usePatchServiceJourneyChecklist();
  const { mutateAsync: patchStepMemo, isPending: stepMemoPending } =
    usePatchServiceJourneyStepMemo();
  const { mutateAsync: restartFromStep, isPending: restartFromStepPending } =
    usePostServiceJourneyRestartFromStep();

  /** 헤더 초기화 — 착용 미시작이면 에러, 시작됐으면 확인 후 재시작 mutation */
  const handleRestartFromStep8 = (
    journey: ServiceJourneyRes | null | undefined,
  ) => {
    if (!journey) {
      return;
    }
    if (isJourneyStep8NotStarted(journey)) {
      handleModal({
        isOpen: true,
        type: 'error',
        contents: '8단계(착용)를 아직 시작하지 않았습니다.',
      });
      return;
    }
    handleModal({
      isOpen: true,
      type: 'warning',
      contents:
        '8단계(착용)부터 다시 시작 하시겠습니까?\n초기화 이후에는 되돌릴 수 없습니다.',
      callback: () =>
        restartFromStep({ fromStepNo: JOURNEY_RESTART_SELECT_STEP_NO }).then(
          (res) => {
            // 훅 onSuccess 신호와 별도로, 헤더 초기화 성공 직후 로컬 선택을 8로 고정한다
            if (res?.data?.code === '0000') {
              args?.selectStep?.(JOURNEY_RESTART_SELECT_STEP_NO);
            }
          },
        ),
    });
  };

  return {
    handleModal,
    patchChecklist,
    patchStepMemo,
    checklistPending,
    stepMemoPending,
    handleRestartFromStep8,
    restartFromStepPending,
  };
}
