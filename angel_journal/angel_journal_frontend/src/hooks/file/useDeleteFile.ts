import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteFileApi } from '../../api/file';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteFile = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: ({
      fileDomain,
      oid,
    }: {
      fileDomain: string;
      oid: number | null;
    }) => deleteFileApi({ fileDomain: fileDomain, oid: oid }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getFile'],
        });
        qc.invalidateQueries({ queryKey: ['getDiaryLogHistory'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '파일 삭제에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '파일 삭제에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
