import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteSmsScheduledApi } from '../../../../api/sms/sms';
import { useModal } from '../../../../common/hooks/useModal';

export const useDeleteSmsScheduled = () => {
  const { handleModal } = useModal();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      msgIdList,
      franchiseId,
    }: {
      msgIdList: string[];
      franchiseId: number | null;
    }) =>
      deleteSmsScheduledApi({
        msgIdList,
        franchiseId,
      }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({ queryKey: ['getSmsScheduled'] });
        handleModal({
          isOpen: true,
          title: '예약 발송 취소',
          contents: '예약 발송이 취소되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '에러',
        contents: res?.data?.message ?? '예약 발송 취소 실패',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '에러',
        contents: '예약 발송 취소 실패',
        type: 'error',
      });
    },
  });
};
