import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchFileApi } from '../../api/file';
import { useModal } from '../../common/hooks/useModal';
import { PatchFileApiForm } from '../../interface/file';

export const usePatchFile = (mode: number = 1) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PatchFileApiForm) => patchFileApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getFile'],
        });
        qc.invalidateQueries({ queryKey: ['getDiaryLogHistory'] });
        handleModal({
          isOpen: true,
          contents: res?.data?.message ?? '파일 등록에 성공했습니다.',
          type: 'alert',
          depth: 4,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ??
          `파일 ${mode === 1 ? '등록' : '수정'}에 실패했습니다.`,
        type: 'alert',
        depth: 4,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: `파일 ${mode === 1 ? '등록' : '수정'}에 실패했습니다.`,
        type: 'alert',
      });
    },
  });
};
