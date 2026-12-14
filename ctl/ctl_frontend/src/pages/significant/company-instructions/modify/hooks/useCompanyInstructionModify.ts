/**
 * @file 업체 지시사항 수정 hook
 * @description 상세 로드 → 폼 동기화 → PUT
 * @apis PUT /api/specials/company-instructions
 * @see detail/hooks/useCompanyInstructionDetail.ts
 */
import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { usePutSpecialsCompanyInstructions } from '../../../../../hooks/업체지시사항/usePutSpecialsCompanyInstructions';
import {
  defaultPutSpecialsCompanyInstructionsApiForm,
  type PutSpecialsCompanyInstructionsApiForm,
} from '../../../../../interfaces/업체지시사항';
import { useCompanyInstructionDetail } from '../../detail/hooks/useCompanyInstructionDetail';
import { COMPANY_INSTRUCTIONS_QUERY_KEY } from '../../utils/companyInstructionsUtils';
import { useForm } from 'react-hook-form';

/** 수정 폼·상세·mutation 조립 */
export const useCompanyInstructionModify = () => {
  const { id } = useParams<{ id: string }>();
  const qc = useQueryClient();
  const { goToNavigation } = useGoToNavigation();
  const { item, isReady } = useCompanyInstructionDetail(id);
  const { mutate: putInstruction, isPending } =
    usePutSpecialsCompanyInstructions(1);

  const form = useForm<PutSpecialsCompanyInstructionsApiForm>({
    defaultValues: defaultPutSpecialsCompanyInstructionsApiForm,
  });

  // 상세 수신 후 수정 폼 동기화
  useEffect(() => {
    if (!item?.id) return;

    form.reset({
      id: String(item.id),
      instructionId: item.instructionId ?? '',
      title: item.title ?? '',
      content: item.content ?? '',
    });
  }, [item, form]);

  const invalidateList = () => {
    qc.invalidateQueries({ queryKey: [COMPANY_INSTRUCTIONS_QUERY_KEY] });
  };

  const handleSubmit = form.handleSubmit((data) => {
    putInstruction(data, {
      onSuccess: (res) => {
        if (res?.data?.code !== '0000') return;
        invalidateList();
        goToNavigation(
          `significant/company-instructions/detail/${id}`,
          { instruction: { ...item, ...data, id: item?.id } },
          false,
        );
      },
    });
  });

  const handleCancel = () => {
    goToNavigation(`significant/company-instructions/detail/${id}`, {}, false);
  };

  const handleBack = () => {
    goToNavigation(`significant/company-instructions/detail/${id}`, {}, false);
  };

  return {
    id,
    item,
    isReady,
    form,
    handleSubmit,
    handleCancel,
    handleBack,
    isPending,
  };
};
