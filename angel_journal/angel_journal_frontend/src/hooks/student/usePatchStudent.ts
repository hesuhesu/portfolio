import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchStudentApi } from '../../api/student';
import { useModal } from '../../common/hooks/useModal';
import { PatchStudentApiForm } from '../../interface/student';

export const usePatchStudent = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: any[]) => patchStudentApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // 🚀 성공 시 즉시 캐시 무효화
        qc.invalidateQueries({ queryKey: ['getStudent'] });
        qc.invalidateQueries({ queryKey: ['getStudentCount'] });
        // console.log('✅ 학생 수정 완료 - 캐시 무효화됨:', res?.data?.result);
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '학생 정보 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '학생 정보 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
