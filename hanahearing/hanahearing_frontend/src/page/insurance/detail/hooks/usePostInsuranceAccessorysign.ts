import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  InsuranceAccessoryFileType,
  postInsuranceAccessorySignApi,
} from '../../../../api/insurance/accessory';
import { useParams } from 'react-router-dom';
import { useModal } from '../../../../common/hooks/useModal';
import { InsuranceDeviceFileType } from '../../../../api/insurance/device';

interface PostSignParams {
  fileType: InsuranceAccessoryFileType;
  sign: File;
}

export const usePostInsuranceAccessorySign = () => {
  const { id: insuranceId } = useParams<{
    id: string;
  }>();
  const { handleModal, resetModal } = useModal();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: PostSignParams) =>
      postInsuranceAccessorySignApi(
        Number(insuranceId),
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
