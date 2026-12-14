// 하단 토스트「모두닫기」: 서버 popper 큐 일괄 비우기 후 캐시 무효화(성공 모달 없음)
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putAlertPopperDismissAllApi } from '../../api/common/alert';
import { useModal } from './useModal';
import { useAtomValue } from 'jotai';
import { jwtInfo } from '../state';

export const useDismissAllAlertPopperMutation = () => {
  const qc = useQueryClient();
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async () => {
      try {
        const res = await putAlertPopperDismissAllApi();
        if (String(res?.data?.code) !== '0000') {
          throw new Error(res?.data?.message ?? '토스트 큐 비우기 실패');
        }
        return res;
      } catch (err: unknown) {
        const ax = err as { data?: { message?: string } };
        const msg = ax?.data?.message ?? '토스트 큐 비우기 실패';
        throw new Error(msg);
      }
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['getAlertPopper', jwt?.userId] });
      void qc.invalidateQueries({ queryKey: ['getAlertList'] });
    },
    onError: (err: unknown) => {
      const message =
        err instanceof Error ? err.message : '토스트 큐 비우기 실패';
      handleModal({
        isOpen: true,
        title: '에러',
        contents: message,
        type: 'error',
      });
    },
  });
};
