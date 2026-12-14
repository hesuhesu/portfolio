import { useMutation } from '@tanstack/react-query';
import { postSmsScheduledFormApi } from '../../../../api/sms/sms';
import { useModal } from '../../../../common/hooks/useModal';
import { PostSmsScheduledFormApiForm } from '../../interface';

export const usePostSmsScheduledForm = (
  { depth = 2 }: { depth?: number } = {}, // ← 기본값 {} 추가
) => {
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PostSmsScheduledFormApiForm) =>
      postSmsScheduledFormApi(data),
    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        handleModal({
          isOpen: true,
          title: '예약 문구 편집',
          contents: '예약 문구가 수정 되었습니다.',
          type: 'confirm',
          depth: depth,
        });
        resetModal(depth - 1);
        return;
      }
      handleModal({
        isOpen: true,
        title: '에러',
        contents: res?.data?.message ?? '예약 문구 수정 실패',
        type: 'error',
        depth: depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '에러',
        contents: '예약 문구 수정 실패',
        type: 'error',
        depth: depth,
      });
    },
  });
};
