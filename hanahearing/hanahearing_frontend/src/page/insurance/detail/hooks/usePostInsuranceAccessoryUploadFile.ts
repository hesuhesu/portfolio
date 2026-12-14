import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  InsuranceAccessoryUploadFileParamType,
  postInsuranceAccessoryUploadFileApi,
} from '../../../../api/insurance/accessory';
import { useParams } from 'react-router-dom';
import { useModal } from '../../../../common/hooks/useModal';

export const usePostInsuranceAccessoryUploadFile = () => {
  const { id: insuranceAccessoryId } = useParams<{
    id: string;
  }>();
  const { handleModal } = useModal();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: InsuranceAccessoryUploadFileParamType) =>
      postInsuranceAccessoryUploadFileApi(Number(insuranceAccessoryId), data),
    onSuccess: (res) => {
      queryClient.invalidateQueries({
        queryKey: ['getInsuranceAccessoryDetail', insuranceAccessoryId],
      });
      handleModal({
        isOpen: true,
        title: '업로드 완료',
        contents: res?.data?.message || '파일을 업로드하였습니다.',
        type: 'confirm',
      });
    },
    onError: (res) => {
      handleModal({
        isOpen: true,
        title: '업로드 실패',
        contents: res.message || '업로드 중 문제가 발생하였습니다.',
        type: 'error',
      });
    },
  });
};
