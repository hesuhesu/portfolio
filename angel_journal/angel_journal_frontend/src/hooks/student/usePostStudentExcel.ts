import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postStudentExcelApi } from '../../api/student';
import { useModal } from '../../common/hooks/useModal';
import { PostStudentExcelApiForm } from '../../interface/student';

export const usePostStudentExcel = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostStudentExcelApiForm) => postStudentExcelApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // qc.invalidateQueries({ queryKey: ['getStudent'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '학생 정보 생성에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '학생 정보 생성에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
