import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postWorkerApi } from '../../api/worker';
import { useModal } from '../../common/hooks/useModal';
import { PostWorkerApiForm } from '../../interface/worker';

export const usePostWorker = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: any) => postWorkerApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getSchoolSchoolOidAffiliation'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '교직원(기타) 생성에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '교직원(기타) 정보 생성에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
