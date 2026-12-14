import { ExperienceType, isCardOnlyExperienceType } from './interface';

export type BuildExperienceFormDataContext = {
  customerId: number;
  franchiseId: number;
  managerId: number;
  isSkipSend?: boolean;
};

/**
 * 체험 등록/수정 API용 multipart FormData 생성.
 * 카드 인라인 판매가 저장(결제 전 PUT)과 수정 모달 저장이 동일 페이로드를 쓴다.
 */
export function buildExperienceFormData(
  values: ExperienceType,
  ctx: BuildExperienceFormDataContext,
): FormData {
  const isModify = !!values.basicData.experienceId;

  const isCardOnly = isCardOnlyExperienceType(values.basicData.experienceType);

  const itemDataList =
    values.itemDataList?.map((item) => ({
      ...item,
      inventoryId: isCardOnly ? null : item.inventoryId,
      payAmount: isCardOnly ? '0' : item.payAmount,
      serialNumber: isCardOnly ? '' : item.serialNumber,
      side: isCardOnly ? '' : item.side,
    })) ?? [];

  const req = {
    ...values.basicData,
    customerId: ctx.customerId,
    franchiseId: ctx.franchiseId,
    managerId: ctx.managerId,
    isSkipSend: ctx.isSkipSend,
    price: isCardOnlyExperienceType(values.basicData.experienceType)
      ? 0
      : Number(values.basicData.price ?? 0),
    itemDataList,
    experienceAcceptance: values.experienceAcceptance,
  };

  const formData = new FormData();
  const reqBlob = new Blob([JSON.stringify(req)], {
    type: 'application/json',
  });
  formData.append('req', reqBlob);

  if (values.acceptance) {
    formData.append('acceptance', values.acceptance);
  }
  if (values.idcopy) {
    formData.append('idcopy', values.idcopy);
  }
  if (values.acceptanceSignature) {
    formData.append('acceptanceSignature', values.acceptanceSignature);
  }
  if (values.acceptanceAgentSignature) {
    formData.append(
      'acceptanceAgentSignature',
      values.acceptanceAgentSignature,
    );
  }

  return formData;
}
