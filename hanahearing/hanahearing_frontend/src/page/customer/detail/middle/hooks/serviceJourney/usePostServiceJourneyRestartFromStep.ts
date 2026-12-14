import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useSetAtom } from 'jotai';
import { useParams } from 'react-router-dom';
import { useModal } from '../../../../../../common/hooks/useModal';
import {
  postCustomerServiceJourneyRestartFromStepApi,
  type ServiceJourneyRestartFromStepPayload,
} from '../../../../../../api/customer/serviceJourney';
import {
  resolveJourneyRestartSelectStepNo,
  serviceJourneySelectStepRequestAtom,
} from '../../state/serviceJourneySelectStepAtom';
import { setServiceJourneyQueryDataFromGetResult } from './serviceJourneyQueryCache';

/** 판매 제품 변경 후 스텝8부터 여정 재시작 */
export default function usePostServiceJourneyRestartFromStep() {
  const { id: customerId } = useParams();
  const idNumber = Number(customerId ?? 0);
  const qc = useQueryClient();
  const { handleModal } = useModal();
  // 헤더 초기화·판매 제품 재시작이 같은 훅을 쓰므로, 성공 시 패널 선택 신호를 여기서 보낸다
  const setSelectStepRequest = useSetAtom(serviceJourneySelectStepRequestAtom);

  return useMutation({
    mutationFn: (payload?: ServiceJourneyRestartFromStepPayload | null) =>
      postCustomerServiceJourneyRestartFromStepApi(idNumber, payload),
    onSuccess: (res, variables) => {
      const data = res?.data;
      if (data?.code === '0000') {
        // 재시작 API는 wipe만 하므로, 캐시에 초기화 스냅샷을 넣은 뒤 GET 훅을 다시 돌린다.
        // useGetServiceJourney가 POST reconcile → GET 을 하므로 OTP/K-APHAB/예약 AUTO가 여기서 다시 붙는다.
        // 초기화 버튼에서 reconcile을 따로 호출하지 않는다.
        setServiceJourneyQueryDataFromGetResult(qc, idNumber, data.result);
        void qc.invalidateQueries({
          queryKey: ['serviceJourney', idNumber],
          refetchType: 'active',
        });
        // BE currentStepNo만 기다리면 로컬 activeStep가 10/12에 남을 수 있어, 재시작 스텝을 직접 연다
        setSelectStepRequest({
          customerId: idNumber,
          stepNo: resolveJourneyRestartSelectStepNo(variables),
        });
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: '스텝 8부터 여정을 재시작했습니다.',
        });
        return;
      }
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: data?.message ?? '여정 재시작에 실패했습니다.',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: err?.data?.message ?? '여정 재시작에 실패했습니다.',
      });
    },
  });
}
