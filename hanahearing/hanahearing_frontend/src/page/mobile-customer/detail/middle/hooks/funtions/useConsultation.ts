import { CustomerMiddleConsultationType } from '../../interface';
import usePostCustomerMiddleConsultation from '../usePostCustomerMiddleConsultation';
import usePutCustomerMiddleConsultation from '../usePutCustomerMiddleConsultation';
import useDeleteCustomerMiddleConsultation from '../useDeleteCustomerMiddleConsultation';
import { UseFormReturn } from 'react-hook-form';
import { useModal } from '../../../../../../common/hooks/useModal';
import { useParams } from 'react-router-dom';
import { useAtomValue } from 'jotai/index';
import { franchiseIdAtom, jwtInfo } from '../../../../../../common/state';
import { getCustomerAudiogramDefaultApi } from '../../../../../../api/customer/rightAudiogram';
import { useQueryClient } from '@tanstack/react-query';
import { getFranchiseFranchiseIdApi } from '../../../../../../api/franchise/main';

export default function useConsultation(
  consultationEditDataForm: UseFormReturn<CustomerMiddleConsultationType>,
  onClickBtn: (i: string) => any,
) {
  const { handleModal } = useModal();
  const qc = useQueryClient();
  const { id: customerId } = useParams();
  const franchiseId = useAtomValue(franchiseIdAtom) ?? 0;
  const jwt = useAtomValue(jwtInfo);
  const userId = jwt?.userId;
  const gcci = qc.getQueryData([
    'getCustomerCustomerId',
    Number(customerId) ?? null,
  ]);
  const getCustomerCustomerId = (gcci as any)?.data ?? gcci;
  const customerInfo =
    getCustomerCustomerId?.customerInfo ??
    getCustomerCustomerId?.result?.customerInfo;
  const centerName = customerInfo?.franchiseName ?? '';
  const centerManagerName = customerInfo?.chargeUserName ?? '';

  // 상담 수정 폼 표시
  const btnConsultationModify = (card: CustomerMiddleConsultationType) => {
    onClickBtn('2');

    consultationEditDataForm.reset(card);
  };

  // 상담 등록/수정
  const { mutate: mutatePostCustomerMiddleConsultation } =
    usePostCustomerMiddleConsultation();
  const { mutate: mutatePutCustomerMiddleConsultation } =
    usePutCustomerMiddleConsultation();
  const btnConsultationSave = () => {
    if (!consultationEditDataForm.getValues('consultationId')) {
      void (async () => {
        const payloadFranchiseId = Number(
          consultationEditDataForm.getValues('franchiseId') ??
            customerInfo?.franchiseId ??
            franchiseId ??
            0,
        );
        let franchiseCenterName = centerName;
        let franchiseManagerName = centerManagerName;
        let latestAudiogram: unknown = null;

        if (payloadFranchiseId > 0) {
          try {
            const franchiseRes =
              await getFranchiseFranchiseIdApi(payloadFranchiseId);
            if (franchiseRes?.data?.code === '0000') {
              franchiseCenterName =
                franchiseRes?.data?.result?.centerName ??
                franchiseRes?.data?.result?.franchiseName ??
                franchiseCenterName;
              franchiseManagerName =
                franchiseRes?.data?.result?.name ??
                franchiseRes?.data?.result?.managerName ??
                franchiseManagerName;
            }
          } catch {
            franchiseCenterName = centerName;
            franchiseManagerName = centerManagerName;
          }
        }

        try {
          const res = await getCustomerAudiogramDefaultApi(customerId ?? '0');
          if (res?.data?.code === '0000') {
            latestAudiogram = res?.data?.result ?? null;
          }
        } catch {
          latestAudiogram = null;
        }

        mutatePostCustomerMiddleConsultation({
          ...consultationEditDataForm.getValues(),
          customerId: Number(customerId ?? 0),
          managerId: Number(userId ?? 0),
          franchiseId: payloadFranchiseId,
          franchiseName:
            consultationEditDataForm.getValues('franchiseName') ||
            franchiseCenterName,
          managerName:
            consultationEditDataForm.getValues('managerName') ||
            franchiseManagerName,
          audiogram: latestAudiogram,
          transcript: consultationEditDataForm.getValues('transcript') ?? '',
        });
      })();
      return;
    }

    // 수정 — consultationFile이 있으면 PUT multipart로 함께 전송
    mutatePutCustomerMiddleConsultation(consultationEditDataForm.getValues());
  };

  // 상담 삭제
  const { mutate: mutateDeleteCustomerMiddleConsultation } =
    useDeleteCustomerMiddleConsultation();
  const btnConsultationDelete = (card: CustomerMiddleConsultationType) => {
    handleModal({
      isOpen: true,
      type: 'warning',
      contents: '삭제하시겠습니까?',
      callback: () =>
        card.consultationId &&
        mutateDeleteCustomerMiddleConsultation(card.consultationId),
    });
  };

  // 상담 등록/수정 폼 취소
  const btnConsultationCancel = () => {
    onClickBtn('0');
  };

  return {
    btnConsultationModify,
    btnConsultationSave,
    btnConsultationDelete,
    btnConsultationCancel,
  };
}
