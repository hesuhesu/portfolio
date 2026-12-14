import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../../common/hooks/useModal';
import { postExperienceRefundPaymentApi } from '../../../../../api/experience';
import {
  ExperienceRefundType,
  ExperienceType,
} from '../../../../experience/interface';
import { resolveExperienceId } from '../../../../experience/resolveExperienceId';

export default function useDeleteCustomerMiddleExperience() {
  const { handleModal } = useModal();
  const qc = useQueryClient();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (param: ExperienceRefundType & { callback?: () => void }) => {
      const { callback: _callback, ...rest } = param;
      const experienceId =
        typeof rest.experienceId === 'number'
          ? rest.experienceId
          : resolveExperienceId(
              rest.experienceId as ExperienceType & { experienceId?: unknown },
            );
      return postExperienceRefundPaymentApi({
        experienceId,
        refundExperienceItemDataList: rest.refundExperienceItemDataList ?? [],
      });
    },
    onSuccess: (res, variables) => {
      const data = res.data;

      if (data.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: data.message,
          closeAction: () => {
            qc.invalidateQueries({ queryKey: ['getCustomerMiddleCard'] });
            qc.invalidateQueries({ queryKey: ['getExperience'] });
            qc.invalidateQueries({ queryKey: ['getCustomerCustomerId'] });
            variables.callback?.();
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
