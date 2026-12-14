import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { postMainpageMemoCheckApi } from '../../../../../api/dashboard/dashboard';
import { useModal } from '../../../../../common/hooks/useModal';

/** 고객 상세 중앙 메모 카드 — 메인페이지 메모 확인 API(대시보드와 동일) */
export default function usePostCustomerMiddleMemoCheck() {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { id } = useParams();
  const customerId = Number(id ?? 0);

  return useMutation({
    mutationFn: (memoId: number) => postMainpageMemoCheckApi(memoId),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({
          queryKey: ['getCustomerMiddleCard'],
        });
        qc.invalidateQueries({
          queryKey: ['getCustomerCustomerId', customerId],
        });
        qc.invalidateQueries({
          queryKey: ['getMainpageMemo'],
        });
        handleModal({
          isOpen: true,
          title: '메모 확인',
          contents: '확인되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '메모 확인',
        contents: res?.data?.message ?? '확인 처리에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '메모 확인',
        contents: '확인 처리에 실패했습니다.',
        type: 'error',
      });
    },
  });
}
