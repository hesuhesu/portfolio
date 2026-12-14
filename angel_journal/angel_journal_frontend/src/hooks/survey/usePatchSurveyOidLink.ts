import { useMutation } from '@tanstack/react-query';
import { patchSurveyOidLinkApi } from '../../api/survey';
import { useModal } from '../../common/hooks/useModal';
import { PatchSurveyOidLinkApiForm } from '../../interface/survey';

export const usePatchSurveyOidLink = () => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PatchSurveyOidLinkApiForm) =>
      patchSurveyOidLinkApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) return;
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '링크 업데이트 실패',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '링크 업데이트 실패.',
        type: 'alert',
      });
    },
  });
};
