import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postMaterialExcelListApi } from '../../api/material';
import { useModal } from '../../common/hooks/useModal';

export const usePostMaterialExcelList = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (file: File | null) => postMaterialExcelListApi(file),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getMaterial'] });
        handleModal({
          isOpen: true,
          contents: '엑셀 업로드 완료되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '엑셀 업로드에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '엑셀 업로드에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
