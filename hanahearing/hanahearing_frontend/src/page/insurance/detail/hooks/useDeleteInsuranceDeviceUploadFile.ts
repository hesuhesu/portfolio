import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { useModal } from '../../../../common/hooks/useModal';
import {
  deleteInsuranceDeviceUploadFileApi,
  InsuranceDeviceUploadFileParamType,
} from '../../../../api/insurance/device';

export const useDeleteInsuranceDeviceUploadFile = () => {
  const { id: insuranceDocumentId } = useParams<{
    id: string;
  }>();
  const { handleModal } = useModal();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: InsuranceDeviceUploadFileParamType) =>
      deleteInsuranceDeviceUploadFileApi(Number(insuranceDocumentId), data),
    onSuccess: async (res) => {
      await queryClient.invalidateQueries({
        queryKey: ['getInsuranceDeviceDetail', insuranceDocumentId],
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
