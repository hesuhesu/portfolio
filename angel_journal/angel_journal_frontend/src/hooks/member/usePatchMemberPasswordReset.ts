import { useMutation } from '@tanstack/react-query';
import { patchMemberPasswordResetApi } from '../../api/member';
import { useModal } from '../../common/hooks/useModal';

export const usePatchMemberPasswordReset = () => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: ({
      memberOid,
      newPassword,
    }: {
      memberOid: number | null;
      newPassword: string;
    }) =>
      patchMemberPasswordResetApi({
        memberOid: memberOid,
        newPassword: newPassword,
      }),
    onSuccess: (res) => {
      // console.log(res?.data?.code, 'res?.data?.code');
      if (String(res?.data?.code) === '0000') {
        handleModal({
          isOpen: true,
          contents: res?.data?.message ?? '회원 비밀번호 초기화 되었습니다.',
          type: 'alert',
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '회원 비밀번호 초기화에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '회원 비밀번호 초기화에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
