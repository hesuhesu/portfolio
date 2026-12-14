import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putHealthRoomPassOidApi } from '../../api/health-room-pass';
import { useModal } from '../../common/hooks/useModal';
import { PutHealthRoomPassOidApiForm } from '../../interface/health-room-pass';

export const usePutHealthRoomPassOid = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PutHealthRoomPassOidApiForm) =>
      putHealthRoomPassOidApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getDiaryLogHistory'],
        });
        qc.invalidateQueries({
          queryKey: ['getDiaryLog'],
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ?? '보건실 이용 확인증 저장에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '보건실 이용 확인증 저장에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
