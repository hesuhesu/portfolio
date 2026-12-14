import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchCompanyCeoIdApi } from '../../api/company';
import { useModal } from '../../common/hooks/useModal';

export const usePatchCompanyCeoId = (depth: number = 3) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: ({ id, ceoname }: { id: number; ceoname: string }) =>
      patchCompanyCeoIdApi({ id: id, ceoname: ceoname }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getMyPageRoleList'],
        });
        handleModal({
          isOpen: true,
          contents: '대표자 이름 수정이 완료되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '대표자 이름 수정에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '대표자 이름 수정에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
