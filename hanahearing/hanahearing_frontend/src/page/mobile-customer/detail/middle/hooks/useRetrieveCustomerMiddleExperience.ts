import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../../common/hooks/useModal';
import { postExperienceRetrieveApi } from '../../../../../api/experience';

export default function useRetrieveCustomerMiddleExperience() {
  const { handleModal } = useModal();
  const qc = useQueryClient();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (param: number) => postExperienceRetrieveApi(param),
    onSuccess: (res) => {
      const data = res.data;

      if (data.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: data.message,
          closeAction: () => {
            qc.invalidateQueries({ queryKey: ['getCustomerMiddleCard'] });
            qc.invalidateQueries({ queryKey: ['getExperience'] });
            qc.invalidateQueries({ queryKey: ['getCustomerCustomerId'] });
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
    onError: (error) => {
      console.error('Error:', error);

      handleModal({
        isOpen: true,
        type: 'alert',
        contents: (error as any).data.message,
      });
    },
  });

  return { mutate, mutateAsync };
}
