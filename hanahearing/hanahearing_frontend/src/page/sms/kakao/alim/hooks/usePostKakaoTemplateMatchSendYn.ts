import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postKakaoTemplatesMatchSendYnApi } from '../../../../../api/sms/sms';
import { useModal } from '../../../../../common/hooks/useModal';
import { PostKakaoTemplatesMatchSendYnApiForm } from '../../../interface';

/**
 * 알림톡 발송 여부 토글.
 * 성공 시 모달 없이 getKakaoTemplatesMatch 만 invalidate (즉시 토글 반영 UX).
 * 실패 시 에러 모달.
 */
export const usePostKakaoTemplateMatchSendYn = ({
  depth = 1,
}: { depth?: number } = {}) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: (data: PostKakaoTemplatesMatchSendYnApiForm) =>
      postKakaoTemplatesMatchSendYnApi(data),
    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        qc.invalidateQueries({ queryKey: ['getKakaoTemplatesMatch'] });
        return;
      }
      handleModal({
        isOpen: true,
        title: '에러',
        contents: res?.data?.message ?? '카카오톡 발송 여부 변경 실패',
        type: 'error',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '에러',
        contents: '카카오톡 발송 여부 변경 실패',
        type: 'error',
        depth,
      });
    },
  });
};
