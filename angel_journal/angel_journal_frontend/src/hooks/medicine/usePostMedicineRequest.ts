import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postMedicineRequestApi } from '../../api/medicine';
import { useModal } from '../../common/hooks/useModal';
import { PostMedicineRequestApiForm } from '../../interface/medicine';

export const usePostMedicineRequest = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostMedicineRequestApiForm) =>
      postMedicineRequestApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getMedicineRequest'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '의약품 등록 요청 생성에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '의약품 등록 요청 생성에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
