import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateEmaQuestionItemApi } from '../../../../api/ema';
import { useModal } from '../../../../common/hooks/useModal';
import { UpdateEmaQuestionItemForm } from '../interface';

export const useUpdateEmaQuestionItem = () => {
  const queryClient = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: UpdateEmaQuestionItemForm;
    }) => updateEmaQuestionItemApi(id, data),
    onSuccess: (res) => {
      if (res.data.code === '0000') {
        queryClient.invalidateQueries({ queryKey: ['emaQuestionItemList'] });
        handleModal({
          isOpen: true,
          title: '수정 완료',
          contents: '문항이 수정되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents: res?.data?.message || '문항 수정에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents: '문항 수정에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
