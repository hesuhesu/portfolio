import { useMutation } from '@tanstack/react-query';
import { useModal } from '../../common/hooks/useModal';
import { getWorkerRemoveCheckApi } from '../../api/worker';

export const useGetWorkerRemoveCheck = (depth: number = 2) => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (workerOid: number[]) => getWorkerRemoveCheckApi(workerOid),
    onSuccess: (res) => {
      // console.log(res);
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        return;
      }

      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '교직원 정보 체크에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '교직원 정보 체크에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
