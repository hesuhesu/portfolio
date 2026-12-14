import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postHealthManagementMethodApi } from '../../api/health-management-method';
import { useModal } from '../../common/hooks/useModal';

// mode 1: 일지 생성, 2: 일지 수정
export const usePostHealthManagementMethod = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (diaryLogOid: number | null) =>
      postHealthManagementMethodApi(diaryLogOid),
    onSuccess: (res) => {
      qc.invalidateQueries({
        queryKey: ['getDiaryLogHistory'],
      });
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? `건강관리 쪽지 생성에 실패하였습니다.`,
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err) => {
      handleModal({
        isOpen: true,
        contents: `건강관리 쪽지 생성에 실패했습니다.`,
        type: 'alert',
        depth: depth,
      });
    },
  });
};
