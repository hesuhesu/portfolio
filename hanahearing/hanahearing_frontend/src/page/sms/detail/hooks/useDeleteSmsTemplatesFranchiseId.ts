import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteSmsTemplatesFranchiseIdApi } from '../../../../api/sms/sms';
import { useModal } from '../../../../common/hooks/useModal';

export const useDeleteSmsTemplatesFranchiseId = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: ({
      franchiseId,
      smsTemplatesIds,
    }: {
      franchiseId: number;
      smsTemplatesIds: number[];
    }) => deleteSmsTemplatesFranchiseIdApi(franchiseId, smsTemplatesIds),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({ queryKey: ['postSmsTemplatesListFranchiseId'] });
        handleModal({
          isOpen: true,
          title: '성공',
          contents: '문구가 성공적으로 삭제되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '성공',
        contents: res?.data?.message ?? '문구가 삭제에 실패하였습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '문구 삭제에 실패하였습니다.',
        type: 'error',
      });
    },
  });
};
