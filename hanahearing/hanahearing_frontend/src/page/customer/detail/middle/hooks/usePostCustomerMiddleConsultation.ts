import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postCustomerMiddleConsultationApi } from '../../../../../api/customer/middleConsultation';
import { useModal } from '../../../../../common/hooks/useModal';
import { CustomerMiddleConsultationType } from '../interface';
import { useCustomerDetailCommonData } from '../../features/CustomerDetailCommonDataProvider';
import { useParams } from 'react-router-dom';
import { clearConsultationRecordingDraft } from '../utils/consultationRecordingDraft';
import { consultationStreamingRecordingEngine } from '../utils/consultationStreamingRecordingEngine';
import {
  hasEvaluableConsultationContent,
  startConsultationAiJourneyPoll,
} from '../utils/consultationAiJourneyPoll';

export default function usePostCustomerMiddleConsultation() {
  const { handleModal } = useModal();
  const qc = useQueryClient();
  const { id: customerId } = useParams();

  const {
    commonData,
    setCommonData,
    commonDataNavigation,
    defaultNavigateUrl,
  } = useCustomerDetailCommonData();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (param: CustomerMiddleConsultationType) =>
      postCustomerMiddleConsultationApi(param),
    onSuccess: (res, variables) => {
      const data = res.data;

      if (data.code === '0000') {
        if (customerId) {
          clearConsultationRecordingDraft(customerId, { clearFormUi: false });
          if (!consultationStreamingRecordingEngine.isRunning()) {
            consultationStreamingRecordingEngine.resetTranscriptState();
          }
        }
        // 원문이 있을 때만 LLM이 돌므로, 그때만 여정 GET 폴링을 시작한다
        if (hasEvaluableConsultationContent(variables)) {
          startConsultationAiJourneyPoll({
            customerId: Number(customerId),
            queryClient: qc,
          });
        }
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: data.message,
          closeAction: () => {
            qc.invalidateQueries({ queryKey: ['getCustomerMiddleCard'] });
            // 상담(CARP 필드 포함) 저장 후 여정 재조회로 reconcile 반영
            qc.invalidateQueries({
              queryKey: ['serviceJourney'],
              refetchType: 'active',
            });

            commonDataNavigation(
              `${defaultNavigateUrl}/${customerId}`,
              { ...commonData, btn: '0' },
              false,
            );
          },
        });
      } else {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: data.message,
        });
      }
    },
    onError: (err: any) => {
      const data = err.data;

      console.error('error: ', err);
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: data.message,
      });
    },
  });

  return { mutate, mutateAsync };
}
