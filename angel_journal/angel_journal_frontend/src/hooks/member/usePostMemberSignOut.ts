import { useMutation } from '@tanstack/react-query';
import { postMemberSignOut } from '../../api/member';
import { useModal } from '../../common/hooks/useModal';

export const useMemberSignOut = (callback?: any) => {
  return useMutation({
    meta: {
      showSpinner: false,
    },
    mutationFn: () => postMemberSignOut(),
    onSuccess: () => callback(),
    onError: () => {
      callback && callback();
      // handleModal({
      //   isOpen: true,
      //   type: 'alert',
      //   contents:
      //     '일시적인 오류로\n로그아웃이 완료되지 않았습니다.\n다시 시도해주세요.',
      // });
    },
  });
};
