import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  deleteInsuranceAccessoryUploadFileApi,
  InsuranceAccessoryUploadFileParamType,
} from '../../../../api/insurance/accessory';
import { useParams } from 'react-router-dom';
import { useModal } from '../../../../common/hooks/useModal';

export const useDeleteInsuranceAccessoryUploadFile = () => {
  const { id: insuranceAccessoryId } = useParams<{
    id: string;
  }>();
  const { handleModal } = useModal();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: InsuranceAccessoryUploadFileParamType) =>
      deleteInsuranceAccessoryUploadFileApi(Number(insuranceAccessoryId), data),
    onSuccess: async (res) => {
      await queryClient.invalidateQueries({
        queryKey: ['getInsuranceAccessoryDetail', insuranceAccessoryId],
      });
      handleModal({
        isOpen: true,
        title: '삭제 완료',
        contents: res?.data?.message || '파일을 삭제하였습니다.',
        type: 'confirm',
      });
    },
    onError: (res) => {
      handleModal({
        isOpen: true,
        title: '삭제 실패',
        contents: res.message || '파일삭제 중 문제가 발생하였습니다.',
        type: 'error',
      });
    },
  });
};
