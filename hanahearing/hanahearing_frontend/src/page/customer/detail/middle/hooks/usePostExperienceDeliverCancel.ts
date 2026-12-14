import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postExperienceDeliverCancelApi } from '../../../../../api/experience';
import { useModal } from '../../../../../common/hooks/useModal';

export default function usePostExperienceDeliverCancel() {
  const { handleModal } = useModal();
  const qc = useQueryClient();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (experienceId: number) =>
      postExperienceDeliverCancelApi(experienceId),
    onSuccess: (res) => {
      const data = res.data;

      if (data.code === '0000') {
        qc.invalidateQueries({
          queryKey: ['serviceJourney'],
          refetchType: 'active',
        });
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: data.message,
          closeAction: () => {
            qc.invalidateQueries({ queryKey: ['getCustomerMiddleCard'] });
            qc.invalidateQueries({
              queryKey: ['getCustomerCustomerId'],
            });
            qc.invalidateQueries({ queryKey: ['getExperience'] });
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
      const data = err?.data;

      console.error('error: ', err);

      handleModal({
        isOpen: true,
        type: 'alert',
        contents: data?.message ?? '처리 중 오류가 발생했습니다.',
      });
    },
  });

  return { mutate, mutateAsync };
}
