import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postMytreatmentApi } from '../../api/my-treatment';
import { useModal } from '../../common/hooks/useModal';
import { PostMyTreatmentApiForm } from '../../interface/my-treatment';

export const usePostMyTreatment = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostMyTreatmentApiForm) => postMytreatmentApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        handleModal({
          isOpen: true,
          contents: '맞춤 처방을 등록했습니다.',
          type: 'alert',
        });
        qc.invalidateQueries({ queryKey: ['getDiaryLogHistory'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '맞춤 처방 등록 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '맞춤 처방 등록 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
