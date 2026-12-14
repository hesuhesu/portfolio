import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postMytreatmentPageApi } from '../../api/my-treatment';
import { useModal } from '../../common/hooks/useModal';

export const usePostMyTreatmentPage = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: any) => postMytreatmentPageApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getMyTreatment'] });
        handleModal({
          isOpen: true,
          contents: '저장이 완료되었습니다.',
          type: 'alert',
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '저장에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '저장에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
