import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putFittingOrderManagementDocumentApi } from '../../../api/bill/management';
import { useModal } from '../../../common/hooks/useModal';
import { InsuranceDocumentReq } from '../interface/management';
import { useAtomValue } from 'jotai';
import { franchiseIdAtom } from '../../../common/state';

export const usePutFittingOrderManagementDocument = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: InsuranceDocumentReq[]) =>
      putFittingOrderManagementDocumentApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({ queryKey: ['getFittingOrderManagementSearch'] });
        handleModal({
          isOpen: true,
          title: '수정',
          contents: '수정 되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '에러',
        contents: res?.data?.message ?? '수정 실패하였습니다',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '에러',
        contents: '수정 실패하였습니다',
        type: 'error',
      });
    },
  });
};
