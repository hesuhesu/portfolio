import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postSmsTemplatesFranchiseIdApi } from '../../../../api/sms/sms';
import { useModal } from '../../../../common/hooks/useModal';

export const usePostSmsTemplatesFranchiseId = () => {
  const { handleModal, resetModal } = useModal();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      franchiseId,
      smsType,
      content,
      title,
    }: {
      franchiseId: number | null;
      smsType: string;
      content: string;
      title: string;
    }) =>
      postSmsTemplatesFranchiseIdApi({
        franchiseId: franchiseId,
        smsType: smsType,
        content: content,
        title: title,
      }),

    onSuccess: (res) => {
      qc.invalidateQueries({
        queryKey: ['postSmsTemplatesListFranchiseId'],
      });
      if (res?.data?.code === '0000') {
        handleModal({
          isOpen: true,
          title: '문구 관리',
          contents: '문구가 생성되었습니다.',
          type: 'confirm',
          depth: 2,
        });
        resetModal(1);
        return;
      }
      handleModal({
        isOpen: true,
        title: '문구 관리',
        contents: res?.data?.message ?? '문구 생성에 실패했습니다.',
        type: 'error',
        depth: 2,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '문구 관리',
        contents: '문구 생성에 실패했습니다.',
        type: 'error',
        depth: 2,
      });
    },
  });
};
