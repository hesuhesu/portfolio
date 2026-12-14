import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postUsageStatusStudentHealthConsultationApi } from '../../api/usage-status';
import { useModal } from '../../common/hooks/useModal';
import { PostUsageStatusStudentHealthConsultationApiForm } from '../../interface/usage-status';

export const usePostUsageStatusStudentHealthConsultation = (
  depth: number = 2,
) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostUsageStatusStudentHealthConsultationApiForm) =>
      postUsageStatusStudentHealthConsultationApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // qc.invalidateQueries({ queryKey: ['getStudent'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ??
          '건강상담 및 상담카드 내용 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      const errorMessage =
        err?.response?.data?.message ??
        err?.data?.message ??
        '건강상담 및 상담카드 내용 수정에 실패했습니다.';
      handleModal({
        isOpen: true,
        contents: errorMessage,
        type: 'alert',
        depth: depth,
      });
    },
  });
};
