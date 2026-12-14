import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putSmsTemplatesFranchiseIdSmsTemplatesIdApi } from '../../../../api/sms/sms';
import { useModal } from '../../../../common/hooks/useModal';

export const usePutSmsTemplatesFranchiseIdSmsTemplatesId = () => {
  const { handleModal } = useModal();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      franchiseId,
      smsTemplatesId,
      title,
      content,
    }: {
      franchiseId: number | null;
      smsTemplatesId: number;
      title: string;
      content: string;
    }) =>
      putSmsTemplatesFranchiseIdSmsTemplatesIdApi(
        franchiseId,
        smsTemplatesId,
        title,
        content,
      ),

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({
          queryKey: ['postSmsTemplatesListFranchiseId'],
        });
        handleModal({
          isOpen: true,
          title: '문구 관리',
          modalSize: 'md',
          className: 'my_modal',
          contents: '문구가 수정되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '문구 관리',
        modalSize: 'md',
        className: 'my_modal',
        contents: res?.data?.message ?? '문구가 수정에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '문구 관리',
        modalSize: 'md',
        className: 'my_modal',
        contents: '문구가 수정에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
