import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postKakaoTemplatesMatchApi } from '../../../../../api/sms/sms';
import { useModal } from '../../../../../common/hooks/useModal';
import { PostKakaoTemplatesMatchApiForm } from '../../../interface';

export const usePostKakaoTemplateMatch = ({
  depth = 2,
}: { depth?: number } = {}) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();

  return useMutation({
    mutationFn: (data: PostKakaoTemplatesMatchApiForm) =>
      postKakaoTemplatesMatchApi(data),
    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        qc.invalidateQueries({ queryKey: ['getKakaoTemplatesMatch'] });
        handleModal({
          isOpen: true,
          title: '알림톡 템플릿 매칭',
          contents: '저장 되었습니다.',
          type: 'confirm',
          depth,
        });
        resetModal(depth - 1);
        return;
      }
      handleModal({
        isOpen: true,
        title: '에러',
        contents: res?.data?.message ?? '알림톡 템플릿 매칭 실패',
        type: 'error',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '에러',
        contents: '알림톡 템플릿 매칭 실패',
        type: 'error',
        depth,
      });
    },
  });
};
