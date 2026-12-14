import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { useModal } from '../../../../common/hooks/useModal';
import {
  FaxReq,
  InsuranceDeviceUploadFileParamType,
  postInsuranceIdFranchiseIdApi,
} from '../../../../api/insurance/device';
import { franchiseIdAtom } from '../../../../common/state';
import { useAtom } from 'jotai';

export const usePostInsuranceIdFranchiseId = () => {
  const [franchiseId, setFranchiseId] = useAtom(franchiseIdAtom);
  const { id: insuranceDocumentId } = useParams<{
    id: string;
  }>();
  const { handleModal } = useModal();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: FaxReq) =>
      postInsuranceIdFranchiseIdApi(
        Number(franchiseId),
        Number(insuranceDocumentId),
        data,
      ),
    onSuccess: (res) => {
      // sendKey는 호출하는 쪽에서 처리하도록 유지
      // 각 페이지별로 다른 처리가 필요할 수 있음
    },
    onError: (res) => {
      handleModal({
        isOpen: true,
        title: '전송 실패',
        contents: res?.data?.message || '전송 중 문제가 발생하였습니다.',
        type: 'error',
      });
    },
  });

  return mutation;
};
