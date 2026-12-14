import { useMutation, useQueryClient } from '@tanstack/react-query';
import { getAuthCodeNoAuthApi } from '../../apis/인증인가';
import { useModal } from '../../common/hooks/useModal';
import { GetAuthCodeNoAuthApiForm } from '../../interfaces/인증인가';

export const useGetAuthCodeNoAuth = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: GetAuthCodeNoAuthApiForm) => getAuthCodeNoAuthApi(data),
    onSuccess: (res) => {
      if (
        String(res?.data?.code) === '0000' &&
        res?.status === 200 &&
        res?.data?.result === true
      ) {
        handleModal({
          isOpen: true,
          contents: '인증 확인되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      } else if (
        String(res?.data?.code) === '0000' &&
        res?.status === 200 &&
        res?.data?.result === false
      ) {
        handleModal({
          isOpen: true,
          contents: '인증에 실패하였습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '인증 확인에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '인증 확인에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
