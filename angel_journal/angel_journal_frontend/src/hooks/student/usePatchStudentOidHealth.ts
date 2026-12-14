import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchStudentOidHealthApi } from '../../api/student';
import { useModal } from '../../common/hooks/useModal';
import { PatchStudentOidHealthApiForm } from '../../interface/student';

export const usePatchStudentOidHealth = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PatchStudentOidHealthApiForm) =>
      patchStudentOidHealthApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getDiaryLogHistory'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '학생 건강 정보 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '학생 건강 정보 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
