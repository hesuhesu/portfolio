import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putHealthManagementMethodOidApi } from '../../api/health-management-method';
import { useModal } from '../../common/hooks/useModal';
import { PutHealthManagementMethodOidApiForm } from '../../interface/health-management-method';

// mode 1: 일지 생성, 2: 일지 수정
export const usePutHealthManagementMethodOid = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PutHealthManagementMethodOidApiForm) =>
      putHealthManagementMethodOidApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getDiaryLogHistory'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? `건강관리 쪽지 저장에 실패하였습니다.`,
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err) => {
      handleModal({
        isOpen: true,
        contents: `건강관리 쪽지 저장에 실패했습니다.`,
        type: 'alert',
        depth: depth,
      });
    },
  });
};
