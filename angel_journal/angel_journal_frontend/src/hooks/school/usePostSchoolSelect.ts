import { useMutation } from '@tanstack/react-query';
import { postSchoolSelectApi } from '../../api/school';
import { useModal } from '../../common/hooks/useModal';
import { PostSchoolSelectApiForm } from '../../interface/school';

export const usePostSchoolSelect = (setValue: any, depth: number = 3) => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostSchoolSelectApiForm) => postSchoolSelectApi(data),
    onSuccess: (res) => {
      if (res?.status === 200) {
        setValue('businessNumber', res?.data?.result?.businessNum);
        setValue('businessNum', res?.data?.result?.businessNum);
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message,
        type: 'alert',
        depth: depth,
      });
    },
    onError: (error: any) => {
      handleModal({
        isOpen: true,
        contents:
          error?.response?.data?.message || '알 수 없는 오류가 발생했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
