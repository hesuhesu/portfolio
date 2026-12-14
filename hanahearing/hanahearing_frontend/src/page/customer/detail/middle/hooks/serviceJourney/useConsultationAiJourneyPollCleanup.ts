import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { stopConsultationAiJourneyPoll } from '../../utils/consultationAiJourneyPoll';

/**
 * 고객 상세(여정 패널)에 머무는 동안만 상담 AI 폴링을 유지한다.
 * 언마운트·다른 고객으로 이동하면 이전 타이머를 모두 해제한다.
 */
export default function useConsultationAiJourneyPollCleanup() {
  const { id: customerId } = useParams();
  const numericCustomerId = Number(customerId ?? 0);

  useEffect(() => {
    return () => {
      stopConsultationAiJourneyPoll();
    };
  }, [numericCustomerId]);
}
