import { useMutation } from '@tanstack/react-query';
import { deleteMyTreatmentApi } from '../../api/my-treatment';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteMyTreatment = () => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: ({
      schoolOid,
      treatmentNumber,
    }: {
      schoolOid: number | null;
      treatmentNumber: string[];
    }) =>
      deleteMyTreatmentApi({
        schoolOid: schoolOid,
        treatmentNumber: treatmentNumber,
      }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '삭제에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '삭제에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
