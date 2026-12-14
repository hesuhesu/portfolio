import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchMemberOidAdminMemoApi } from '../../api/member';
import { useModal } from '../../common/hooks/useModal';

export const usePatchMemberOidAdminMemo = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: ({
      oid,
      adminMemo,
    }: {
      oid: number | null;
      adminMemo: string;
    }) => patchMemberOidAdminMemoApi({ oid: oid, adminMemo: adminMemo }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // Invalidate related queries to refresh UI
        qc.invalidateQueries({ queryKey: ['getCommunityQnaOid'] });
        qc.invalidateQueries({ queryKey: ['getCommunityQnaList'] });
        qc.invalidateQueries({ queryKey: ['getOwnerAdminSettingsUserSearch'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '회원 관리자 메모 수정에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '회원 관리자 메모 수정에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
