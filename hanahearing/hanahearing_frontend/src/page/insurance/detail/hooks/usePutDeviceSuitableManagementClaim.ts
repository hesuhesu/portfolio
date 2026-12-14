import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { useModal } from '../../../../common/hooks/useModal';
import {
  DeviceSuitableManagementClaimReq,
  patchDeviceSuitableManagementClaimApi,
} from '../../../../api/insurance/device';

export const usePutDeviceSuitableManagementClaim = () => {
  const { id: insuranceDeviceId } = useParams<{
    id: string;
  }>();
  const { handleModal } = useModal();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: DeviceSuitableManagementClaimReq) =>
      patchDeviceSuitableManagementClaimApi(Number(insuranceDeviceId), data),
    onSuccess: (res) => {
      queryClient.invalidateQueries({
        queryKey: ['getInsuranceDeviceDetail', insuranceDeviceId],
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
