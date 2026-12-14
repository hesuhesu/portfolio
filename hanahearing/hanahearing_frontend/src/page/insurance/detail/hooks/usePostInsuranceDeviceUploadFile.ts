import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { useModal } from '../../../../common/hooks/useModal';
import {
  InsuranceDeviceUploadFileParamType,
  postInsuranceDeviceUploadFileApi,
} from '../../../../api/insurance/device';

export const usePostInsuranceDeviceUploadFile = () => {
  const { id: insuranceDocumentId } = useParams<{
    id: string;
  }>();
  const { handleModal } = useModal();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: InsuranceDeviceUploadFileParamType) =>
      postInsuranceDeviceUploadFileApi(Number(insuranceDocumentId), data),
    onSuccess: (res) => {
      queryClient.invalidateQueries({
        queryKey: ['getInsuranceDeviceDetail', insuranceDocumentId],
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
