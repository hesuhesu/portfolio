import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  postCustomerServiceJourneyRollbackRequestApi,
  ServiceJourneyRollbackRequestPayload,
} from '../../../../../../api/customer/serviceJourney';
import { useModal } from '../../../../../../common/hooks/useModal';

/** 7일 창 만료 스텝 — 본부 롤백 요청 (customerId는 모달 props로 전달 — useParams 미신뢰) */
export default function usePostServiceJourneyRollbackRequest(
  customerId: number,
) {
  const queryClient = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: async (args: {
      stepNo: number;
      payload?: ServiceJourneyRollbackRequestPayload | null;
    }) => {
      if (!customerId || customerId <= 0) {
        throw new Error('고객 정보가 없어 롤백 요청을 할 수 없습니다.');
      }
      const res = await postCustomerServiceJourneyRollbackRequestApi(
        customerId,
        args.stepNo,
        args.payload,
      );
      if (res?.data?.code !== '0000') {
        throw new Error(res?.data?.message || '롤백 요청에 실패했습니다.');
      }
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['serviceJourney', customerId],
      });
      handleModal({
        isOpen: true,
        type: 'alert',
        title: '알림',
        contents: '본부 롤백 요청이 등록되었습니다.',
      });
    },
    onError: (err: Error) => {
      queryClient.invalidateQueries({
        queryKey: ['serviceJourney', customerId],
      });
      handleModal({
        isOpen: true,
        type: 'error',
        title: '오류',
        contents: err?.message || '롤백 요청에 실패했습니다.',
      });
    },
  });
}
