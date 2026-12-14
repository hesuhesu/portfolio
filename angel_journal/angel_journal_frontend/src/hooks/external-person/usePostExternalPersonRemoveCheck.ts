import { useMutation } from '@tanstack/react-query';
import { useModal } from '../../common/hooks/useModal';
import { postExternalPersonRemoveCheckApi } from '../../api/external-person';

export const usePostExternalPersonRemoveCheck = (depth: number = 2) => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (oid: number[]) => postExternalPersonRemoveCheckApi(oid),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        return;
      }

      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ?? '외부학생/기타외부인 정보 체크에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '외부학생/기타외부인 정보 체크에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
