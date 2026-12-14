import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../../common/hooks/useModal';
import { useCustomerDetailCommonData } from '../../features/CustomerDetailCommonDataProvider';
import { useParams } from 'react-router-dom';
import { putExperienceApi } from '../../../../../api/experience';

type Options = {
  /** 저장 성공 확인 모달 닫힌 뒤 — 제품 목록 변경 여부 전달 */
  onAfterSuccessNavigate?: (productListChanged: boolean) => void;
};

/**
 * FormData에는 __productListChanged를 실을 수 없다.
 * 저장 전 지문 비교 결과는 호출부가 이 객체로 함께 넘긴다.
 */
type PutExperienceParam = {
  formData: FormData;
  productListChanged?: boolean;
};

export default function usePutCustomerMiddleExperience(options?: Options) {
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
    mutationFn: (param: PutExperienceParam) => putExperienceApi(param.formData),
    onSuccess: (res, variables) => {
      const data = res.data;
      const productListChanged = !!variables.productListChanged;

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
            options?.onAfterSuccessNavigate?.(productListChanged);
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
