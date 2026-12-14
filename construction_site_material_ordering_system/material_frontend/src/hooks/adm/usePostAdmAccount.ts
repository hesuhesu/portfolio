import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postAdmAccountApi } from '../../api/adm';
import { useModal } from '../../common/hooks/useModal';

export const usePostAdmAccount = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: ({
      uidList,
      ustatus,
    }: {
      uidList: string[];
      ustatus: string;
    }) => postAdmAccountApi({ uidList: uidList, ustatus: ustatus }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getAdmAccount'],
        });
        handleModal({
          isOpen: true,
          contents: '상태 변경이 완료되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '상태 변경에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '상태 변경에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
