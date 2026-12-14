import { CustomerMiddleConsultationType } from '../../interface';
import usePostCustomerMiddleConsultation from '../usePostCustomerMiddleConsultation';
import usePutCustomerMiddleConsultation from '../usePutCustomerMiddleConsultation';
import useDeleteCustomerMiddleConsultation from '../useDeleteCustomerMiddleConsultation';
import { UseFormReturn } from 'react-hook-form';
import { useModal } from '../../../../../../common/hooks/useModal';
import { useParams } from 'react-router-dom';
import { useAtomValue } from 'jotai/index';
import { franchiseIdAtom, jwtInfo } from '../../../../../../common/state';
import { useQueryClient } from '@tanstack/react-query';
import { getCustomerAudiogramDefaultApi } from '../../../../../../api/customer/rightAudiogram';
import { getFranchiseFranchiseIdApi } from '../../../../../../api/franchise/main';
import { getConsultationCustomerMismatchMessage } from '../../utils/consultationCustomerContext';

/** 카드 API(content) · 저장 API(transcript) 공통 상담 원문 */
function resolveConsultationOriginText(
  values: Pick<CustomerMiddleConsultationType, 'transcript' | 'content'>,
): string {
  return (values.transcript ?? values.content ?? '').toString().trim();
}

export default function useConsultation(
  consultationEditDataForm: UseFormReturn<CustomerMiddleConsultationType>,
  onClickBtn: (i: string) => any,
) {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { id: customerId } = useParams();
  const franchiseId = useAtomValue(franchiseIdAtom) ?? 0;
  const jwt = useAtomValue(jwtInfo);
  const userId = jwt?.userId;

  const gcci = qc.getQueryData([
    'getCustomerCustomerId',
    Number(customerId) ?? null,
  ]);
  const getCustomerCustomerId = (gcci as any)?.data ?? gcci;
  const getCustomerCustomerIdPhoneNumberList =
    getCustomerCustomerId?.customerPhoneNumberList ??
    getCustomerCustomerId?.result?.customerPhoneNumberList;
  const customerInfo =
    getCustomerCustomerId?.customerInfo ??
    getCustomerCustomerId?.result?.customerInfo;
  const centerName = customerInfo?.franchiseName ?? '';
  const centerManagerName = customerInfo?.chargeUserName ?? '';

  // 상담 수정 폼 표시
  const btnConsultationModify = (card: CustomerMiddleConsultationType) => {
    const originText = resolveConsultationOriginText(card);
    onClickBtn('2');

    consultationEditDataForm.reset({
      ...card,
      content: card.content ?? originText,
      transcript: originText,
    });
  };

  // 상담 등록/수정
  const { mutate: mutatePostCustomerMiddleConsultation } =
    usePostCustomerMiddleConsultation();
  const { mutate: mutatePutCustomerMiddleConsultation } =
    usePutCustomerMiddleConsultation();
  const btnConsultationSave = (
    extra?: Pick<CustomerMiddleConsultationType, 'audiogramImageFile'>,
  ) => {
    const saveCore = async (isSkipSend: boolean) => {
      const formValues = consultationEditDataForm.getValues();
      const mismatchMessage = getConsultationCustomerMismatchMessage(
        customerId,
        formValues.customerId,
      );
      if (mismatchMessage) {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: mismatchMessage,
        });
        return;
      }

      const originTranscript = resolveConsultationOriginText(formValues);

      if (!formValues.consultationId) {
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

        // 등록
        mutatePostCustomerMiddleConsultation({
          ...formValues,
          ...extra,
          customerId: Number(customerId ?? 0),
          managerId: Number(userId ?? 0),
          franchiseId: payloadFranchiseId,
          franchiseName: formValues.franchiseName || franchiseCenterName,
          managerName: formValues.managerName || franchiseManagerName,
          audiogram: latestAudiogram,
          // transcript: DB 미저장·저장 직후 ANOS 체크리스트 AI 평가용 — 등록·수정 동일
          transcript: originTranscript,
          isSkipSend,
        });
      } else {
        // 수정 — consultationFile이 있으면 PUT multipart로 함께 전송
        mutatePutCustomerMiddleConsultation({
          ...formValues,
          ...extra,
          transcript: originTranscript,
          isSkipSend,
        });
      }
    };

    if (
      !getCustomerCustomerIdPhoneNumberList ||
      getCustomerCustomerIdPhoneNumberList?.length < 1
    ) {
      handleModal({
        isOpen: true,
        contents:
          '등록된 연락처가 없어 예약 문자가 발송되지 않습니다. 진행하시겠습니까?',
        type: 'warning',
        callback: () => {
          void saveCore(true);
        },
      });
    } else {
      void saveCore(false);
    }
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
