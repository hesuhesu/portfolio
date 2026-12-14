import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteExternalPersonApi } from '../../api/external-person';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteExternalPerson = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: (body: {
      externalPersonOid: number[];
      schoolOid: number;
    }) => deleteExternalPersonApi(body),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getExternalPerson'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '삭제에 실패했습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        contents: '삭제에 실패했습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
