import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import {
  putCustomerServiceJourneyFocusApi,
  ServiceJourneyFocusPayload,
} from '../../../../../../api/customer/serviceJourney';

export default function usePutServiceJourneyFocus() {
  const qc = useQueryClient();
  const { id: customerId } = useParams();
  const idNumber = Number(customerId ?? 0);

  return useMutation({
    mutationFn: (payload: ServiceJourneyFocusPayload | null) =>
      putCustomerServiceJourneyFocusApi(idNumber, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['serviceJourney'] });
    },
  });
}
