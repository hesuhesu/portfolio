import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postMemberOidQuitApi } from '../../api/member';
import { useModal } from '../../common/hooks/useModal';
import { useResetData } from '../../common/hooks/useResetData';

export const usePostMemberOidQuit = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { resetData } = useResetData();
  return useMutation({
    mutationFn: ({ oid, feedback }: { oid: number | null; feedback: string }) =>
      postMemberOidQuitApi({ oid: oid, feedback: feedback }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        handleModal({
          isOpen: true,
          title: '사용 해지가 완료되었습니다.',
          contents: (
            <p>
              다시 천사일지를 이용하시려면
              <br />
              <span className='color-18afba'>
                [천사일지 사용자 등록하기 GO]
              </span>
              를 통해
              <br />
              사용자 등록 후 이용하실 수 있습니다.
            </p>
          ),
          type: 'alert',
          depth: 2,
          closeAction: () => {
            qc.invalidateQueries({ queryKey: ['getMemberOid'] });
            localStorage.removeItem('authId');
            localStorage.removeItem('authPw');
            localStorage.removeItem('autoLogin');
            resetData();
            return;
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '천사일지 사용 해제에 실패했습니다.',
        type: 'alert',
        depth: 3,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '천사일지 사용 해제에 실패했습니다.',
        type: 'alert',
        depth: 3,
      });
    },
  });
};
