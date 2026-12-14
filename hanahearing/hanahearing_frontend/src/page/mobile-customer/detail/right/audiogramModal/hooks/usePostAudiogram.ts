import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postCustomerAudiogramApi } from '../../../../../../api/customer/rightAudiogram';
import { Audiogram } from '../../../interface/audiogram';
import { useModal } from '../../../../../../common/hooks/useModal';

export default function usePostAudiogram() {
  const { handleModal } = useModal();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      customerId,
      data,
    }: {
      customerId: string;
      data: Audiogram;
    }) => postCustomerAudiogramApi(customerId, data),
    onSuccess: (res, variables) => {
      queryClient.invalidateQueries({ queryKey: ['getAudiogramDefault'] });
      queryClient.invalidateQueries({ queryKey: ['getAudiograms'] });
      const id = Number(variables.customerId);
      if (!Number.isNaN(id) && id > 0) {
        queryClient.invalidateQueries({ queryKey: ['serviceJourney'] });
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
