import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putAdmCompanyIdApi } from '../../api/adm';
import { useModal } from '../../common/hooks/useModal';
import { PutAdmCompanyIdApiForm } from '../../interface/adm';

export const usePutAdmCompanyId = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PutAdmCompanyIdApiForm) => putAdmCompanyIdApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getAdmCompanyId'],
        });
        handleModal({
          isOpen: true,
          contents: '수정이 완료되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '수정에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '수정에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
