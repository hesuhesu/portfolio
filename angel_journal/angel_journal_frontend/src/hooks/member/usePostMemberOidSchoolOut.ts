import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postMemberOidSchoolOutApi } from '../../api/member';
import { useModal } from '../../common/hooks/useModal';

export const usePostMemberOidSchoolOut = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: ({
      oid,
      schoolOid,
    }: {
      oid: number | null;
      schoolOid: number | null;
    }) => postMemberOidSchoolOutApi({ oid: oid, schoolOid: schoolOid }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getMemberOid'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '학교 대기 처리에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '학교 대기 처리에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
