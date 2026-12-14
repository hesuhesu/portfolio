import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../../common/hooks/useModal';
import { postExperienceRefundPaymentApi } from '../../../../../api/experience';
import { useCustomerDetailCommonData } from '../../features/CustomerDetailCommonDataProvider';
import { useParams } from 'react-router-dom';
import {
  ExperienceRefundType,
  ExperienceType,
} from '../../../../experience/interface';
import { resolveExperienceId } from '../../../../experience/resolveExperienceId';

export default function useDeleteCustomerMiddleExperience() {
  const { handleModal } = useModal();
  const qc = useQueryClient();

  const {
    commonData,
    setCommonData,
    commonDataNavigation,
    defaultNavigateUrl,
  } = useCustomerDetailCommonData();
  const { id: customerId } = useParams();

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
        // 여정 재조정(AUTO 체크 해제 포함)이 모달 확인 여부와 무관하게 돌도록 성공 응답 시점에 무효화
        qc.invalidateQueries({ queryKey: ['serviceJourney'] });
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: data.message,
          closeAction: () => {
            qc.invalidateQueries({ queryKey: ['getCustomerMiddleCard'] });
            qc.invalidateQueries({ queryKey: ['getExperience'] });
            qc.invalidateQueries({ queryKey: ['getCustomerCustomerId'] });
            qc.invalidateQueries({ queryKey: ['serviceJourney'] });

            variables.callback && variables.callback();

            commonDataNavigation(
              defaultNavigateUrl === 'customer/management'
                ? `${defaultNavigateUrl}/${customerId}`
                : `${defaultNavigateUrl}`,
              {
                ...commonData,
                btn: commonData.btn === '5' ? '0' : commonData.btn,
              },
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
