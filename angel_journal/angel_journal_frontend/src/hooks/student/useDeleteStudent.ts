import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteStudentApi } from '../../api/student';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteStudent = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (studentOid: number[]) => deleteStudentApi(studentOid),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getStudent'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '학생 정보 삭제에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '학생 정보 삭제에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
