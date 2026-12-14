import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../../common/hooks/useModal';
import { useParams } from 'react-router-dom';
import { useCustomerDetailCommonData } from '../../features/CustomerDetailCommonDataProvider';
import { ExperienceType } from '../../../../experience/interface';
import { postExperienceApi } from '../../../../../api/experience';

export default function usePostCustomerMiddleExperience() {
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
    mutationFn: (data: FormData) => postExperienceApi(data),
    onSuccess: (res) => {
      const data = res.data;

      if (data.code === '0000') {
        // 여정 재조정(AUTO 체크)이 모달 확인 여부와 무관하게 돌도록 성공 응답 시점에 무효화
        qc.invalidateQueries({ queryKey: ['serviceJourney'] });
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: data.message,
          closeAction: () => {
            qc.invalidateQueries({ queryKey: ['getCustomerMiddleCard'] });
            qc.invalidateQueries({ queryKey: ['getExperience'] });
            qc.invalidateQueries({ queryKey: ['getCustomerCustomerId'] });
            qc.invalidateQueries({ queryKey: ['serviceJourney'] });
            commonDataNavigation(
              defaultNavigateUrl === 'trial'
                ? `${defaultNavigateUrl}`
                : `${defaultNavigateUrl}/${customerId}`,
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
