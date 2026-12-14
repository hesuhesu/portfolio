import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { useModal } from '../../../../common/hooks/useModal';
import {
  patchStandardContractApi,
  StandardContractReq,
} from '../../../../api/insurance/accessory';

export const usePatchStandardContract = () => {
  const { id: insuranceAccessoryId } = useParams<{
    id: string;
  }>();
  const { handleModal } = useModal();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: StandardContractReq) =>
      patchStandardContractApi(Number(insuranceAccessoryId), data),
    onSuccess: (res) => {
      queryClient.invalidateQueries({
        queryKey: ['getInsuranceAccessoryDetail', insuranceAccessoryId],
        // queryKey: ['getInsuranceAccessoryDetail'],
      });
      handleModal({
        isOpen: true,
        title: '저장 완료',
        contents: res?.data?.message || '지급청구서 정보를 저장하였습니다.',
        type: 'confirm',
      });
    },
    onError: (res) => {
      handleModal({
        isOpen: true,
        title: '저장 실패',
        contents: res.message || '저장 중 문제가 발생하였습니다.',
        type: 'error',
      });
    },
  });
};
