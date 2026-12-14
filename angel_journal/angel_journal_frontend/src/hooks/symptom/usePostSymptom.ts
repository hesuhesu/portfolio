import { useMutation } from '@tanstack/react-query';
import { postSymptomApi } from '../../api/symptom';
import { useModal } from '../../common/hooks/useModal';
import { PostSymptomApiForm } from '../../interface/symptom-log';

export const usePostSymptom = () => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async (data: PostSymptomApiForm) => postSymptomApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) return;
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '병명 정보 생성/수정에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '병명 정보 생성/수정에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
