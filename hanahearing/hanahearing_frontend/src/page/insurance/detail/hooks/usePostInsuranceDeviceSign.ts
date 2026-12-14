import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { useModal } from '../../../../common/hooks/useModal';
import {
  InsuranceDeviceFileType,
  postInsuranceDeviceSignApi,
} from '../../../../api/insurance/device';

interface PostSignParams {
  fileType: InsuranceDeviceFileType;
  sign: File;
}

export const usePostInsuranceDeviceSign = () => {
  const { id: insuranceDocumentId } = useParams<{
    id: string;
  }>();
  console.log(insuranceDocumentId, Number(insuranceDocumentId));
  const { handleModal, resetModal } = useModal();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: PostSignParams) =>
      postInsuranceDeviceSignApi(
        Number(insuranceDocumentId),
        params.fileType,
        params.sign,
      ),
    onSuccess: (res) => {
      handleModal({
        isOpen: true,
        title: '서명 완료',
        contents: res?.data?.message || '서명을 저장하였습니다.',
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
