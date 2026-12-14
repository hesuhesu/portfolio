import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postSmsScheduledAutoSendApi } from '../../../../api/sms/sms';
import { useModal } from '../../../../common/hooks/useModal';
import { PostSmsScheduledAutoSendApiForm } from '../../interface';

export const usePostSmsScheduledAutoSend = () => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PostSmsScheduledAutoSendApiForm) =>
      postSmsScheduledAutoSendApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({
          queryKey: ['getSmsScheduled'],
        });
        handleModal({
          isOpen: true,
          title: '예약 발송 활성화 여부 변경',
          contents: '예약 발송 활성화 여부가 변경되었습니다.',
          type: 'confirm',
          depth: 1,
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '에러',
        contents:
          res?.data?.message ??
          '예약 발송 활성화 여부가 변경에 실패하였습니다.',
        type: 'error',
        depth: 1,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '에러',
        contents: '예약 발송 활성화 여부가 변경에 실패하였습니다.',
        type: 'error',
        depth: 1,
      });
    },
  });
};
