import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  postCustomerAudiogramApi,
  putCustomerAudiogramApi,
} from '../../../../../../api/customer/rightAudiogram';
import { Audiogram } from '../../../interface/audiogram';
import { useModal } from '../../../../../../common/hooks/useModal';

export default function usePutAudiogram() {
  const { handleModal } = useModal();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      customerId,
      audiogramId,
      data,
    }: {
      customerId: string;
      audiogramId: number;
      data: Audiogram;
    }) => putCustomerAudiogramApi(customerId, audiogramId, data),
    onSuccess: async (res, variables) => {
      await queryClient.invalidateQueries({
        queryKey: ['getAudiogramDefault'],
      });
      await queryClient.invalidateQueries({ queryKey: ['getAudiograms'] });
      const id = Number(variables.customerId);
      if (!Number.isNaN(id) && id > 0) {
        await queryClient.invalidateQueries({
          queryKey: ['serviceJourney'],
        });
      }
    },
    onError: (e) => {
      handleModal({
        isOpen: true,
        contents: e?.message || '오디오그램 저장에 실패했습니다.',
        type: 'alert',
      });
    },
  });
}
