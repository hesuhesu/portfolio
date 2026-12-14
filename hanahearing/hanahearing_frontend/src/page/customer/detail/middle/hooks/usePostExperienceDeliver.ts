import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postExperienceDeliverApi } from '../../../../../api/experience';
import { useModal } from '../../../../../common/hooks/useModal';

export default function usePostExperienceDeliver() {
  const { handleModal, resetModal } = useModal();
  const qc = useQueryClient();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (data: FormData) => postExperienceDeliverApi(data),
    onSuccess: (res) => {
      const data = res.data;

      if (data.code === '0000') {
        // 모달 확인 전에 여정 갱신 (closeAction만 두면 확인 클릭 전까지 stale)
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
            resetModal(1);
            resetModal(2);
            resetModal(3);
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
        contents: data?.message ?? '처리 중 오류가 발생했습니다.',
      });
    },
  });

  return { mutate, mutateAsync };
}
