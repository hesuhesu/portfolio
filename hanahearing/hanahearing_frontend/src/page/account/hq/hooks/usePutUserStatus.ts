import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putUserStatusApi } from '../../../../api/account/main';
import { PutUserStatusApiForm } from '../../interface/hq';
import { useModal } from '../../../../common/hooks/useModal';

export const usePutUserStatus = () => {
  const { handleModal } = useModal();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: PutUserStatusApiForm) => putUserStatusApi(data),
    onSuccess: (res, variables) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({
          queryKey: ['getUserPendingHq'],
        });
        if (variables.status === 'A') {
          handleModal({
            isOpen: true,
            title: '계정 요청 수락',
            contents: '수락 완료되었습니다.',
            type: 'confirm',
          });
        } else if (variables.status === 'R') {
          handleModal({
            isOpen: true,
            title: '계정 요청 거절',
            contents: '수락 거절되었습니다.',
            type: 'error',
          });
        }
        return;
      }
      handleModal({
        isOpen: true,
        title: '계정 요청 실패',
        contents: res?.data?.message ?? '계정 요청에 실패하였습니다.',
        type: 'error',
      });
    },
    onError: (error) => {
      handleModal({
        isOpen: true,
        title: '계정 요청 실패',
        contents: '계정 요청에 실패하였습니다.',
        type: 'error',
      });
    },
  });
};
