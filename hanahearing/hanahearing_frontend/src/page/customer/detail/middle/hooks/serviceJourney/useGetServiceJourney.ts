import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import {
  getCustomerServiceJourneyApi,
  postCustomerServiceJourneyReconcileApi,
} from '../../../../../../api/customer/serviceJourney';

export interface ServiceJourneyFocusRes {
  experienceId: number | null;
  saleId: number | null;
}

export interface ServiceJourneyItemRes {
  journeyStepItemId: number;
  journeyStepId: number;
  templateItemId: number;
  itemLabel: string;
  requiredYn: boolean;
  allowManualYn?: boolean;
  points: number;
  ruleType?: string;
  isChecked: boolean;
  checkedBy: string | null;
  checkedAt: string | null;
  /** 최신 AI 판정이 실패일 때만 미체크 사유. 최신이 성공이면 버튼 미표시. 체크 후 해제해도 다시 보여야 한다 */
  latestAiFailReason?: string | null;
  /** 최신 AI 판정이 실패일 때의 판정 시각(ISO). 툴팁 상단 표시 */
  latestAiFailJudgedAt?: string | null;
}

/** 스텝 첨부 메타(GET journey.steps[].attachments) */
export interface ServiceJourneyAttachmentRes {
  attachmentId: number;
  journeyStepId: number;
  templateItemId: number;
  fileKey: string;
  fileUrl: string | null;
  originalFilename: string | null;
  fileSize: number | null;
}

/** 스텝 수정 모드 — BE ServiceJourneyStepEditPolicy.EditMode */
export type ServiceJourneyStepEditMode =
  | 'CURRENT'
  | 'WITHIN_WINDOW'
  | 'HQ_UNLOCKED'
  | 'LOCKED_NEED_ROLLBACK'
  | 'LOCKED';

export interface ServiceJourneyStepRes {
  journeyStepId: number;
  stepNo: number;
  contextType: 'COMMON' | 'SALE' | 'EXPERIENCE';
  contextId: number | null;
  scheduledDate: string | null;
  stepMemo: string | null;
  forceCompleteReason?: string | null;
  /** 스텝 진입 시각(백엔드 startedAt, 구버전 응답 생략 가능) */
  startedAt?: string | null;
  completedAt: string | null;
  /** 본부 롤백 언락 시각 */
  hqEditUnlockedAt?: string | null;
  /** CURRENT | WITHIN_WINDOW | HQ_UNLOCKED | LOCKED_NEED_ROLLBACK | LOCKED */
  editMode?: ServiceJourneyStepEditMode | string | null;
  editWindowExpiresAt?: string | null;
  rollbackRequestPending?: boolean | null;
  items?: ServiceJourneyItemRes[];
  attachments?: ServiceJourneyAttachmentRes[];
}

export interface ServiceJourneyRes {
  serviceJourneyId: number;
  customerId: number;
  saleId: number | null;
  experienceId: number | null;
  /** 스텝7 상세보기 — 기본 선택 판매(대표설정 무관) */
  docsPreviewSaleId?: number | null;
  /** 스텝7 상세보기 — 고객 소유 판매 목록(셀렉트) */
  docsPreviewSales?: Array<{
    saleId: number;
    saleDate?: string | null;
    saleStatus?: string | null;
  }> | null;
  currentStepNo: number;
  completedAt: string | null;
  steps: ServiceJourneyStepRes[];
}

export interface ServiceJourneyGetRes {
  focus: ServiceJourneyFocusRes | null;
  journey: ServiceJourneyRes | null;
}

export default function useGetServiceJourney() {
  const { id: customerId } = useParams();
  const idNumber = Number(customerId ?? 0);

  return useQuery({
    queryKey: ['serviceJourney', idNumber],
    queryFn: async () => {
      // 최초·명시 refetch 시에만 reconcile(AUTO). PATCH 후 setQueryData 경로와 분리.
      if (idNumber > 0) {
        try {
          await postCustomerServiceJourneyReconcileApi(idNumber);
        } catch {
          /* reconcile 실패 시에도 GET은 진행 */
        }
      }
      return getCustomerServiceJourneyApi(idNumber);
    },
    select: (res) => res.data.result as ServiceJourneyGetRes,
    enabled: idNumber > 0,
    // 포커스마다 reconcile 되면 수동 체크 해제가 되돌아가는 체감이 큼
    refetchOnWindowFocus: false,
  });
}
