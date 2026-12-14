import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { useModal } from '../../../../common/hooks/useModal';
import { putInsuranceFranchiseIdFaxNumberApi } from '../../../../api/insurance/device';
import { useAtom } from 'jotai';
import { franchiseIdAtom } from '../../../../common/state';

export const usePutInsuranceFranchiseIdFaxNumber = () => {
  const { id: insuranceId } = useParams<{
    id: string;
  }>();
  const [franchiseId] = useAtom(franchiseIdAtom);
  const { handleModal } = useModal();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (faxNumber: string) =>
      putInsuranceFranchiseIdFaxNumberApi(Number(franchiseId), faxNumber),
    onSuccess: (res) => {
      queryClient.invalidateQueries({
        queryKey: ['getInsuranceAccessoryDetail', insuranceId],
      });

      queryClient.invalidateQueries({
        queryKey: ['getInsuranceDeviceDetail', insuranceId],
      });
      handleModal({
        isOpen: true,
        title: '변경 완료',
        contents: res?.data?.message || '변경하였습니다.',
        type: 'confirm',
      });
    },
    onError: (res) => {
      handleModal({
        isOpen: true,
        title: '변경 실패',
        contents: res.message || '변경 중 문제가 발생하였습니다.',
        type: 'error',
      });
    },
  });
};
