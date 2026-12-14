import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchMemberOidApi } from '../../api/member';
import { useModal } from '../../common/hooks/useModal';
import { PatchMemberOidApiForm } from '../../interface/member';

export const usePatchMemberOid = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PatchMemberOidApiForm) => patchMemberOidApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getMemberOid'] });
        handleModal({
          isOpen: true,
          title: '확인',
          contents: '저장이 완료되었습니다.',
          type: 'alert',
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '유저 정보 수정에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '유저 정보 수정에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
