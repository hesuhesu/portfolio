import { useParams } from 'react-router-dom';
import { useModal } from '../../../../common/hooks/useModal';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import {
  InsuranceDeviceFileType,
  postInsuranceDevicePdfApi,
} from '../../../../api/insurance/device';

export const usePostInsuranceDevicePdf = () => {
  const { id: insuranceDocumentId } = useParams<{
    id: string;
  }>();
  const { handleModal } = useModal();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (fileType: InsuranceDeviceFileType) =>
      postInsuranceDevicePdfApi(Number(insuranceDocumentId), fileType),
    onSuccess: async (res) => {
      await queryClient.invalidateQueries({
        queryKey: ['getInsuranceDeviceDetail', insuranceDocumentId],
      });
      handleModal({
        isOpen: true,
        title: '생성 완료',
        contents: res?.data?.message || '파일을 생성하였습니다.',
        type: 'confirm',
      });
    },
    onError: (err) => {
      let message = '파일을 가져오는 중 문제가 발생하였습니다.';

      if (err instanceof AxiosError && err.response?.data?.message) {
        message = err.response.data.message;
      }

      handleModal({
        isOpen: true,
        title: '파일 로딩 실패',
        contents: message || '파일을 가져오는 중 문제가 발생하였습니다.',
        type: 'error',
      });
    },
  });
};
